import type { Express, Request, Response } from "express";
import express from "express";
import Stripe from "stripe";
import { eq } from "drizzle-orm";
import { getDb } from "../db";
import { users, creditTransactions, pdfExports } from "../../drizzle/schema";
import { getBundleById } from "./products";

export function registerStripeWebhook(app: Express) {
  // MUST use raw body parser BEFORE express.json() for signature verification
  app.post(
    "/api/stripe/webhook",
    express.raw({ type: "application/json" }),
    async (req: Request, res: Response) => {
      const stripeKey = process.env.STRIPE_SECRET_KEY;
      const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

      if (!stripeKey || !webhookSecret) {
        console.error("[Stripe Webhook] Missing Stripe keys");
        return res.status(500).json({ error: "Stripe not configured" });
      }

      const stripe = new Stripe(stripeKey, { apiVersion: "2026-04-22.dahlia" });
      const sig = req.headers["stripe-signature"] as string;

      let event: Stripe.Event;
      try {
        event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
      } catch (err: any) {
        console.error("[Stripe Webhook] Signature verification failed:", err.message);
        return res.status(400).json({ error: "Invalid signature" });
      }

      console.log(`[Stripe Webhook] Event: ${event.type} (${event.id})`);

      // Handle test events
      if (event.id.startsWith("evt_test_")) {
        console.log("[Stripe Webhook] Test event detected, returning verification response");
        return res.json({ verified: true });
      }

      try {
        if (event.type === "checkout.session.completed") {
          const session = event.data.object as Stripe.Checkout.Session;
          const purchaseType = session.metadata?.purchase_type ?? "credit_bundle";
          if (purchaseType === "tlc_clean_export") {
            await fulfillTlcCleanExport(session);
          } else {
            await fulfillCreditPurchase(session);
          }
        }
      } catch (err) {
        console.error("[Stripe Webhook] Fulfillment error:", err);
        return res.status(500).json({ error: "Fulfillment failed" });
      }

      return res.json({ received: true });
    }
  );
}

async function fulfillTlcCleanExport(session: Stripe.Checkout.Session) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");

  const userId = parseInt(session.metadata?.user_id ?? "0", 10);
  const exportToken = session.metadata?.export_token ?? "";

  if (!userId || !exportToken) {
    console.error("[Stripe Webhook] TLC export: missing metadata", { userId, exportToken });
    return;
  }

  // Mark the pending token as paid so the exportPdf procedure can verify it
  await db.insert(pdfExports).values({
    userId,
    calculatorType: `paid:${exportToken}`,
    calculatorName: "Total Landed Cost Calculator",
    watermarked: 0,
    creditsSpent: 0,
  });

  console.log(`[Stripe Webhook] TLC clean export fulfilled: user ${userId}, token ${exportToken}`);
}

async function fulfillCreditPurchase(session: Stripe.Checkout.Session) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");

  const userId = parseInt(session.metadata?.user_id ?? "0", 10);
  const bundleId = session.metadata?.bundle_id ?? "";
  const bundle = getBundleById(bundleId);

  if (!userId || !bundle) {
    console.error("[Stripe Webhook] Missing metadata:", { userId, bundleId });
    return;
  }

  // Check if already fulfilled (idempotency)
  const existing = await db
    .select({ id: creditTransactions.id })
    .from(creditTransactions)
    .where(eq(creditTransactions.stripeSessionId, session.id))
    .limit(1);

  if (existing.length > 0) {
    console.log("[Stripe Webhook] Already fulfilled session:", session.id);
    return;
  }

  // Add credits to user balance
  const userRow = await db
    .select({ creditBalance: users.creditBalance, stripeCustomerId: users.stripeCustomerId })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  const currentBalance = userRow[0]?.creditBalance ?? 0;
  const newBalance = currentBalance + bundle.credits;

  await db
    .update(users)
    .set({
      creditBalance: newBalance,
      stripeCustomerId: session.customer as string ?? userRow[0]?.stripeCustomerId,
    })
    .where(eq(users.id, userId));

  // Record the purchase transaction
  await db.insert(creditTransactions).values({
    userId,
    type: "purchase",
    credits: bundle.credits,
    description: `Purchased ${bundle.name} (${bundle.credits} credits)`,
    stripePaymentIntentId: session.payment_intent as string ?? undefined,
    stripeSessionId: session.id,
  });

  console.log(`[Stripe Webhook] Fulfilled: user ${userId} +${bundle.credits} credits (balance: ${newBalance})`);
}
