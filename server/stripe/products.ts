/**
 * Terbit Credit Bundle Products
 * These are the credit packages users can purchase via Stripe Checkout.
 * Each credit allows one watermark-free PDF export.
 */
export const CREDIT_BUNDLES = [
  {
    id: "starter",
    name: "Starter Pack",
    credits: 10,
    priceUsd: 4.99,
    description: "10 watermark-free PDF exports",
    popular: false,
  },
  {
    id: "value",
    name: "Value Pack",
    credits: 50,
    priceUsd: 19.99,
    description: "50 watermark-free PDF exports",
    popular: true,
  },
  {
    id: "pro",
    name: "Pro Pack",
    credits: 100,
    priceUsd: 34.99,
    description: "100 watermark-free PDF exports",
    popular: false,
  },
] as const;

export type CreditBundleId = (typeof CREDIT_BUNDLES)[number]["id"];

export function getBundleById(id: string) {
  return CREDIT_BUNDLES.find((b) => b.id === id);
}

/**
 * TLC Clean Export Product
 * One-time US$1.00 charge to remove the Terbit watermark from a
 * Total Landed Cost PDF export.
 */
export const TLC_CLEAN_EXPORT_PRODUCT = {
  id: "tlc_clean_export",
  name: "TLC Clean Export",
  priceUsd: 1.00,
  description: "Remove the Terbit watermark from your Total Landed Cost PDF report (single export)",
} as const;

export type TlcCleanExportProduct = typeof TLC_CLEAN_EXPORT_PRODUCT;
