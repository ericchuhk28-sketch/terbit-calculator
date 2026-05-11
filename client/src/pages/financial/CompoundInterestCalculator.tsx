import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import RelatedCalculators from "@/components/RelatedCalculators";
import { TrendingUp, DollarSign, PiggyBank, BarChart3 } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useHistory } from "@/contexts/HistoryContext";

function getInit() {
  if (typeof window !== "undefined") {
    const p = new URLSearchParams(window.location.search);
    return { principal: p.get("principal") || "10000", rate: p.get("rate") || "7", years: p.get("years") || "10", compound: p.get("compound") || "12" };
  }
  return { principal: "10000", rate: "7", years: "10", compound: "12" };
}

export default function CompoundInterestCalculator() {
  const init = getInit();
  const [principal, setPrincipal] = useState(init.principal);
  const [rate, setRate] = useState(init.rate);
  const [years, setYears] = useState(init.years);
  const [compound, setCompound] = useState(init.compound);
  const [result, setResult] = useState<null | { future: number; interest: number; growth: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const P = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const n = parseFloat(compound);
    const t = parseFloat(years);
    if (!P || !r || !n || !t) return;
    const future = P * Math.pow(1 + r / n, n * t);
    const interest = future - P;
    const growth = (interest / P) * 100;
    const res = { future, interest, growth };
    setResult(res);
    addEntry({ calculatorType: "compound-interest", calculatorName: "Compound Interest Calculator", inputs: { principal, rate, years, compound }, result: { future: future.toFixed(2), interest: interest.toFixed(2) } });
  };

  const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
  const compoundLabels: Record<string, string> = { "1": "Annually", "2": "Semi-annually", "4": "Quarterly", "12": "Monthly", "365": "Daily" };

  const pdfSections = useMemo(() => {
    if (!result) return [];
    const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
    return [
      { title: "Inputs", rows: [
        { label: "Principal", value: fmt(parseFloat(principal)) },
        { label: "Annual Rate", value: `${rate}%` },
        { label: "Years", value: years },
        { label: "Compound Frequency", value: compound },
      ]},
      { title: "Results", rows: [
        { label: "Future Value", value: fmt(result.future) },
        { label: "Total Interest Earned", value: fmt(result.interest) },
        { label: "Growth", value: `${result.growth.toFixed(1)}%` },
      ]},
    ];
  }, [result, principal, rate, years, compound]);

  return (
    <CalculatorLayout title="Compound Interest Calculator" description="Calculate how your investment grows with compound interest over time." breadcrumbs={[{ label: "Financial" }, { label: "Compound Interest" }]} icon={<TrendingUp className="w-5 h-5" />}
      canonicalPath="/financial/compound-interest"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="space-y-1.5"><Label>Principal Amount</Label>
            <div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
              <Input className="pl-7" value={principal} onChange={e => setPrincipal(e.target.value)} type="number" /></div></div>
          <div className="space-y-1.5"><Label>Annual Interest Rate</Label>
            <div className="relative"><span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
              <Input className="pr-7" value={rate} onChange={e => setRate(e.target.value)} type="number" step="0.1" /></div></div>
          <div className="space-y-1.5"><Label>Time Period (years)</Label>
            <Input value={years} onChange={e => setYears(e.target.value)} type="number" /></div>
          <div className="space-y-1.5"><Label>Compounding Frequency</Label>
            <Select value={compound} onValueChange={setCompound}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {Object.entries(compoundLabels).map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}
              </SelectContent>
            </Select></div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate</Button>
        </div>
        {result && (
          <ResultCard title="Compound Interest Results" shareUrl={`${window.location.origin}/financial/compound-interest?principal=${principal}&rate=${rate}&years=${years}&compound=${compound}`}
            rows={[
              { label: "Future Value", value: fmt(result.future), highlight: true },
              { label: "Principal", value: fmt(parseFloat(principal)) },
              { label: "Interest Earned", value: fmt(result.interest) },
              { label: "Total Growth", value: `${result.growth.toFixed(2)}%` },
              { label: "Compounding", value: compoundLabels[compound] },
            ]} />
        )}
      </div>

      <RelatedCalculators
        calculators={[
          {
            label: "Investment Calculator",
            path: "/financial/investment",
            description: "Calculate investment returns and portfolio growth scenarios.",
            icon: <BarChart3 className="w-5 h-5" />
          },
          {
            label: "Mortgage Calculator",
            path: "/financial/mortgage",
            description: "Calculate monthly mortgage payments and total interest.",
            icon: <DollarSign className="w-5 h-5" />
          },
          {
            label: "Loan Calculator",
            path: "/financial/loan",
            description: "Calculate loan payments with interest and amortization schedule.",
            icon: <PiggyBank className="w-5 h-5" />
          }
        ]}
      />
    </CalculatorLayout>
  );
}
