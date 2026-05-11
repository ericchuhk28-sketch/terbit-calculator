import { useState, useCallback, useRef } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { useHistory } from "@/contexts/HistoryContext";
import { toast } from "sonner";
import { ArrowLeftRight, RefreshCw, TrendingUp, Clock, Copy, Share2 } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import ShareButtons from "@/components/ShareButtons";

const QUICK_AMOUNTS = [1, 5, 10, 50, 100, 500, 1000, 5000, 10000];

function formatAmount(value: number, decimals = 4): string {
  if (value >= 1000) return value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function timeAgo(ms: number): string {
  const diff = Date.now() - ms;
  if (diff < 5000) return "just now";
  if (diff < 60000) return `${Math.floor(diff / 1000)}s ago`;
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  return `${Math.floor(diff / 3600000)}h ago`;
}

export default function FXCalculator() {
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("MYR");
  const [amount, setAmount] = useState("1");
  const [hasFetched, setHasFetched] = useState(false);
  const { addEntry } = useHistory();
  const fetchedRef = useRef(false);

  // On-demand: only fetch when user opens the calculator (enabled = hasFetched)
  const { data, isLoading, error, refetch, dataUpdatedAt } = trpc.fx.getRates.useQuery(
    { base: fromCurrency },
    {
      enabled: hasFetched,
      staleTime: 60 * 1000,      // treat as fresh for 60s
      refetchOnWindowFocus: false, // don't refetch on tab switch
      refetchOnMount: false,       // don't refetch on re-render
      retry: 2,
    }
  );

  // Trigger the first fetch when user clicks "Get Live Rates"
  const handleGetRates = useCallback(() => {
    fetchedRef.current = true;
    setHasFetched(true);
    refetch();
  }, [refetch]);

  // When base currency changes, re-fetch
  const handleFromChange = (val: string) => {
    setFromCurrency(val);
    if (hasFetched) {
      setTimeout(() => refetch(), 100);
    }
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    if (hasFetched) setTimeout(() => refetch(), 100);
  };

  const rate = data?.rates?.[toCurrency] ?? null;
  const currencies = data?.currencies ?? [];
  const numAmount = parseFloat(amount) || 0;
  const converted = rate !== null ? numAmount * rate : null;

  const handleCopy = () => {
    if (converted === null) return;
    const text = `${numAmount} ${fromCurrency} = ${formatAmount(converted)} ${toCurrency} (Terbit FX Calculator)`;
    navigator.clipboard.writeText(text);
    toast.success("Result copied to clipboard");
  };

  const handleShare = () => {
    const url = `${window.location.origin}/financial/fx?from=${fromCurrency}&to=${toCurrency}&amount=${amount}`;
    navigator.clipboard.writeText(url);
    toast.success("Shareable link copied to clipboard");
  };

  const handleCalculate = () => {
    if (!hasFetched) {
      handleGetRates();
      return;
    }
    if (converted !== null) {
      addEntry({
        calculatorType: "fx",
        calculatorName: "Foreign Exchange",
        inputs: { from: fromCurrency, to: toCurrency, amount: numAmount },
        result: { converted: formatAmount(converted, 2), currency: toCurrency, rate: rate ?? 0 },
      });
      toast.success("Saved to history");
    }
  };

  return (
    <Layout>
      <SEOHead
        title="Foreign Exchange Calculator — Live Currency Rates | Terbit"
        description="Convert currencies with real-time exchange rates. Supports 30+ currencies including USD, EUR, MYR, SGD, JPY, CNY, AED, SAR, THB, IDR and more."
        keywords="foreign exchange calculator, currency converter, live exchange rates, forex calculator, USD to MYR, currency conversion"
        canonicalPath="/financial/fx"
      />

      <div className="container py-8 max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Foreign Exchange Calculator</h1>
              <p className="text-sm text-muted-foreground">Live market rates — refreshed on demand</p>
            </div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          {/* Rate status bar */}
          <div className="bg-primary/5 border-b border-border px-6 py-3 flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              {hasFetched && dataUpdatedAt
                ? <span>Rates updated <strong className="text-foreground">{timeAgo(dataUpdatedAt)}</strong> · Refreshes every 60s</span>
                : <span>Rates are fetched on demand — click <strong className="text-foreground">Convert</strong> to load live rates</span>
              }
            </div>
            {hasFetched && (
              <button
                onClick={() => refetch()}
                disabled={isLoading}
                className="flex items-center gap-1.5 text-primary hover:text-primary/80 font-medium transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
                Refresh
              </button>
            )}
          </div>

          <div className="p-6 space-y-6">
            {/* Amount input */}
            <div>
              <Label className="text-sm font-semibold mb-2 block">Amount</Label>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="text-xl font-bold h-14 text-center tracking-wide"
                min="0"
              />
            </div>

            {/* Currency selectors */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
              <div>
                <Label className="text-sm font-semibold mb-2 block">From</Label>
                <Select value={fromCurrency} onValueChange={handleFromChange}>
                  <SelectTrigger className="h-12 text-base font-semibold">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="max-h-72">
                    {(data?.currencies ?? [
                      { code: "USD", name: "US Dollar", flag: "🇺🇸" },
                      { code: "EUR", name: "Euro", flag: "🇪🇺" },
                      { code: "GBP", name: "British Pound", flag: "🇬🇧" },
                      { code: "MYR", name: "Malaysian Ringgit", flag: "🇲🇾" },
                      { code: "SGD", name: "Singapore Dollar", flag: "🇸🇬" },
                      { code: "JPY", name: "Japanese Yen", flag: "🇯🇵" },
                      { code: "CNY", name: "Chinese Yuan", flag: "🇨🇳" },
                      { code: "AED", name: "UAE Dirham", flag: "🇦🇪" },
                      { code: "SAR", name: "Saudi Riyal", flag: "🇸🇦" },
                      { code: "THB", name: "Thai Baht", flag: "🇹🇭" },
                      { code: "IDR", name: "Indonesian Rupiah", flag: "🇮🇩" },
                      { code: "BND", name: "Brunei Dollar", flag: "🇧🇳" },
                      { code: "KRW", name: "South Korean Won", flag: "🇰🇷" },
                      { code: "AUD", name: "Australian Dollar", flag: "🇦🇺" },
                      { code: "CAD", name: "Canadian Dollar", flag: "🇨🇦" },
                    ]).map((c) => (
                      <SelectItem key={c.code} value={c.code}>
                        <span className="flex items-center gap-2">
                          <span>{c.flag}</span>
                          <span className="font-semibold">{c.code}</span>
                          <span className="text-muted-foreground text-sm">{c.name}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                variant="outline"
                size="icon"
                className="h-12 w-12 rounded-full border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                onClick={handleSwap}
                title="Swap currencies"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </Button>

              <div>
                <Label className="text-sm font-semibold mb-2 block">To</Label>
                <Select value={toCurrency} onValueChange={setToCurrency}>
                  <SelectTrigger className="h-12 text-base font-semibold">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="max-h-72">
                    {(data?.currencies ?? [
                      { code: "USD", name: "US Dollar", flag: "🇺🇸" },
                      { code: "EUR", name: "Euro", flag: "🇪🇺" },
                      { code: "GBP", name: "British Pound", flag: "🇬🇧" },
                      { code: "MYR", name: "Malaysian Ringgit", flag: "🇲🇾" },
                      { code: "SGD", name: "Singapore Dollar", flag: "🇸🇬" },
                      { code: "JPY", name: "Japanese Yen", flag: "🇯🇵" },
                      { code: "CNY", name: "Chinese Yuan", flag: "🇨🇳" },
                      { code: "AED", name: "UAE Dirham", flag: "🇦🇪" },
                      { code: "SAR", name: "Saudi Riyal", flag: "🇸🇦" },
                      { code: "THB", name: "Thai Baht", flag: "🇹🇭" },
                      { code: "IDR", name: "Indonesian Rupiah", flag: "🇮🇩" },
                      { code: "BND", name: "Brunei Dollar", flag: "🇧🇳" },
                      { code: "KRW", name: "South Korean Won", flag: "🇰🇷" },
                      { code: "AUD", name: "Australian Dollar", flag: "🇦🇺" },
                      { code: "CAD", name: "Canadian Dollar", flag: "🇨🇦" },
                    ]).map((c) => (
                      <SelectItem key={c.code} value={c.code}>
                        <span className="flex items-center gap-2">
                          <span>{c.flag}</span>
                          <span className="font-semibold">{c.code}</span>
                          <span className="text-muted-foreground text-sm">{c.name}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Convert button */}
            <Button
              className="w-full h-12 text-base font-bold"
              onClick={handleCalculate}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center gap-2"><RefreshCw className="w-4 h-4 animate-spin" /> Fetching live rates...</span>
              ) : hasFetched ? "Convert" : "Get Live Rates & Convert"}
            </Button>

            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-sm text-destructive">
                Failed to fetch rates. Please check your connection and try again.
              </div>
            )}

            {/* Result */}
            {converted !== null && rate !== null && (
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
                <div className="text-center mb-4">
                  <p className="text-sm text-muted-foreground mb-1">{numAmount.toLocaleString()} {fromCurrency} equals</p>
                  <p className="text-4xl font-extrabold text-primary tracking-tight">
                    {formatAmount(converted, 2)} <span className="text-2xl">{toCurrency}</span>
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    1 {fromCurrency} = {formatAmount(rate)} {toCurrency}
                    &nbsp;·&nbsp;
                    1 {toCurrency} = {formatAmount(1 / rate)} {fromCurrency}
                  </p>
                </div>
                <div className="flex gap-2 justify-center">
                  <Button variant="outline" size="sm" onClick={handleCopy} className="gap-1.5">
                    <Copy className="w-3.5 h-3.5" /> Copy
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleShare} className="gap-1.5">
                    <Share2 className="w-3.5 h-3.5" /> Share
                  </Button>
                </div>
                {converted !== null && (
                  <div className="mt-4 pt-4 border-t border-primary/20">
                    <ShareButtons
                      title="FX Conversion — Terbit Calculator"
                      text={`${numAmount.toLocaleString()} ${fromCurrency} = ${formatAmount(converted, 2)} ${toCurrency}. Live rates at Terbit!`}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Quick conversion table */}
        {rate !== null && (
          <div className="mt-6 bg-card border border-border rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-border">
              <h2 className="font-bold text-foreground">Quick Conversion Table</h2>
              <p className="text-sm text-muted-foreground">Common amounts at the current rate</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/50">
                    <th className="px-6 py-3 text-left font-semibold text-muted-foreground">{fromCurrency}</th>
                    <th className="px-6 py-3 text-right font-semibold text-muted-foreground">{toCurrency}</th>
                  </tr>
                </thead>
                <tbody>
                  {QUICK_AMOUNTS.map((amt, i) => (
                    <tr
                      key={amt}
                      className={`border-t border-border ${i % 2 === 0 ? "" : "bg-muted/20"} hover:bg-primary/5 transition-colors cursor-pointer`}
                      onClick={() => setAmount(String(amt))}
                    >
                      <td className="px-6 py-3 font-medium text-foreground">{amt.toLocaleString()} {fromCurrency}</td>
                      <td className="px-6 py-3 text-right font-semibold text-primary">{formatAmount(amt * rate, 2)} {toCurrency}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-3 bg-muted/30 text-xs text-muted-foreground border-t border-border">
              Click any row to use that amount. Rates sourced from the European Central Bank via Frankfurter API. For indicative purposes only.
            </div>
          </div>
        )}

        {/* All currencies table */}
        {data && currencies.length > 0 && (
          <div className="mt-6 bg-card border border-border rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-border">
              <h2 className="font-bold text-foreground">All Exchange Rates</h2>
              <p className="text-sm text-muted-foreground">1 {fromCurrency} against all supported currencies</p>
            </div>
            <div className="overflow-x-auto max-h-96 overflow-y-auto">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-card z-10">
                  <tr className="bg-muted/50">
                    <th className="px-6 py-3 text-left font-semibold text-muted-foreground">Currency</th>
                    <th className="px-6 py-3 text-right font-semibold text-muted-foreground">Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {currencies
                    .filter((c) => c.code !== fromCurrency)
                    .map((c, i) => {
                      const r = data.rates[c.code];
                      if (!r) return null;
                      return (
                        <tr
                          key={c.code}
                          className={`border-t border-border ${i % 2 === 0 ? "" : "bg-muted/20"} hover:bg-primary/5 transition-colors cursor-pointer ${c.code === toCurrency ? "bg-primary/10" : ""}`}
                          onClick={() => setToCurrency(c.code)}
                        >
                          <td className="px-6 py-3">
                            <span className="flex items-center gap-2">
                              <span>{c.flag}</span>
                              <span className="font-semibold text-foreground">{c.code}</span>
                              <span className="text-muted-foreground">{c.name}</span>
                              {c.code === toCurrency && <span className="text-xs bg-primary/20 text-primary px-1.5 py-0.5 rounded-full font-medium">selected</span>}
                            </span>
                          </td>
                          <td className="px-6 py-3 text-right font-semibold text-foreground">{formatAmount(r)}</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Info box */}
        <div className="mt-6 p-4 bg-muted/40 rounded-xl text-sm text-muted-foreground leading-relaxed">
          <strong className="text-foreground">About these rates:</strong> Exchange rates are fetched on demand from the
          Frankfurter API (sourced from the European Central Bank) and cached for 60 seconds. Rates are mid-market
          rates and are provided for informational purposes only. They do not include bank fees, spreads, or
          transaction costs. For large transactions, always verify with your bank or financial institution.
        </div>
      </div>
    </Layout>
  );
}
