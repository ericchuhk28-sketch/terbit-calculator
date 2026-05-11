import { z } from "zod";
import Stripe from "stripe";
import { eq, desc, and, gte, sql } from "drizzle-orm";
import { router, protectedProcedure, publicProcedure } from "../_core/trpc";
import { getDb } from "../db";
import { users, creditTransactions, pdfExports } from "../../drizzle/schema";
import { CREDIT_BUNDLES, getBundleById, TLC_CLEAN_EXPORT_PRODUCT } from "../stripe/products";
import { generatePdf, PdfExportOptions } from "../pdf/pdfGenerator";
import { sendTlcReportEmail } from "../email/emailService";

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY not set");
  return new Stripe(key, { apiVersion: "2026-04-22.dahlia" });
}

/** Only the TLC calculator uses the watermark/payment system */
const TLC_CALCULATOR_TYPE = "total-landed-cost";

export const creditsRouter = router({
  // ── Get current user's credit balance ──────────────────────────────────
  getBalance: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) return { balance: 0 };
    const result = await db
      .select({ creditBalance: users.creditBalance })
      .from(users)
      .where(eq(users.id, ctx.user.id))
      .limit(1);
    return { balance: result[0]?.creditBalance ?? 0 };
  }),

  // ── List available credit bundles (kept for legacy / future use) ────────
  getBundles: publicProcedure.query(() => {
    return CREDIT_BUNDLES;
  }),

  // ── Create Stripe Checkout session for credit bundle purchase ───────────
  createCheckout: protectedProcedure
    .input(z.object({ bundleId: z.string(), origin: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const bundle = getBundleById(input.bundleId);
      if (!bundle) throw new Error("Invalid bundle");

      const stripe = getStripe();
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        customer_email: ctx.user.email ?? undefined,
        allow_promotion_codes: true,
        line_items: [
          {
            price_data: {
              currency: "usd",
              unit_amount: Math.round(bundle.priceUsd * 100),
              product_data: {
                name: `Terbit ${bundle.name}`,
                description: bundle.description,
              },
            },
            quantity: 1,
          },
        ],
        client_reference_id: ctx.user.id.toString(),
        metadata: {
          user_id: ctx.user.id.toString(),
          bundle_id: bundle.id,
          credits: bundle.credits.toString(),
          customer_email: ctx.user.email ?? "",
          customer_name: ctx.user.name ?? "",
          purchase_type: "credit_bundle",
        },
        success_url: `${input.origin}/credits?success=1&credits=${bundle.credits}`,
        cancel_url: `${input.origin}/credits?cancelled=1`,
      });

      return { url: session.url };
    }),

  // ── Create Stripe Checkout for TLC clean export (US$1.00 one-time) ─────
  createTlcCleanExportCheckout: protectedProcedure
    .input(
      z.object({
        origin: z.string(),
        exportToken: z.string(), // opaque token stored server-side to retrieve PDF data
      })
    )
    .mutation(async ({ ctx, input }) => {
      const stripe = getStripe();
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        customer_email: ctx.user.email ?? undefined,
        allow_promotion_codes: true,
        line_items: [
          {
            price_data: {
              currency: "usd",
              unit_amount: Math.round(TLC_CLEAN_EXPORT_PRODUCT.priceUsd * 100),
              product_data: {
                name: `Terbit ${TLC_CLEAN_EXPORT_PRODUCT.name}`,
                description: TLC_CLEAN_EXPORT_PRODUCT.description,
              },
            },
            quantity: 1,
          },
        ],
        client_reference_id: ctx.user.id.toString(),
        metadata: {
          user_id: ctx.user.id.toString(),
          customer_email: ctx.user.email ?? "",
          customer_name: ctx.user.name ?? "",
          purchase_type: "tlc_clean_export",
          export_token: input.exportToken,
        },
        success_url: `${input.origin}/procurement/tlc?clean_export=${input.exportToken}&paid=1`,
        cancel_url: `${input.origin}/procurement/tlc?clean_export_cancelled=1`,
      });

      return { url: session.url };
    }),

  // ── Store pending TLC export data (keyed by token) ─────────────────────
  storeTlcExportData: protectedProcedure
    .input(
      z.object({
        token: z.string(),
        calculatorName: z.string(),
        sections: z.array(
          z.object({
            title: z.string(),
            rows: z.array(z.object({ label: z.string(), value: z.string() })),
          })
        ),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");

      // Store pending export in pdfExports using token as calculatorType prefix
      await db.insert(pdfExports).values({
        userId: ctx.user.id,
        calculatorType: `pending:${input.token}`,
        calculatorName: input.calculatorName,
        watermarked: 1,
        creditsSpent: 0,
      });

      return { ok: true };
    }),

  // ── Export PDF ─────────────────────────────────────────────────────────
  // TLC: watermarked = free, clean = US$1 via Stripe (token-based)
  // All other calculators: always clean, always free
  exportPdf: protectedProcedure
    .input(
      z.object({
        calculatorName: z.string(),
        calculatorType: z.string(),
        sections: z.array(
          z.object({
            title: z.string(),
            rows: z.array(z.object({ label: z.string(), value: z.string() })),
          })
        ),
        removeWatermark: z.boolean().default(false),
        // For TLC clean export after Stripe payment
        cleanExportToken: z.string().optional(),
        // Email delivery
        recipientEmail: z.string().email().optional(),
        recipientName: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");

      const isTlc = input.calculatorType === TLC_CALCULATOR_TYPE;

      // Non-TLC calculators: always generate clean PDF for free
      if (!isTlc) {
        const opts: PdfExportOptions = {
          calculatorName: input.calculatorName,
          calculatorType: input.calculatorType,
          sections: input.sections,
          watermarked: false,
          userName: ctx.user.name ?? undefined,
          generatedAt: new Date(),
        };
        const pdfBuffer = await generatePdf(opts);
        await db.insert(pdfExports).values({
          userId: ctx.user.id,
          calculatorType: input.calculatorType,
          calculatorName: input.calculatorName,
          watermarked: 0,
          creditsSpent: 0,
        });
        // Send email if recipient provided
        const emailTo = input.recipientEmail || ctx.user.email;
        if (emailTo) {
          await sendTlcReportEmail({
            toEmail: emailTo,
            toName: input.recipientName || ctx.user.name || undefined,
            pdfBuffer,
            isWatermarked: false,
            reportTitle: input.calculatorName,
          }).catch((e) => console.warn("[Email] Non-critical send failure:", e));
        }
        return { pdf: pdfBuffer.toString("base64"), watermarked: false, creditsSpent: 0, emailSent: !!emailTo };
      }

      // TLC: watermarked = free
      if (!input.removeWatermark) {
        const opts: PdfExportOptions = {
          calculatorName: input.calculatorName,
          calculatorType: input.calculatorType,
          sections: input.sections,
          watermarked: true,
          userName: ctx.user.name ?? undefined,
          generatedAt: new Date(),
        };
        const pdfBuffer = await generatePdf(opts);
        await db.insert(pdfExports).values({
          userId: ctx.user.id,
          calculatorType: input.calculatorType,
          calculatorName: input.calculatorName,
          watermarked: 1,
          creditsSpent: 0,
        });
        // Email the watermarked TLC report
        const tlcEmailTo = input.recipientEmail || ctx.user.email;
        if (tlcEmailTo) {
          await sendTlcReportEmail({
            toEmail: tlcEmailTo,
            toName: input.recipientName || ctx.user.name || undefined,
            pdfBuffer,
            isWatermarked: true,
            reportTitle: input.calculatorName,
          }).catch((e) => console.warn("[Email] TLC watermarked send failure:", e));
        }
        return { pdf: pdfBuffer.toString("base64"), watermarked: true, creditsSpent: 0, emailSent: !!tlcEmailTo };
      }

      // TLC clean export: verify Stripe payment via token
      if (!input.cleanExportToken) {
        throw new Error("PAYMENT_REQUIRED");
      }

      // Verify the token was paid (check pdfExports for fulfilled token)
      const paid = await db
        .select({ id: pdfExports.id })
        .from(pdfExports)
        .where(
          and(
            eq(pdfExports.userId, ctx.user.id),
            eq(pdfExports.calculatorType, `paid:${input.cleanExportToken}`)
          )
        )
        .limit(1);

      if (paid.length === 0) {
        throw new Error("PAYMENT_NOT_VERIFIED");
      }

      const opts: PdfExportOptions = {
        calculatorName: input.calculatorName,
        calculatorType: input.calculatorType,
        sections: input.sections,
        watermarked: false,
        userName: ctx.user.name ?? undefined,
        generatedAt: new Date(),
      };
      const pdfBuffer = await generatePdf(opts);

      await db.insert(pdfExports).values({
        userId: ctx.user.id,
        calculatorType: input.calculatorType,
        calculatorName: input.calculatorName,
        watermarked: 0,
        creditsSpent: 0,
      });

      // Email the clean TLC report
      const cleanEmailTo = input.recipientEmail || ctx.user.email;
      if (cleanEmailTo) {
        await sendTlcReportEmail({
          toEmail: cleanEmailTo,
          toName: input.recipientName || ctx.user.name || undefined,
          pdfBuffer,
          isWatermarked: false,
          reportTitle: input.calculatorName,
        }).catch((e) => console.warn("[Email] TLC clean send failure:", e));
      }
      return { pdf: pdfBuffer.toString("base64"), watermarked: false, creditsSpent: 0, emailSent: !!cleanEmailTo };
    }),

  // ── Get transaction history ────────────────────────────────────────────
  getTransactions: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) return [];
    return db
      .select()
      .from(creditTransactions)
      .where(eq(creditTransactions.userId, ctx.user.id))
      .orderBy(desc(creditTransactions.createdAt))
      .limit(50);
  }),

  // ── Get export history ────────────────────────────────────────────────
  getExportHistory: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) return [];
    return db
      .select()
      .from(pdfExports)
      .where(eq(pdfExports.userId, ctx.user.id))
      .orderBy(desc(pdfExports.createdAt))
      .limit(50);
  }),
});
