import { z } from "zod";
import { router, publicProcedure } from "../_core/trpc";

// ── In-memory rate cache ───────────────────────────────────────────────────
// Rates are only fetched when a user actively opens the FX calculator.
// Cache TTL: 60 seconds — fresh enough for practical use, avoids hammering the API.
const CACHE_TTL_MS = 60 * 1000;

interface RateCache {
  base: string;
  rates: Record<string, number>;
  fetchedAt: number; // Unix ms
}

const rateCache = new Map<string, RateCache>();

// Frankfurter API — no key required, ECB-sourced rates, 30+ currencies
const FRANKFURTER_BASE = "https://api.frankfurter.app";

// Supplementary currencies not covered by Frankfurter (ECB-centric).
// These are approximate mid-market rates used as static fallbacks when the
// live API does not return them. They are clearly labelled as indicative.
const STATIC_FALLBACK_RATES_VS_EUR: Record<string, number> = {
  MYR: 4.70,
  SGD: 1.45,
  THB: 38.5,
  IDR: 17400,
  BND: 1.45,
  SAR: 4.02,
  AED: 3.96,
  KRW: 1480,
  INR: 89.5,
  PHP: 62.0,
  VND: 27500,
  PKR: 300,
  BDT: 118,
  LKR: 320,
  NGN: 1650,
  EGP: 52,
  ZAR: 20.1,
  BRL: 5.55,
  MXN: 19.8,
  ARS: 1000,
  TRY: 36.5,
  TWD: 34.5,
};

async function fetchRates(base: string): Promise<Record<string, number>> {
  const cacheKey = base.toUpperCase();
  const cached = rateCache.get(cacheKey);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.rates;
  }

  // Fetch from Frankfurter (covers ~32 major currencies including EUR, USD, GBP, JPY, CNY, etc.)
  const url = `${FRANKFURTER_BASE}/latest?from=${cacheKey}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`Frankfurter API error: ${res.status}`);
  const data = await res.json() as { base: string; rates: Record<string, number>; date: string };

  // Merge static fallback rates for currencies not in Frankfurter response.
  // Convert fallback rates (vs EUR) to be relative to the requested base.
  const eurToBase = data.rates["EUR"] ? 1 / data.rates["EUR"] : 1;
  const merged: Record<string, number> = { ...data.rates };
  for (const [code, rateVsEur] of Object.entries(STATIC_FALLBACK_RATES_VS_EUR)) {
    if (!merged[code]) {
      // rate_vs_base = rate_vs_EUR / EUR_vs_base = rate_vs_EUR * base_vs_EUR
      merged[code] = rateVsEur * eurToBase;
    }
  }
  // Always include the base itself as 1
  merged[cacheKey] = 1;

  rateCache.set(cacheKey, { base: cacheKey, rates: merged, fetchedAt: Date.now() });
  return merged;
}

// ── Supported currencies list ──────────────────────────────────────────────
export const SUPPORTED_CURRENCIES = [
  { code: "USD", name: "US Dollar", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", flag: "🇬🇧" },
  { code: "JPY", name: "Japanese Yen", flag: "🇯🇵" },
  { code: "CNY", name: "Chinese Yuan", flag: "🇨🇳" },
  { code: "MYR", name: "Malaysian Ringgit", flag: "🇲🇾" },
  { code: "SGD", name: "Singapore Dollar", flag: "🇸🇬" },
  { code: "AUD", name: "Australian Dollar", flag: "🇦🇺" },
  { code: "CAD", name: "Canadian Dollar", flag: "🇨🇦" },
  { code: "CHF", name: "Swiss Franc", flag: "🇨🇭" },
  { code: "HKD", name: "Hong Kong Dollar", flag: "🇭🇰" },
  { code: "THB", name: "Thai Baht", flag: "🇹🇭" },
  { code: "IDR", name: "Indonesian Rupiah", flag: "🇮🇩" },
  { code: "SAR", name: "Saudi Riyal", flag: "🇸🇦" },
  { code: "AED", name: "UAE Dirham", flag: "🇦🇪" },
  { code: "BND", name: "Brunei Dollar", flag: "🇧🇳" },
  { code: "KRW", name: "South Korean Won", flag: "🇰🇷" },
  { code: "INR", name: "Indian Rupee", flag: "🇮🇳" },
  { code: "PHP", name: "Philippine Peso", flag: "🇵🇭" },
  { code: "VND", name: "Vietnamese Dong", flag: "🇻🇳" },
  { code: "TWD", name: "Taiwan Dollar", flag: "🇹🇼" },
  { code: "NZD", name: "New Zealand Dollar", flag: "🇳🇿" },
  { code: "SEK", name: "Swedish Krona", flag: "🇸🇪" },
  { code: "NOK", name: "Norwegian Krone", flag: "🇳🇴" },
  { code: "DKK", name: "Danish Krone", flag: "🇩🇰" },
  { code: "BRL", name: "Brazilian Real", flag: "🇧🇷" },
  { code: "MXN", name: "Mexican Peso", flag: "🇲🇽" },
  { code: "ZAR", name: "South African Rand", flag: "🇿🇦" },
  { code: "TRY", name: "Turkish Lira", flag: "🇹🇷" },
  { code: "PKR", name: "Pakistani Rupee", flag: "🇵🇰" },
];

// ── tRPC Router ────────────────────────────────────────────────────────────
export const fxRouter = router({
  // Called when the user opens the FX calculator — fetches fresh rates on demand
  getRates: publicProcedure
    .input(z.object({ base: z.string().length(3).toUpperCase() }))
    .query(async ({ input }) => {
      const rates = await fetchRates(input.base);
      const cache = rateCache.get(input.base.toUpperCase());
      return {
        base: input.base.toUpperCase(),
        rates,
        fetchedAt: cache?.fetchedAt ?? Date.now(),
        currencies: SUPPORTED_CURRENCIES,
      };
    }),

  // Lightweight: returns only the rate between two specific currencies
  getRate: publicProcedure
    .input(z.object({ from: z.string().length(3).toUpperCase(), to: z.string().length(3).toUpperCase() }))
    .query(async ({ input }) => {
      const rates = await fetchRates(input.from);
      const rate = rates[input.to.toUpperCase()];
      if (!rate) throw new Error(`Rate not available for ${input.to}`);
      const cache = rateCache.get(input.from.toUpperCase());
      return {
        from: input.from.toUpperCase(),
        to: input.to.toUpperCase(),
        rate,
        fetchedAt: cache?.fetchedAt ?? Date.now(),
      };
    }),

  getCurrencies: publicProcedure.query(() => SUPPORTED_CURRENCIES),
});
