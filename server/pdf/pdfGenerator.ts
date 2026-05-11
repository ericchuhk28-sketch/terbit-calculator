import PDFDocument from "pdfkit";
import path from "path";
import fs from "fs";

// ── Types ──────────────────────────────────────────────────────────────────
export interface PdfSection {
  title: string;
  rows: { label: string; value: string }[];
}

export interface PdfExportOptions {
  calculatorName: string;
  calculatorType: string;
  sections: PdfSection[];
  watermarked: boolean;
  userName?: string;
  generatedAt?: Date;
}

// ── Terbit brand colours ───────────────────────────────────────────────────
const GREEN      = "#1a6b2e";
const YELLOW     = "#f0c419";
const GREY_DARK  = "#1f2937";
const GREY_MID   = "#6b7280";
const GREY_LIGHT = "#f3f4f6";
const WHITE      = "#ffffff";

// ── Logo path (local copy for PDF generation) ─────────────────────────────
const LOGO_LOCAL = path.join(process.cwd(), "server", "pdf", "terbit-logo.png");

function ensureLogoExists() {
  if (fs.existsSync(LOGO_LOCAL)) return;
  const candidates = [
    path.join(process.env.HOME ?? "/home/ubuntu", "webdev-static-assets", "TerbitLogo16July2024_7237176b.png"),
    path.join(process.env.HOME ?? "/home/ubuntu", "webdev-static-assets", "TerbitLogo16July2024.png"),
  ];
  for (const src of candidates) {
    if (fs.existsSync(src)) {
      fs.mkdirSync(path.dirname(LOGO_LOCAL), { recursive: true });
      fs.copyFileSync(src, LOGO_LOCAL);
      return;
    }
  }
}

// ── Draw a single page ────────────────────────────────────────────────────
function drawPage(
  doc: PDFKit.PDFDocument,
  sections: PdfSection[],
  opts: PdfExportOptions,
  isFirstPage: boolean,
  startSectionIdx: number,
  startRowIdx: number
): { nextSectionIdx: number; nextRowIdx: number; hasMore: boolean } {
  const pageW = doc.page.width;
  const pageH = doc.page.height;
  const marginL = 50;
  const marginR = 50;
  const contentW = pageW - marginL - marginR;

  // ── Header bar ────────────────────────────────────────────────────────
  doc.rect(0, 0, pageW, 80).fill(GREEN);
  if (fs.existsSync(LOGO_LOCAL)) {
    try { doc.image(LOGO_LOCAL, marginL, 12, { height: 56, fit: [160, 56] }); }
    catch { doc.fillColor(WHITE).fontSize(22).font("Helvetica-Bold").text("TERBIT", marginL, 28); }
  } else {
    doc.fillColor(WHITE).fontSize(22).font("Helvetica-Bold").text("TERBIT", marginL, 28);
  }
  doc.fillColor(WHITE).fontSize(11).font("Helvetica-Bold")
     .text(opts.calculatorName, marginL, 22, { width: contentW, align: "right" });
  doc.fillColor(YELLOW).fontSize(9).font("Helvetica")
     .text("We save you time", marginL, 38, { width: contentW, align: "right" });

  // ── Yellow accent line ────────────────────────────────────────────────
  doc.rect(0, 80, pageW, 4).fill(YELLOW);

  // ── Watermark (drawn immediately after header, behind content) ────────
  if (opts.watermarked) {
    doc.save();
    doc.fillColor(GREEN).opacity(0.06).fontSize(80).font("Helvetica-Bold");
    // Draw centred diagonal text
    const cx = pageW / 2;
    const cy = pageH / 2;
    doc.rotate(-45, { origin: [cx, cy] });
    doc.text("TERBIT", cx - 150, cy - 40, { width: 300, align: "center" });
    doc.rotate(45, { origin: [cx, cy] }); // undo rotation
    doc.opacity(1);
    doc.restore();
  }

  // ── Meta info ─────────────────────────────────────────────────────────
  const metaY = 96;
  const dateStr = (opts.generatedAt ?? new Date()).toLocaleString("en-MY", {
    timeZone: "Asia/Kuala_Lumpur", dateStyle: "long", timeStyle: "short",
  });
  doc.fillColor(GREY_MID).fontSize(8).font("Helvetica")
     .text(
       `Generated: ${dateStr}${opts.userName ? `  ·  User: ${opts.userName}` : ""}  ·  terbit-my.com`,
       marginL, metaY, { width: contentW }
     );
  doc.moveTo(marginL, metaY + 16).lineTo(pageW - marginR, metaY + 16)
     .strokeColor(GREY_LIGHT).lineWidth(1).stroke();

  // ── Footer ────────────────────────────────────────────────────────────
  const footerY = pageH - 48;
  doc.rect(0, footerY, pageW, 48).fill(GREEN);
  doc.fillColor(WHITE).fontSize(8).font("Helvetica")
     .text("Terbit Calculator  ·  terbit-my.com  ·  We save you time",
           marginL, footerY + 10, { width: contentW, align: "center" });
  doc.fillColor(YELLOW).fontSize(7)
     .text("This report is for informational purposes only. Verify results before making financial decisions.",
           marginL, footerY + 26, { width: contentW, align: "center" });

  if (opts.watermarked) {
    doc.fillColor(GREY_MID).opacity(0.7).fontSize(7).font("Helvetica")
       .text("Remove watermark: spend 1 Terbit credit per export at terbit-my.com",
             marginL, footerY - 14, { width: contentW, align: "center" });
    doc.opacity(1);
  }

  // ── Content area ─────────────────────────────────────────────────────
  let curY = metaY + 28;
  const bottomLimit = footerY - 16;

  let si = startSectionIdx;
  let ri = startRowIdx;

  while (si < sections.length) {
    const section = sections[si];
    const rows = section.rows.slice(ri);

    // Section heading (24px)
    if (curY + 24 > bottomLimit) {
      return { nextSectionIdx: si, nextRowIdx: ri, hasMore: true };
    }
    doc.rect(marginL, curY, contentW, 24).fill(GREEN);
    doc.fillColor(WHITE).fontSize(10).font("Helvetica-Bold")
       .text(section.title.toUpperCase(), marginL + 10, curY + 7, { width: contentW - 20 });
    curY += 24;

    for (let r = 0; r < rows.length; r++) {
      if (curY + 20 > bottomLimit) {
        return { nextSectionIdx: si, nextRowIdx: ri + r, hasMore: true };
      }
      const row = rows[r];
      const rowBg = (ri + r) % 2 === 0 ? WHITE : GREY_LIGHT;
      doc.rect(marginL, curY, contentW, 20).fill(rowBg);
      doc.fillColor(GREY_DARK).fontSize(9).font("Helvetica")
         .text(row.label, marginL + 10, curY + 5, { width: contentW * 0.55 });
      doc.fillColor(GREEN).fontSize(9).font("Helvetica-Bold")
         .text(row.value, marginL + contentW * 0.58, curY + 5,
               { width: contentW * 0.38, align: "right" });
      curY += 20;
    }

    curY += 14;
    si++;
    ri = 0;
  }

  return { nextSectionIdx: si, nextRowIdx: 0, hasMore: false };
}

// ── Main generator ────────────────────────────────────────────────────────
export function generatePdf(options: PdfExportOptions): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    ensureLogoExists();

    const doc = new PDFDocument({
      size: "A4",
      margins: { top: 0, bottom: 0, left: 0, right: 0 },
      autoFirstPage: true,
      info: {
        Title: `${options.calculatorName} — Terbit`,
        Author: "Terbit Calculator",
        Subject: `${options.calculatorName} Results`,
        Creator: "Terbit (terbit-my.com)",
      },
    });

    const chunks: Buffer[] = [];
    doc.on("data", (c: Buffer) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    // Draw first page
    let state = drawPage(doc, options.sections, options, true, 0, 0);

    // Add additional pages as needed
    while (state.hasMore) {
      doc.addPage({ size: "A4", margins: { top: 0, bottom: 0, left: 0, right: 0 } });
      state = drawPage(doc, options.sections, options, false, state.nextSectionIdx, state.nextRowIdx);
    }

    doc.end();
  });
}
