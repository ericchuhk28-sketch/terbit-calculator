import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import { TrendingUp } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useHistory } from "@/contexts/HistoryContext";

export default function SalesTaxCalculator() {
  const [price, setPrice] = useState("100");
  const [taxRate, setTaxRate] = useState("8.5");
  const [result, setResult] = useState<null | { taxAmount: number; total: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const p = parseFloat(price);
    const r = parseFloat(taxRate) / 100;
    if (isNaN(p) || isNaN(r)) return;
    const taxAmount = p * r;
    const total = p + taxAmount;
    setResult({ taxAmount, total });
    addEntry({ calculatorType: "sales-tax", calculatorName: "Sales Tax Calculator", inputs: { price, taxRate }, result: { taxAmount: taxAmount.toFixed(2), total: total.toFixed(2) } });
  };

  const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

  const pdfSections = useMemo(() => {
    if (!result) return [];
    const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
    return [
      { title: "Sales Tax Result", rows: [
        { label: "Pre-Tax Price", value: fmt(parseFloat(price)) },
        { label: "Tax Rate", value: `${taxRate}%` },
        { label: "Tax Amount", value: fmt(result.taxAmount) },
        { label: "Total Price", value: fmt(result.total) },
      ]},
    ];
  }, [result, price, taxRate]);

  return (
    <CalculatorLayout title="Sales Tax Calculator" description="Calculate the sales tax amount and total price for any purchase." breadcrumbs={[{ label: "Financial" }, { label: "Sales Tax Calculator" }]} icon={<TrendingUp className="w-5 h-5" />}
      canonicalPath="/financial/sales-tax"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="space-y-1.5"><Label>Before-Tax Price</Label>
            <div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
              <Input className="pl-7" value={price} onChange={e => setPrice(e.target.value)} type="number" /></div></div>
          <div className="space-y-1.5"><Label>Sales Tax Rate</Label>
            <div className="relative"><span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
              <Input className="pr-7" value={taxRate} onChange={e => setTaxRate(e.target.value)} type="number" step="0.1" /></div></div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate</Button>
        </div>
        {result && (
          <ResultCard title="Sales Tax Result"
            rows={[
              { label: "Before-Tax Price", value: fmt(parseFloat(price)) },
              { label: "Tax Amount", value: fmt(result.taxAmount) },
              { label: "Total Price", value: fmt(result.total), highlight: true },
              { label: "Effective Tax Rate", value: `${taxRate}%` },
            ]} />
        )}
      </div>
    </CalculatorLayout>
  );
}
