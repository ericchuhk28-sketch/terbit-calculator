import { z } from "zod";
import { Resend } from "resend";
import { publicProcedure, router } from "../_core/trpc";

const SENDER_EMAIL = process.env.RESEND_SENDER_EMAIL || "reports@terbit-my.com";
const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const CONTACT_EMAIL = "info@terbit-my.com";

function getResend() {
  if (!RESEND_API_KEY) return null;
  return new Resend(RESEND_API_KEY);
}

export const contactRouter = router({
  sendEnquiry: publicProcedure
    .input(
      z.object({
        name: z.string().min(2).max(100),
        email: z.string().email(),
        subject: z.string().min(3).max(200),
        message: z.string().min(10).max(5000),
      })
    )
    .mutation(async ({ input }) => {
      const resend = getResend();
      if (!resend) {
        console.error("[Contact] RESEND_API_KEY is not configured.");
        throw new Error("Email service is not configured. Please contact us directly at info@terbit-my.com.");
      }

      const { name, email, subject, message } = input;

      // Email to Terbit team
      const teamHtml = `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);max-width:600px;width:100%;">
        <tr>
          <td style="background:linear-gradient(135deg,#15803d 0%,#166534 100%);padding:28px 32px;text-align:center;">
            <p style="margin:0;color:#ffffff;font-size:20px;font-weight:700;">New Contact Enquiry</p>
            <p style="margin:6px 0 0;color:#bbf7d0;font-size:13px;">terbit-calculator.com</p>
          </td>
        </tr>
        <tr>
          <td style="padding:32px;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;margin-bottom:24px;">
              <tr><td style="padding:16px 20px;">
                <p style="margin:0 0 8px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">From</p>
                <p style="margin:0;font-size:15px;font-weight:600;color:#15803d;">${name}</p>
                <p style="margin:4px 0 0;font-size:14px;color:#374151;">${email}</p>
              </td></tr>
            </table>
            <p style="margin:0 0 6px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Subject</p>
            <p style="margin:0 0 20px;font-size:16px;font-weight:600;color:#111827;">${subject}</p>
            <p style="margin:0 0 6px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Message</p>
            <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:16px 20px;font-size:15px;color:#374151;line-height:1.7;white-space:pre-wrap;">${message}</div>
          </td>
        </tr>
        <tr>
          <td style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:16px 32px;text-align:center;">
            <p style="margin:0;font-size:12px;color:#9ca3af;">© ${new Date().getFullYear()} Terbit. All rights reserved.</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

      // Auto-reply to sender
      const autoReplyHtml = `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);max-width:600px;width:100%;">
        <tr>
          <td style="background:linear-gradient(135deg,#15803d 0%,#166534 100%);padding:28px 32px;text-align:center;">
            <img src="https://terbit-my.com/wp-content/uploads/2024/07/TerbitLogo16July2024.png" alt="Terbit" style="height:52px;object-fit:contain;margin-bottom:12px;" />
            <p style="margin:0;color:#bbf7d0;font-size:13px;letter-spacing:0.5px;">We Save You Time</p>
          </td>
        </tr>
        <tr>
          <td style="padding:32px;">
            <p style="margin:0 0 16px;font-size:15px;color:#374151;">Dear ${name},</p>
            <p style="margin:0 0 16px;font-size:15px;color:#374151;line-height:1.6;">
              Thank you for reaching out to <strong>Terbit</strong>. We have received your enquiry and our team will get back to you within <strong>1–2 business days</strong>.
            </p>
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;margin:20px 0;">
              <tr><td style="padding:16px 20px;">
                <p style="margin:0 0 4px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Your Enquiry Subject</p>
                <p style="margin:0;font-size:15px;font-weight:600;color:#15803d;">${subject}</p>
              </td></tr>
            </table>
            <p style="margin:16px 0;font-size:15px;color:#374151;line-height:1.6;">
              In the meantime, feel free to explore our <strong>26+ free calculators</strong> at
              <a href="https://terbit-calculator.com" style="color:#16a34a;font-weight:600;">terbit-calculator.com</a>.
            </p>
            <p style="margin:16px 0;font-size:14px;color:#6b7280;line-height:1.6;">
              If your enquiry is urgent, you can also reply directly to this email.
            </p>
          </td>
        </tr>
        <tr>
          <td style="padding:0 32px 32px;text-align:center;">
            <a href="https://terbit-calculator.com"
               style="display:inline-block;background:#15803d;color:#ffffff;font-weight:600;font-size:14px;padding:12px 28px;border-radius:8px;text-decoration:none;">
              Explore Terbit Calculators
            </a>
          </td>
        </tr>
        <tr>
          <td style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:20px 32px;text-align:center;">
            <p style="margin:0 0 6px;font-size:12px;color:#9ca3af;">© ${new Date().getFullYear()} Terbit. All rights reserved.</p>
            <p style="margin:0;font-size:11px;color:#d1d5db;">You received this email because you submitted a contact form at terbit-calculator.com.</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

      try {
        // Send to Terbit team
        await resend.emails.send({
          from: `Terbit Calculator <${SENDER_EMAIL}>`,
          to: CONTACT_EMAIL,
          replyTo: email,
          subject: `[Contact] ${subject} — from ${name}`,
          html: teamHtml,
        });

        // Send auto-reply to user
        await resend.emails.send({
          from: `Terbit <${SENDER_EMAIL}>`,
          to: email,
          subject: `We received your message — Terbit`,
          html: autoReplyHtml,
        });

        return { success: true };
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Unknown error";
        console.error("[Contact] Failed to send email:", message);
        throw new Error("Failed to send your message. Please try again or email us directly at info@terbit-my.com.");
      }
    }),
});
