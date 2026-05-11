import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import { TrendingUp } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useHistory } from "@/contexts/HistoryContext";

export default function InflationCalculator() {
  const [amount, setAmount] = useState("1000");
  const [inflationRate, setInflationRate] = useState("3");
  const [years, setYears] = useState("10");
  const [result, setResult] = useState<null | { futureValue: number; purchasingPowerLoss: number; equivalentToday: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const A = parseFloat(amount);
    const r = parseFloat(inflationRate) / 100;
    const t = parseFloat(years);
    if (isNaN(A) || isNaN(r) || isNaN(t)) return;
    const futureValue = A * Math.pow(1 + r, t);
    const purchasingPowerLoss = futureValue - A;
    const equivalentToday = A / Math.pow(1 + r, t);
    const res = { futureValue, purchasingPowerLoss, equivalentToday };
    setResult(res);
    addEntry({ calculatorType: "inflation", calculatorName: "Inflation Calculator", inputs: { amount, inflationRate, years }, result: { futureValue: futureValue.toFixed(2), equivalentToday: equivalentToday.toFixed(2) } });
  };

  const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

  const pdfSections = useMemo(() => {
    if (!result) return [];
    const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
    return [
      { title: "Inflation Result", rows: [
        { label: "Original Amount", value: fmt(parseFloat(amount)) },
        { label: "Inflation Rate", value: `${inflationRate}%` },
        { label: "Years", value: years },
        { label: "Future Value", value: fmt(result.futureValue) },
        { label: "Purchasing Power Loss", value: fmt(result.purchasingPowerLoss) },
        { label: "Equivalent in Today's Money", value: fmt(result.equivalentToday) },
      ]},
    ];
  }, [result, amount, inflationRate, years]);

  return (
    <CalculatorLayout title="Inflation Calculator" description="See how inflation erodes purchasing power and what today's money will be worth in the future." breadcrumbs={[{ label: "Financial" }, { label: "Inflation Calculator" }]} icon={<TrendingUp className="w-5 h-5" />}
      canonicalPath="/financial/inflation"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="space-y-1.5"><Label>Amount Today</Label>
            <div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
              <Input className="pl-7" value={amount} onChange={e => setAmount(e.target.value)} type="number" /></div></div>
          <div className="space-y-1.5"><Label>Annual Inflation Rate</Label>
            <div className="relative"><span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
              <Input className="pr-7" value={inflationRate} onChange={e => setInflationRate(e.target.value)} type="number" step="0.1" /></div></div>
          <div className="space-y-1.5"><Label>Number of Years</Label>
            <Input value={years} onChange={e => setYears(e.target.value)} type="number" /></div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate</Button>
        </div>
        {result && (
          <ResultCard title="Inflation Impact"
            rows={[
              { label: "Cost in Future", value: fmt(result.futureValue), highlight: true },
              { label: "Today's Value", value: fmt(parseFloat(amount)) },
              { label: "Purchasing Power Loss", value: fmt(result.purchasingPowerLoss) },
              { label: `What ${fmt(parseFloat(amount))} today = in ${years} yrs`, value: fmt(result.equivalentToday) },
              { label: "Cumulative Inflation", value: `${(((result.futureValue / parseFloat(amount)) - 1) * 100).toFixed(2)}%` },
            ]} />
        )}
      </div>
    </CalculatorLayout>
  );
}
