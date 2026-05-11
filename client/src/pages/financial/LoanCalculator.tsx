import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import RelatedCalculators from "@/components/RelatedCalculators";
import { TrendingUp, DollarSign, Percent, PiggyBank } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useHistory } from "@/contexts/HistoryContext";

function getInit() {
  if (typeof window !== "undefined") {
    const p = new URLSearchParams(window.location.search);
    return { amount: p.get("amount") || "25000", rate: p.get("rate") || "7.5", term: p.get("term") || "5" };
  }
  return { amount: "25000", rate: "7.5", term: "5" };
}

export default function LoanCalculator() {
  const init = getInit();
  const [amount, setAmount] = useState(init.amount);
  const [rate, setRate] = useState(init.rate);
  const [term, setTerm] = useState(init.term);
  const [result, setResult] = useState<null | { monthly: number; total: number; interest: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const P = parseFloat(amount);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(term) * 12;
    if (!P || !r || !n) return;
    const monthly = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = monthly * n;
    const interest = total - P;
    const res = { monthly, total, interest };
    setResult(res);
    addEntry({ calculatorType: "loan", calculatorName: "Loan Calculator", inputs: { amount, rate, term }, result: { monthly: monthly.toFixed(2), total: total.toFixed(2), interest: interest.toFixed(2) } });
  };

  const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

  const pdfSections = useMemo(() => {
    if (!result) return [];
    const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
    return [
      { title: "Inputs", rows: [
        { label: "Loan Amount", value: fmt(parseFloat(amount)) },
        { label: "Annual Rate", value: `${rate}%` },
        { label: "Term", value: `${term} months` },
      ]},
      { title: "Results", rows: [
        { label: "Monthly Payment", value: fmt(result.monthly) },
        { label: "Total Payment", value: fmt(result.total) },
        { label: "Total Interest", value: fmt(result.interest) },
      ]},
    ];
  }, [result, amount, rate, term]);

  return (
    <CalculatorLayout title="Loan Calculator" description="Calculate monthly payments and total interest for any personal or auto loan." breadcrumbs={[{ label: "Financial" }, { label: "Loan Calculator" }]} icon={<TrendingUp className="w-5 h-5" />}
      canonicalPath="/financial/loan"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="space-y-1.5"><Label>Loan Amount</Label>
            <div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
              <Input className="pl-7" value={amount} onChange={e => setAmount(e.target.value)} type="number" /></div></div>
          <div className="space-y-1.5"><Label>Annual Interest Rate</Label>
            <div className="relative"><span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
              <Input className="pr-7" value={rate} onChange={e => setRate(e.target.value)} type="number" step="0.1" /></div></div>
          <div className="space-y-1.5"><Label>Loan Term (years)</Label>
            <Input value={term} onChange={e => setTerm(e.target.value)} type="number" /></div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate</Button>
        </div>
        {result && (
          <ResultCard title="Loan Summary" shareUrl={`${window.location.origin}/financial/loan?amount=${amount}&rate=${rate}&term=${term}`}
            rows={[
              { label: "Monthly Payment", value: fmt(result.monthly), highlight: true },
              { label: "Total Payment", value: fmt(result.total) },
              { label: "Total Interest", value: fmt(result.interest) },
              { label: "Interest Rate (monthly)", value: `${(parseFloat(rate) / 12).toFixed(3)}%` },
            ]} />
        )}
      </div>

      <RelatedCalculators
        calculators={[
          {
            label: "Mortgage Calculator",
            path: "/financial/mortgage",
            description: "Calculate monthly mortgage payments and total interest.",
            icon: <DollarSign className="w-5 h-5" />
          },
          {
            label: "Compound Interest Calculator",
            path: "/financial/compound-interest",
            description: "See how your investments grow with compound interest over time.",
            icon: <Percent className="w-5 h-5" />
          },
          {
            label: "Investment Calculator",
            path: "/financial/investment",
            description: "Calculate investment returns and portfolio growth scenarios.",
            icon: <PiggyBank className="w-5 h-5" />
          }
        ]}
      />
    </CalculatorLayout>
  );
}
