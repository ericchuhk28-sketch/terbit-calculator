import CalculatorLayout from "@/components/CalculatorLayout";
import { Calculator, RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useHistory } from "@/contexts/HistoryContext";

export default function RandomNumberGenerator() {
  const [min, setMin] = useState("1");
  const [max, setMax] = useState("100");
  const [count, setCount] = useState("1");
  const [unique, setUnique] = useState(false);
  const [results, setResults] = useState<number[]>([]);
  const { addEntry } = useHistory();

  const generate = () => {
    const lo = parseInt(min), hi = parseInt(max), n = Math.min(parseInt(count) || 1, 100);
    if (isNaN(lo) || isNaN(hi) || lo >= hi) return;
    let nums: number[] = [];
    if (unique) {
      const pool = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      nums = pool.slice(0, Math.min(n, pool.length));
    } else {
      nums = Array.from({ length: n }, () => Math.floor(Math.random() * (hi - lo + 1)) + lo);
    }
    setResults(nums);
    addEntry({ calculatorType: "random", calculatorName: "Random Number Generator", inputs: { min, max, count, unique: String(unique) }, result: { numbers: nums.join(", ") } });
  };

  return (
    <CalculatorLayout title="Random Number Generator" description="Generate one or more random integers within a specified range." breadcrumbs={[{ label: "Math" }, { label: "Random Number Generator" }]} icon={<Calculator className="w-5 h-5" />}>
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="flex gap-3">
            <div className="space-y-1.5 flex-1"><Label>Minimum</Label><Input value={min} onChange={e => setMin(e.target.value)} type="number" /></div>
            <div className="space-y-1.5 flex-1"><Label>Maximum</Label><Input value={max} onChange={e => setMax(e.target.value)} type="number" /></div>
          </div>
          <div className="space-y-1.5"><Label>How many numbers?</Label><Input value={count} onChange={e => setCount(e.target.value)} type="number" min="1" max="100" /></div>
          <div className="flex items-center gap-3">
            <Switch checked={unique} onCheckedChange={setUnique} id="unique" />
            <Label htmlFor="unique" className="cursor-pointer">No duplicates (unique numbers)</Label>
          </div>
          <Button className="w-full gap-2" size="lg" onClick={generate}>
            <RefreshCw className="w-4 h-4" /> Generate
          </Button>
        </div>
        {results.length > 0 && (
          <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
            <div className="px-5 py-3 border-b border-border bg-secondary/50">
              <span className="font-semibold text-sm text-foreground">Generated Numbers</span>
            </div>
            <div className="p-5">
              {results.length === 1 ? (
                <div className="text-5xl font-bold text-center py-4 gradient-text">{results[0]}</div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {results.map((n, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-lg bg-secondary text-foreground font-mono font-semibold text-sm">{n}</span>
                  ))}
                </div>
              )}
              <p className="text-xs text-muted-foreground mt-4">Range: {min} – {max} · Count: {results.length}</p>
            </div>
          </div>
        )}
      </div>
    </CalculatorLayout>
  );
}
