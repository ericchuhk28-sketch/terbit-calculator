import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import { Calculator } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useHistory } from "@/contexts/HistoryContext";

export default function StdDevCalculator() {
  const [input, setInput] = useState("2, 4, 4, 4, 5, 5, 7, 9");
  const [result, setResult] = useState<null | { mean: number; popStd: number; sampleStd: number; variance: number; count: number; min: number; max: number; sum: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const nums = input.split(/[\s,;]+/).map(Number).filter(n => !isNaN(n) && n !== null);
    if (nums.length < 2) return;
    const n = nums.length;
    const sum = nums.reduce((a, b) => a + b, 0);
    const mean = sum / n;
    const variance = nums.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / n;
    const popStd = Math.sqrt(variance);
    const sampleVariance = nums.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / (n - 1);
    const sampleStd = Math.sqrt(sampleVariance);
    const min = Math.min(...nums);
    const max = Math.max(...nums);
    const res = { mean, popStd, sampleStd, variance, count: n, min, max, sum };
    setResult(res);
    addEntry({ calculatorType: "std-dev", calculatorName: "Standard Deviation Calculator", inputs: { data: input }, result: { mean: mean.toFixed(4), popStd: popStd.toFixed(4), sampleStd: sampleStd.toFixed(4) } });
  };

  return (
    <CalculatorLayout title="Standard Deviation Calculator" description="Calculate mean, variance, and standard deviation for any dataset." breadcrumbs={[{ label: "Math" }, { label: "Standard Deviation" }]} icon={<Calculator className="w-5 h-5" />}
      canonicalPath="/math/std-dev"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="space-y-1.5">
            <Label>Data Values (comma or space separated)</Label>
            <Textarea value={input} onChange={e => setInput(e.target.value)} rows={5} placeholder="e.g. 2, 4, 4, 4, 5, 5, 7, 9" className="font-mono text-sm" />
          </div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate</Button>
        </div>
        {result && (
          <ResultCard title="Statistical Results" rows={[
            { label: "Mean (Average)", value: result.mean.toFixed(6), highlight: true },
            { label: "Population Std Dev (σ)", value: result.popStd.toFixed(6) },
            { label: "Sample Std Dev (s)", value: result.sampleStd.toFixed(6) },
            { label: "Variance (σ²)", value: result.variance.toFixed(6) },
            { label: "Count (n)", value: String(result.count) },
            { label: "Sum", value: result.sum.toFixed(4) },
            { label: "Min", value: String(result.min) },
            { label: "Max", value: String(result.max) },
          ]} />
        )}
      </div>
    </CalculatorLayout>
  );
}
