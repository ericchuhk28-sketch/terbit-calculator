import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";
import { TrendingUp, DollarSign, PiggyBank, Percent } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useHistory } from "@/contexts/HistoryContext";

function buildShareUrl(inputs: Record<string, string>) {
  const params = new URLSearchParams(inputs);
  return `${window.location.origin}/financial/mortgage?${params.toString()}`;
}

function getInitialValues() {
  if (typeof window !== "undefined") {
    const p = new URLSearchParams(window.location.search);
    return {
      principal: p.get("principal") || "300000",
      rate: p.get("rate") || "6.5",
      term: p.get("term") || "30",
      downPayment: p.get("downPayment") || "60000",
    };
  }
  return { principal: "300000", rate: "6.5", term: "30", downPayment: "60000" };
}

export default function MortgageCalculator() {
  const init = getInitialValues();
  const [principal, setPrincipal] = useState(init.principal);
  const [rate, setRate] = useState(init.rate);
  const [term, setTerm] = useState(init.term);
  const [downPayment, setDownPayment] = useState(init.downPayment);
  const [result, setResult] = useState<null | {
    monthly: number; totalPayment: number; totalInterest: number; loanAmount: number;
  }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const P = parseFloat(principal) - parseFloat(downPayment || "0");
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(term) * 12;
    if (!P || !r || !n || P <= 0) return;
    const monthly = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = monthly * n;
    const totalInterest = totalPayment - P;
    const res = { monthly, totalPayment, totalInterest, loanAmount: P };
    setResult(res);
    addEntry({
      calculatorType: "mortgage",
      calculatorName: "Mortgage Calculator",
      inputs: { principal, rate, term, downPayment },
      result: { monthly: monthly.toFixed(2), totalPayment: totalPayment.toFixed(2), totalInterest: totalInterest.toFixed(2) },
    });
  };

  const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

  const pdfSections = useMemo(() => {
    if (!result) return [];
    return [{
      title: "Inputs",
      rows: [
        { label: "Home Price", value: fmt(parseFloat(principal)) },
        { label: "Down Payment", value: fmt(parseFloat(downPayment || "0")) },
        { label: "Annual Rate", value: `${rate}%` },
        { label: "Loan Term", value: `${term} years` },
      ],
    }, {
      title: "Results",
      rows: [
        { label: "Monthly Payment", value: fmt(result.monthly) },
        { label: "Loan Amount", value: fmt(result.loanAmount) },
        { label: "Total Payment", value: fmt(result.totalPayment) },
        { label: "Total Interest", value: fmt(result.totalInterest) },
        { label: "Interest / Principal Ratio", value: `${((result.totalInterest / result.loanAmount) * 100).toFixed(1)}%` },
      ],
    }];
  }, [result, principal, downPayment, rate, term]);

  return (
    <CalculatorLayout
      title="Mortgage Calculator"
      description="Calculate your monthly mortgage payment, total interest, and full payment schedule."
      breadcrumbs={[{ label: "Financial" }, { label: "Mortgage Calculator" }]}
      icon={<TrendingUp className="w-5 h-5" />}
      canonicalPath="/financial/mortgage"
      pdfSections={pdfSections}
      calculatorType="mortgage"
    >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="space-y-1.5">
            <Label>Home Price</Label>
            <div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
              <Input className="pl-7" value={principal} onChange={e => setPrincipal(e.target.value)} type="number" placeholder="300000" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Down Payment</Label>
            <div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
              <Input className="pl-7" value={downPayment} onChange={e => setDownPayment(e.target.value)} type="number" placeholder="60000" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Annual Interest Rate</Label>
            <div className="relative"><span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
              <Input className="pr-7" value={rate} onChange={e => setRate(e.target.value)} type="number" step="0.1" placeholder="6.5" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Loan Term (years)</Label>
            <Input value={term} onChange={e => setTerm(e.target.value)} type="number" placeholder="30" />
          </div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate</Button>
        </div>

        {result && (
          <ResultCard
            title="Mortgage Summary"
            shareUrl={buildShareUrl({ principal, rate, term, downPayment })}
            rows={[
              { label: "Monthly Payment", value: fmt(result.monthly), highlight: true },
              { label: "Loan Amount", value: fmt(result.loanAmount) },
              { label: "Total Payment", value: fmt(result.totalPayment) },
              { label: "Total Interest", value: fmt(result.totalInterest) },
              { label: "Interest / Principal Ratio", value: `${((result.totalInterest / result.loanAmount) * 100).toFixed(1)}%` },
            ]}
          >
            <ShareButtons
              title="Mortgage Calculation — Terbit Calculator"
              text={`Monthly Payment: ${fmt(result.monthly)} | Total Payment: ${fmt(result.totalPayment)} | Total Interest: ${fmt(result.totalInterest)}`}
            />
          </ResultCard>
        )}
      </div>

      <RelatedCalculators
        calculators={[
          {
            label: "Loan Calculator",
            path: "/financial/loan",
            description: "Calculate loan payments with interest and amortization schedule.",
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
