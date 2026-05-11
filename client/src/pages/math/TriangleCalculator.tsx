import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import { Calculator } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useHistory } from "@/contexts/HistoryContext";

export default function TriangleCalculator() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("4");
  const [c, setC] = useState("5");
  const [result, setResult] = useState<null | { area: number; perimeter: number; angleA: number; angleB: number; angleC: number; valid: boolean }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const sa = parseFloat(a), sb = parseFloat(b), sc = parseFloat(c);
    if (!sa || !sb || !sc) return;
    const valid = sa + sb > sc && sa + sc > sb && sb + sc > sa;
    if (!valid) { setResult({ area: 0, perimeter: 0, angleA: 0, angleB: 0, angleC: 0, valid: false }); return; }
    const s = (sa + sb + sc) / 2;
    const area = Math.sqrt(s * (s - sa) * (s - sb) * (s - sc));
    const perimeter = sa + sb + sc;
    const angleA = (Math.acos((sb * sb + sc * sc - sa * sa) / (2 * sb * sc)) * 180) / Math.PI;
    const angleB = (Math.acos((sa * sa + sc * sc - sb * sb) / (2 * sa * sc)) * 180) / Math.PI;
    const angleC = 180 - angleA - angleB;
    const res = { area, perimeter, angleA, angleB, angleC, valid: true };
    setResult(res);
    addEntry({ calculatorType: "triangle", calculatorName: "Triangle Calculator", inputs: { a, b, c }, result: { area: area.toFixed(4), perimeter: perimeter.toFixed(4) } });
  };

  return (
    <CalculatorLayout title="Triangle Calculator" description="Calculate area, perimeter, and all angles of a triangle from its three side lengths." breadcrumbs={[{ label: "Math" }, { label: "Triangle Calculator" }]} icon={<Calculator className="w-5 h-5" />}
      canonicalPath="/math/triangle"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <p className="text-sm text-muted-foreground">Enter the three side lengths of the triangle.</p>
          <div className="space-y-1.5"><Label>Side A</Label><Input value={a} onChange={e => setA(e.target.value)} type="number" step="any" /></div>
          <div className="space-y-1.5"><Label>Side B</Label><Input value={b} onChange={e => setB(e.target.value)} type="number" step="any" /></div>
          <div className="space-y-1.5"><Label>Side C</Label><Input value={c} onChange={e => setC(e.target.value)} type="number" step="any" /></div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate</Button>
        </div>
        {result && (
          result.valid ? (
            <ResultCard title="Triangle Results" rows={[
              { label: "Area", value: result.area.toFixed(6), highlight: true },
              { label: "Perimeter", value: result.perimeter.toFixed(6) },
              { label: "Angle A (opposite side a)", value: `${result.angleA.toFixed(4)}°` },
              { label: "Angle B (opposite side b)", value: `${result.angleB.toFixed(4)}°` },
              { label: "Angle C (opposite side c)", value: `${result.angleC.toFixed(4)}°` },
            ]} />
          ) : (
            <div className="rounded-xl border border-destructive/50 bg-destructive/10 p-5 text-destructive text-sm font-medium">
              These side lengths do not form a valid triangle. The sum of any two sides must be greater than the third side.
            </div>
          )
        )}
      </div>
    </CalculatorLayout>
  );
}
