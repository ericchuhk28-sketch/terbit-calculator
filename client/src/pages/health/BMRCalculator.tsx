import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import { Heart } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useHistory } from "@/contexts/HistoryContext";

export default function BMRCalculator() {
  const [age, setAge] = useState("30");
  const [gender, setGender] = useState("male");
  const [weight, setWeight] = useState("75");
  const [height, setHeight] = useState("175");
  const [result, setResult] = useState<null | { mifflin: number; harris: number; katch: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const w = parseFloat(weight), h = parseFloat(height), a = parseFloat(age);
    if (!w || !h || !a) return;
    const mifflin = gender === "male"
      ? 10 * w + 6.25 * h - 5 * a + 5
      : 10 * w + 6.25 * h - 5 * a - 161;
    const harris = gender === "male"
      ? 88.362 + 13.397 * w + 4.799 * h - 5.677 * a
      : 447.593 + 9.247 * w + 3.098 * h - 4.330 * a;
    const katch = 370 + 21.6 * (w * 0.85); // simplified (assumes ~15% body fat)
    setResult({ mifflin, harris, katch });
    addEntry({ calculatorType: "bmr", calculatorName: "BMR Calculator", inputs: { age, gender, weight, height }, result: { mifflin: mifflin.toFixed(0), harris: harris.toFixed(0) } });
  };

  const pdfSections = useMemo(() => {
    if (!result) return [];
    return [
      { title: "BMR Results", rows: [
        { label: "Mifflin-St Jeor", value: `${result.mifflin.toFixed(0)} kcal/day` },
        { label: "Harris-Benedict", value: `${result.harris.toFixed(0)} kcal/day` },
        { label: "Katch-McArdle", value: `${result.katch.toFixed(0)} kcal/day` },
      ]},
    ];
  }, [result]);

  return (
    <CalculatorLayout title="BMR Calculator" description="Calculate your Basal Metabolic Rate — the calories your body burns at complete rest." breadcrumbs={[{ label: "Health" }, { label: "BMR Calculator" }]} icon={<Heart className="w-5 h-5" />}
      canonicalPath="/health/bmr"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="flex gap-3">
            <div className="space-y-1.5 flex-1"><Label>Age</Label><Input value={age} onChange={e => setAge(e.target.value)} type="number" /></div>
            <div className="space-y-1.5 flex-1"><Label>Gender</Label>
              <Select value={gender} onValueChange={setGender}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select></div>
          </div>
          <div className="space-y-1.5"><Label>Weight (kg)</Label><Input value={weight} onChange={e => setWeight(e.target.value)} type="number" /></div>
          <div className="space-y-1.5"><Label>Height (cm)</Label><Input value={height} onChange={e => setHeight(e.target.value)} type="number" /></div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate BMR</Button>
        </div>
        {result && (
          <ResultCard title="BMR Results" rows={[
            { label: "Mifflin-St Jeor (recommended)", value: `${Math.round(result.mifflin)} kcal/day`, highlight: true },
            { label: "Harris-Benedict", value: `${Math.round(result.harris)} kcal/day` },
            { label: "Katch-McArdle (est.)", value: `${Math.round(result.katch)} kcal/day` },
          ]} />
        )}
      </div>
    </CalculatorLayout>
  );
}
