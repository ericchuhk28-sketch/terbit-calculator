import { Resend } from "resend";

const LOGO_URL = "https://terbit-my.com/wp-content/uploads/2024/07/TerbitLogo16July2024.png";
const SENDER_EMAIL = process.env.RESEND_SENDER_EMAIL || "reports@terbit-my.com";
const RESEND_API_KEY = process.env.RESEND_API_KEY || "";

function getResend() {
  if (!RESEND_API_KEY) {
    console.warn("[Email] RESEND_API_KEY not configured — emails will not be sent.");
    return null;
  }
  return new Resend(RESEND_API_KEY);
}

export interface SendTlcReportOptions {
  toEmail: string;
  toName?: string;
  pdfBuffer: Buffer;
  isWatermarked: boolean;
  reportTitle?: string;
}

export async function sendTlcReportEmail(opts: SendTlcReportOptions): Promise<{ success: boolean; error?: string }> {
  const resend = getResend();
  if (!resend) {
    return { success: false, error: "Email service not configured. Please add RESEND_API_KEY." };
  }

  const { toEmail, toName, pdfBuffer, isWatermarked, reportTitle = "Total Landed Cost Report" } = opts;
  const greeting = toName ? `Dear ${toName},` : "Hello,";
  const versionLabel = isWatermarked ? "Standard (Terbit Watermark)" : "Professional (Watermark-Free)";
  const upgradeNote = isWatermarked
    ? `<p style="margin:16px 0;padding:12px 16px;background:#fef9c3;border-left:4px solid #eab308;border-radius:4px;font-size:13px;color:#713f12;">
        <strong>Tip:</strong> Need a clean, watermark-free version for management presentations?
        Visit <a href="https://terbit-my.com/calculators/procurement/tlc" style="color:#16a34a;">Terbit Calculator</a>
        and pay just US$1.00 to export a professional copy.
       </p>`
    : "";

  const htmlBody = `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);max-width:600px;width:100%;">
        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#15803d 0%,#166534 100%);padding:28px 32px;text-align:center;">
            <img src="${LOGO_URL}" alt="Terbit" style="height:52px;object-fit:contain;margin-bottom:12px;" />
            <p style="margin:0;color:#bbf7d0;font-size:13px;letter-spacing:0.5px;">We save you time</p>
          </td>
        </tr>
        <!-- Body -->
        <tr>
          <td style="padding:32px;">
            <p style="margin:0 0 16px;font-size:15px;color:#374151;">${greeting}</p>
            <p style="margin:0 0 16px;font-size:15px;color:#374151;line-height:1.6;">
              Thank you for using the <strong>Terbit Total Landed Cost Calculator</strong>.
              Your <strong>${reportTitle}</strong> is attached to this email as a PDF.
            </p>
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;margin:20px 0;">
              <tr>
                <td style="padding:16px 20px;">
                  <p style="margin:0 0 4px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Report Version</p>
                  <p style="margin:0;font-size:15px;font-weight:600;color:#15803d;">${versionLabel}</p>
                </td>
              </tr>
            </table>
            ${upgradeNote}
            <p style="margin:20px 0 8px;font-size:15px;color:#374151;line-height:1.6;">
              The attached PDF contains your full cost breakdown including product cost, freight,
              customs duties, taxes, and all handling charges — giving you the true landed cost
              per unit for your procurement decision.
            </p>
            <p style="margin:16px 0;font-size:15px;color:#374151;line-height:1.6;">
              Visit <a href="https://terbit-my.com/calculators" style="color:#16a34a;font-weight:600;">Terbit Calculator</a>
              anytime to recalculate with updated figures or compare multiple suppliers side by side.
            </p>
          </td>
        </tr>
        <!-- CTA -->
        <tr>
          <td style="padding:0 32px 32px;text-align:center;">
            <a href="https://terbit-my.com/calculators/procurement/tlc"
               style="display:inline-block;background:#15803d;color:#ffffff;font-weight:600;font-size:14px;padding:12px 28px;border-radius:8px;text-decoration:none;">
              Open TLC Calculator
            </a>
          </td>
        </tr>
        <!-- Footer -->
        <tr>
          <td style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:20px 32px;text-align:center;">
            <p style="margin:0 0 6px;font-size:12px;color:#9ca3af;">
              © ${new Date().getFullYear()} Terbit. All rights reserved.
            </p>
            <p style="margin:0;font-size:11px;color:#d1d5db;">
              You received this email because you requested a PDF export from Terbit Calculator.
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const textBody = `${greeting}

Thank you for using the Terbit Total Landed Cost Calculator.

Your ${reportTitle} (${versionLabel}) is attached to this email as a PDF.

The report contains your full cost breakdown including product cost, freight, customs duties, taxes, and all handling charges.

Visit https://terbit-my.com/calculators to recalculate or compare suppliers.

© ${new Date().getFullYear()} Terbit. All rights reserved.`;

  try {
    const result = await resend.emails.send({
      from: `Terbit Calculator <${SENDER_EMAIL}>`,
      to: toEmail,
      subject: `Your ${reportTitle} — Terbit Calculator`,
      html: htmlBody,
      text: textBody,
      attachments: [
        {
          filename: `${reportTitle.replace(/\s+/g, "_")}_${isWatermarked ? "standard" : "professional"}.pdf`,
          content: pdfBuffer,
        },
      ],
    });

    if (result.error) {
      console.error("[Email] Resend error:", result.error);
      return { success: false, error: result.error.message };
    }

    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown email error";
    console.error("[Email] Failed to send:", message);
    return { success: false, error: message };
  }
}
