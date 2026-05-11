import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import { Calculator } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useHistory } from "@/contexts/HistoryContext";

export default function PercentageCalculator() {
  const [val1, setVal1] = useState("25");
  const [val2, setVal2] = useState("200");
  const [val3, setVal3] = useState("80");
  const [val4, setVal4] = useState("100");
  const [val5, setVal5] = useState("50");
  const [val6, setVal6] = useState("75");
  const [results, setResults] = useState<null | { r1: number; r2: number; r3: number; r4: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const r1 = (parseFloat(val1) / 100) * parseFloat(val2);
    const r2 = (parseFloat(val3) / parseFloat(val4)) * 100;
    const r3 = ((parseFloat(val6) - parseFloat(val5)) / parseFloat(val5)) * 100;
    const r4 = parseFloat(val5) * (1 + parseFloat(val1) / 100);
    setResults({ r1, r2, r3, r4 });
    addEntry({ calculatorType: "percentage", calculatorName: "Percentage Calculator", inputs: { val1, val2, val3, val4, val5, val6 }, result: { r1: r1.toFixed(4), r2: r2.toFixed(4) } });
  };

  return (
    <CalculatorLayout title="Percentage Calculator" description="Calculate percentages, percentage change, and percentage of a value." breadcrumbs={[{ label: "Math" }, { label: "Percentage Calculator" }]} icon={<Calculator className="w-5 h-5" />}
      canonicalPath="/math/percentage"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-6">
          <div className="p-4 rounded-xl border border-border bg-card space-y-3">
            <p className="text-sm font-semibold text-foreground">What is <span className="text-primary">{val1}%</span> of <span className="text-primary">{val2}</span>?</p>
            <div className="flex gap-3">
              <div className="flex-1 space-y-1"><Label className="text-xs">Percent (%)</Label><Input value={val1} onChange={e => setVal1(e.target.value)} type="number" /></div>
              <div className="flex-1 space-y-1"><Label className="text-xs">Of value</Label><Input value={val2} onChange={e => setVal2(e.target.value)} type="number" /></div>
            </div>
          </div>
          <div className="p-4 rounded-xl border border-border bg-card space-y-3">
            <p className="text-sm font-semibold text-foreground"><span className="text-primary">{val3}</span> is what % of <span className="text-primary">{val4}</span>?</p>
            <div className="flex gap-3">
              <div className="flex-1 space-y-1"><Label className="text-xs">Value</Label><Input value={val3} onChange={e => setVal3(e.target.value)} type="number" /></div>
              <div className="flex-1 space-y-1"><Label className="text-xs">Of total</Label><Input value={val4} onChange={e => setVal4(e.target.value)} type="number" /></div>
            </div>
          </div>
          <div className="p-4 rounded-xl border border-border bg-card space-y-3">
            <p className="text-sm font-semibold text-foreground">% change from <span className="text-primary">{val5}</span> to <span className="text-primary">{val6}</span></p>
            <div className="flex gap-3">
              <div className="flex-1 space-y-1"><Label className="text-xs">From</Label><Input value={val5} onChange={e => setVal5(e.target.value)} type="number" /></div>
              <div className="flex-1 space-y-1"><Label className="text-xs">To</Label><Input value={val6} onChange={e => setVal6(e.target.value)} type="number" /></div>
            </div>
          </div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate All</Button>
        </div>
        {results && (
          <ResultCard title="Percentage Results" rows={[
            { label: `${val1}% of ${val2}`, value: results.r1.toFixed(4), highlight: true },
            { label: `${val3} is what % of ${val4}`, value: `${results.r2.toFixed(4)}%` },
            { label: `% change ${val5} → ${val6}`, value: `${results.r3.toFixed(4)}%` },
            { label: `${val5} increased by ${val1}%`, value: results.r4.toFixed(4) },
          ]} />
        )}
      </div>
    </CalculatorLayout>
  );
}
