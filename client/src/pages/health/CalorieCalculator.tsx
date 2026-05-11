import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import RelatedCalculators from "@/components/RelatedCalculators";
import { Heart, Activity, Zap, TrendingDown } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useHistory } from "@/contexts/HistoryContext";

const ACTIVITY_LEVELS = [
  { value: "1.2", label: "Sedentary (little or no exercise)" },
  { value: "1.375", label: "Lightly active (1–3 days/week)" },
  { value: "1.55", label: "Moderately active (3–5 days/week)" },
  { value: "1.725", label: "Very active (6–7 days/week)" },
  { value: "1.9", label: "Extra active (hard exercise, physical job)" },
];

export default function CalorieCalculator() {
  const [age, setAge] = useState("30");
  const [gender, setGender] = useState("male");
  const [weight, setWeight] = useState("75");
  const [height, setHeight] = useState("175");
  const [activity, setActivity] = useState("1.55");
  const [result, setResult] = useState<null | { bmr: number; tdee: number; lose: number; gain: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const w = parseFloat(weight), h = parseFloat(height), a = parseFloat(age);
    if (!w || !h || !a) return;
    // Mifflin-St Jeor
    const bmr = gender === "male"
      ? 10 * w + 6.25 * h - 5 * a + 5
      : 10 * w + 6.25 * h - 5 * a - 161;
    const tdee = bmr * parseFloat(activity);
    setResult({ bmr, tdee, lose: tdee - 500, gain: tdee + 500 });
    addEntry({ calculatorType: "calorie", calculatorName: "Calorie Calculator", inputs: { age, gender, weight, height, activity }, result: { bmr: bmr.toFixed(0), tdee: tdee.toFixed(0) } });
  };

  const pdfSections = useMemo(() => {
    if (!result) return [];
    return [
      { title: "Daily Calorie Needs", rows: [
        { label: "BMR (Base Metabolic Rate)", value: `${result.bmr.toFixed(0)} kcal/day` },
        { label: "TDEE (Maintenance)", value: `${result.tdee.toFixed(0)} kcal/day` },
        { label: "For Weight Loss (−500 kcal)", value: `${result.lose.toFixed(0)} kcal/day` },
        { label: "For Weight Gain (+500 kcal)", value: `${result.gain.toFixed(0)} kcal/day` },
      ]},
    ];
  }, [result]);

  return (
    <CalculatorLayout title="Calorie Calculator" description="Calculate your daily calorie needs (TDEE) based on the Mifflin-St Jeor equation." breadcrumbs={[{ label: "Health" }, { label: "Calorie Calculator" }]} icon={<Heart className="w-5 h-5" />}
      canonicalPath="/health/calorie"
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
          <div className="space-y-1.5"><Label>Activity Level</Label>
            <Select value={activity} onValueChange={setActivity}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{ACTIVITY_LEVELS.map(l => <SelectItem key={l.value} value={l.value}>{l.label}</SelectItem>)}</SelectContent>
            </Select></div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate</Button>
        </div>
        {result && (
          <ResultCard title="Daily Calorie Needs" rows={[
            { label: "Maintenance (TDEE)", value: `${Math.round(result.tdee)} kcal`, highlight: true },
            { label: "BMR (at rest)", value: `${Math.round(result.bmr)} kcal` },
            { label: "Weight Loss (–500 kcal)", value: `${Math.round(result.lose)} kcal` },
            { label: "Weight Gain (+500 kcal)", value: `${Math.round(result.gain)} kcal` },
          ]} />
        )}
      </div>

      <RelatedCalculators
        calculators={[
          {
            label: "BMI Calculator",
            path: "/health/bmi",
            description: "Calculate your Body Mass Index and health category.",
            icon: <Activity className="w-5 h-5" />
          },
          {
            label: "Body Fat Calculator",
            path: "/health/body-fat",
            description: "Estimate your body fat percentage using the Navy method.",
            icon: <Zap className="w-5 h-5" />
          },
          {
            label: "Ideal Weight Calculator",
            path: "/health/ideal-weight",
            description: "Find your ideal weight range based on height and gender.",
            icon: <TrendingDown className="w-5 h-5" />
          }
        ]}
      />
    </CalculatorLayout>
  );
}
