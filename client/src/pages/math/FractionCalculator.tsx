import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import { Calculator } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useHistory } from "@/contexts/HistoryContext";

function gcd(a: number, b: number): number { return b === 0 ? Math.abs(a) : gcd(b, a % b); }
function simplify(n: number, d: number) { const g = gcd(n, d); return [n / g, d / g]; }

export default function FractionCalculator() {
  const [n1, setN1] = useState("1"); const [d1, setD1] = useState("2");
  const [n2, setN2] = useState("1"); const [d2, setD2] = useState("3");
  const [op, setOp] = useState("add");
  const [result, setResult] = useState<null | { num: number; den: number; decimal: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const a = parseInt(n1), b = parseInt(d1), c = parseInt(n2), d = parseInt(d2);
    if (!b || !d) return;
    let rn: number, rd: number;
    if (op === "add") { rn = a * d + c * b; rd = b * d; }
    else if (op === "subtract") { rn = a * d - c * b; rd = b * d; }
    else if (op === "multiply") { rn = a * c; rd = b * d; }
    else { rn = a * d; rd = b * c; }
    const [sn, sd] = simplify(rn, rd);
    const res = { num: sn, den: sd, decimal: sn / sd };
    setResult(res);
    addEntry({ calculatorType: "fraction", calculatorName: "Fraction Calculator", inputs: { n1, d1, op, n2, d2 }, result: { fraction: `${sn}/${sd}`, decimal: res.decimal.toFixed(6) } });
  };

  const opLabels: Record<string, string> = { add: "+", subtract: "−", multiply: "×", divide: "÷" };

  return (
    <CalculatorLayout title="Fraction Calculator" description="Add, subtract, multiply, and divide fractions with automatic simplification." breadcrumbs={[{ label: "Math" }, { label: "Fraction Calculator" }]} icon={<Calculator className="w-5 h-5" />}
      canonicalPath="/math/fraction"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="flex items-end gap-3">
            <div className="space-y-1.5 flex-1">
              <Label>First Fraction</Label>
              <Input value={n1} onChange={e => setN1(e.target.value)} type="number" placeholder="Numerator" />
              <div className="border-t-2 border-foreground my-1" />
              <Input value={d1} onChange={e => setD1(e.target.value)} type="number" placeholder="Denominator" />
            </div>
            <div className="space-y-1.5 w-28">
              <Label>Operation</Label>
              <Select value={op} onValueChange={setOp}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="add">Add (+)</SelectItem>
                  <SelectItem value="subtract">Subtract (−)</SelectItem>
                  <SelectItem value="multiply">Multiply (×)</SelectItem>
                  <SelectItem value="divide">Divide (÷)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5 flex-1">
              <Label>Second Fraction</Label>
              <Input value={n2} onChange={e => setN2(e.target.value)} type="number" placeholder="Numerator" />
              <div className="border-t-2 border-foreground my-1" />
              <Input value={d2} onChange={e => setD2(e.target.value)} type="number" placeholder="Denominator" />
            </div>
          </div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate</Button>
        </div>
        {result && (
          <ResultCard title="Fraction Result" rows={[
            { label: "Result (fraction)", value: `${result.num} / ${result.den}`, highlight: true },
            { label: "Decimal", value: result.decimal.toFixed(8) },
            { label: "Expression", value: `${n1}/${d1} ${opLabels[op]} ${n2}/${d2}` },
          ]} />
        )}
      </div>
    </CalculatorLayout>
  );
}
