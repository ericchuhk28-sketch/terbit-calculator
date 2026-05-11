import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import { Clock } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useHistory } from "@/contexts/HistoryContext";

export default function TimeCalculator() {
  const [h1, setH1] = useState("2"); const [m1, setM1] = useState("30"); const [s1, setS1] = useState("0");
  const [h2, setH2] = useState("1"); const [m2, setM2] = useState("45"); const [s2, setS2] = useState("30");
  const [op, setOp] = useState("add");
  const [result, setResult] = useState<null | { hours: number; minutes: number; seconds: number; totalSeconds: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const total1 = parseInt(h1) * 3600 + parseInt(m1) * 60 + parseInt(s1);
    const total2 = parseInt(h2) * 3600 + parseInt(m2) * 60 + parseInt(s2);
    let totalSeconds = op === "add" ? total1 + total2 : Math.abs(total1 - total2);
    const hours = Math.floor(totalSeconds / 3600);
    totalSeconds %= 3600;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const res = { hours, minutes, seconds, totalSeconds: op === "add" ? total1 + total2 : Math.abs(total1 - total2) };
    setResult(res);
    addEntry({ calculatorType: "time", calculatorName: "Time Calculator", inputs: { h1, m1, s1, op, h2, m2, s2 }, result: { result: `${hours}h ${minutes}m ${seconds}s` } });
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <CalculatorLayout title="Time Calculator" description="Add or subtract time values in hours, minutes, and seconds." breadcrumbs={[{ label: "Date & Time" }, { label: "Time Calculator" }]} icon={<Clock className="w-5 h-5" />}
      canonicalPath="/datetime/time"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div>
            <Label className="mb-2 block">First Time Value</Label>
            <div className="flex gap-2">
              <div className="flex-1 space-y-1"><Label className="text-xs text-muted-foreground">Hours</Label><Input value={h1} onChange={e => setH1(e.target.value)} type="number" min="0" /></div>
              <div className="flex-1 space-y-1"><Label className="text-xs text-muted-foreground">Minutes</Label><Input value={m1} onChange={e => setM1(e.target.value)} type="number" min="0" max="59" /></div>
              <div className="flex-1 space-y-1"><Label className="text-xs text-muted-foreground">Seconds</Label><Input value={s1} onChange={e => setS1(e.target.value)} type="number" min="0" max="59" /></div>
            </div>
          </div>
          <div className="space-y-1.5"><Label>Operation</Label>
            <Select value={op} onValueChange={setOp}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="add">Add (+)</SelectItem>
                <SelectItem value="subtract">Subtract (−)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="mb-2 block">Second Time Value</Label>
            <div className="flex gap-2">
              <div className="flex-1 space-y-1"><Label className="text-xs text-muted-foreground">Hours</Label><Input value={h2} onChange={e => setH2(e.target.value)} type="number" min="0" /></div>
              <div className="flex-1 space-y-1"><Label className="text-xs text-muted-foreground">Minutes</Label><Input value={m2} onChange={e => setM2(e.target.value)} type="number" min="0" max="59" /></div>
              <div className="flex-1 space-y-1"><Label className="text-xs text-muted-foreground">Seconds</Label><Input value={s2} onChange={e => setS2(e.target.value)} type="number" min="0" max="59" /></div>
            </div>
          </div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate</Button>
        </div>
        {result && (
          <ResultCard title="Time Result" rows={[
            { label: "Result", value: `${result.hours}h ${pad(result.minutes)}m ${pad(result.seconds)}s`, highlight: true },
            { label: "Total Seconds", value: result.totalSeconds.toLocaleString() },
            { label: "Total Minutes", value: Math.floor(result.totalSeconds / 60).toLocaleString() },
            { label: "Total Hours", value: (result.totalSeconds / 3600).toFixed(4) },
          ]} />
        )}
      </div>
    </CalculatorLayout>
  );
}
