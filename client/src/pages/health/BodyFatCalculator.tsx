import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import { Heart } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useHistory } from "@/contexts/HistoryContext";

function getCategory(bf: number, gender: string) {
  if (gender === "male") {
    if (bf < 6) return "Essential fat";
    if (bf < 14) return "Athletic";
    if (bf < 18) return "Fitness";
    if (bf < 25) return "Average";
    return "Obese";
  } else {
    if (bf < 14) return "Essential fat";
    if (bf < 21) return "Athletic";
    if (bf < 25) return "Fitness";
    if (bf < 32) return "Average";
    return "Obese";
  }
}

export default function BodyFatCalculator() {
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState("175");
  const [neck, setNeck] = useState("38");
  const [waist, setWaist] = useState("85");
  const [hip, setHip] = useState("95");
  const [result, setResult] = useState<null | { bodyFat: number; category: string; fatMass: number; leanMass: number; weight: number }>(null);
  const [weight, setWeight] = useState("75");
  const { addEntry } = useHistory();

  const calculate = () => {
    const h = parseFloat(height), n = parseFloat(neck), w = parseFloat(waist), hi = parseFloat(hip);
    if (!h || !n || !w) return;
    let bf: number;
    if (gender === "male") {
      bf = 495 / (1.0324 - 0.19077 * Math.log10(w - n) + 0.15456 * Math.log10(h)) - 450;
    } else {
      bf = 495 / (1.29579 - 0.35004 * Math.log10(w + hi - n) + 0.22100 * Math.log10(h)) - 450;
    }
    if (!isFinite(bf) || bf < 0) return;
    const wt = parseFloat(weight) || 70;
    const fatMass = (bf / 100) * wt;
    const leanMass = wt - fatMass;
    const res = { bodyFat: bf, category: getCategory(bf, gender), fatMass, leanMass, weight: wt };
    setResult(res);
    addEntry({ calculatorType: "body-fat", calculatorName: "Body Fat Calculator", inputs: { gender, height, neck, waist, hip, weight }, result: { bodyFat: bf.toFixed(1), category: res.category } });
  };

  const pdfSections = useMemo(() => {
    if (!result) return [];
    return [
      { title: "Body Fat Results", rows: [
        { label: "Body Fat %", value: `${result.bodyFat.toFixed(1)}%` },
        { label: "Category", value: result.category },
        { label: "Fat Mass", value: `${result.fatMass.toFixed(1)} kg` },
        { label: "Lean Mass", value: `${result.leanMass.toFixed(1)} kg` },
      ]},
    ];
  }, [result]);

  return (
    <CalculatorLayout title="Body Fat Calculator" description="Estimate body fat percentage using the U.S. Navy circumference method." breadcrumbs={[{ label: "Health" }, { label: "Body Fat Calculator" }]} icon={<Heart className="w-5 h-5" />}
      canonicalPath="/health/body-fat"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="space-y-1.5"><Label>Gender</Label>
            <Select value={gender} onValueChange={setGender}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select></div>
          <div className="space-y-1.5"><Label>Height (cm)</Label><Input value={height} onChange={e => setHeight(e.target.value)} type="number" /></div>
          <div className="space-y-1.5"><Label>Weight (kg)</Label><Input value={weight} onChange={e => setWeight(e.target.value)} type="number" /></div>
          <div className="space-y-1.5"><Label>Neck circumference (cm)</Label><Input value={neck} onChange={e => setNeck(e.target.value)} type="number" /></div>
          <div className="space-y-1.5"><Label>Waist circumference (cm)</Label><Input value={waist} onChange={e => setWaist(e.target.value)} type="number" /></div>
          {gender === "female" && (
            <div className="space-y-1.5"><Label>Hip circumference (cm)</Label><Input value={hip} onChange={e => setHip(e.target.value)} type="number" /></div>
          )}
          <Button className="w-full" size="lg" onClick={calculate}>Calculate</Button>
        </div>
        {result && (
          <ResultCard title="Body Fat Result" rows={[
            { label: "Body Fat %", value: `${result.bodyFat.toFixed(1)}%`, highlight: true },
            { label: "Category", value: result.category },
            { label: "Fat Mass", value: `${result.fatMass.toFixed(1)} kg` },
            { label: "Lean Mass", value: `${result.leanMass.toFixed(1)} kg` },
          ]} />
        )}
      </div>
    </CalculatorLayout>
  );
}
