import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import { TrendingUp } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useHistory } from "@/contexts/HistoryContext";

function getInit() {
  if (typeof window !== "undefined") {
    const p = new URLSearchParams(window.location.search);
    return { initial: p.get("initial") || "5000", monthly: p.get("monthly") || "500", rate: p.get("rate") || "8", years: p.get("years") || "20" };
  }
  return { initial: "5000", monthly: "500", rate: "8", years: "20" };
}

export default function InvestmentCalculator() {
  const init = getInit();
  const [initial, setInitial] = useState(init.initial);
  const [monthly, setMonthly] = useState(init.monthly);
  const [rate, setRate] = useState(init.rate);
  const [years, setYears] = useState(init.years);
  const [result, setResult] = useState<null | { future: number; totalContrib: number; totalGain: number; roi: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const P = parseFloat(initial);
    const PMT = parseFloat(monthly);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(years) * 12;
    if (isNaN(P) || isNaN(PMT) || isNaN(r) || isNaN(n)) return;
    const futureInitial = P * Math.pow(1 + r, n);
    const futureMonthly = r > 0 ? PMT * ((Math.pow(1 + r, n) - 1) / r) : PMT * n;
    const future = futureInitial + futureMonthly;
    const totalContrib = P + PMT * n;
    const totalGain = future - totalContrib;
    const roi = (totalGain / totalContrib) * 100;
    const res = { future, totalContrib, totalGain, roi };
    setResult(res);
    addEntry({ calculatorType: "investment", calculatorName: "Investment Calculator", inputs: { initial, monthly, rate, years }, result: { future: future.toFixed(2), totalGain: totalGain.toFixed(2) } });
  };

  const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

  const pdfSections = useMemo(() => {
    if (!result) return [];
    const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
    return [
      { title: "Inputs", rows: [
        { label: "Initial Deposit", value: fmt(parseFloat(initial)) },
        { label: "Monthly Contribution", value: fmt(parseFloat(monthly)) },
        { label: "Annual Rate", value: `${rate}%` },
        { label: "Years", value: years },
      ]},
      { title: "Results", rows: [
        { label: "Future Value", value: fmt(result.future) },
        { label: "Total Contributions", value: fmt(result.totalContrib) },
        { label: "Total Gain", value: fmt(result.totalGain) },
        { label: "ROI", value: `${result.roi.toFixed(1)}%` },
      ]},
    ];
  }, [result, initial, monthly, rate, years]);

  return (
    <CalculatorLayout title="Investment Calculator" description="Project future investment value with initial deposit, monthly contributions, and compound growth." breadcrumbs={[{ label: "Financial" }, { label: "Investment Calculator" }]} icon={<TrendingUp className="w-5 h-5" />}
      canonicalPath="/financial/investment"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="space-y-1.5"><Label>Initial Investment</Label>
            <div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
              <Input className="pl-7" value={initial} onChange={e => setInitial(e.target.value)} type="number" /></div></div>
          <div className="space-y-1.5"><Label>Monthly Contribution</Label>
            <div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
              <Input className="pl-7" value={monthly} onChange={e => setMonthly(e.target.value)} type="number" /></div></div>
          <div className="space-y-1.5"><Label>Annual Return Rate</Label>
            <div className="relative"><span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
              <Input className="pr-7" value={rate} onChange={e => setRate(e.target.value)} type="number" step="0.1" /></div></div>
          <div className="space-y-1.5"><Label>Investment Period (years)</Label>
            <Input value={years} onChange={e => setYears(e.target.value)} type="number" /></div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate</Button>
        </div>
        {result && (
          <ResultCard title="Investment Projection" shareUrl={`${window.location.origin}/financial/investment?initial=${initial}&monthly=${monthly}&rate=${rate}&years=${years}`}
            rows={[
              { label: "Future Value", value: fmt(result.future), highlight: true },
              { label: "Total Contributions", value: fmt(result.totalContrib) },
              { label: "Total Gain", value: fmt(result.totalGain) },
              { label: "Return on Investment", value: `${result.roi.toFixed(2)}%` },
            ]} />
        )}
      </div>
    </CalculatorLayout>
  );
}
