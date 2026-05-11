import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";
import { Heart, Activity, Zap, TrendingDown } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useHistory } from "@/contexts/HistoryContext";

function getBMICategory(bmi: number) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal weight";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

export default function BMICalculator() {
  const [unit, setUnit] = useState("metric");
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("175");
  const [weightLbs, setWeightLbs] = useState("154");
  const [heightFt, setHeightFt] = useState("5");
  const [heightIn, setHeightIn] = useState("9");
  const [result, setResult] = useState<null | { bmi: number; category: string }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    let bmi: number;
    if (unit === "metric") {
      const w = parseFloat(weight);
      const h = parseFloat(height) / 100;
      bmi = w / (h * h);
    } else {
      const w = parseFloat(weightLbs);
      const h = parseFloat(heightFt) * 12 + parseFloat(heightIn);
      bmi = (w / (h * h)) * 703;
    }
    if (!isFinite(bmi) || bmi <= 0) return;
    const category = getBMICategory(bmi);
    setResult({ bmi, category });
    addEntry({
      calculatorType: "bmi", calculatorName: "BMI Calculator",
      inputs: unit === "metric" ? { weight, height, unit } : { weightLbs, heightFt, heightIn, unit },
      result: { bmi: bmi.toFixed(1), category },
    });
  };

  const pdfSections = useMemo(() => {
    if (!result) return [];
    return [{ title: "BMI Result", rows: [
      { label: "Unit System", value: unit === "metric" ? "Metric" : "Imperial" },
      unit === "metric"
        ? { label: "Weight / Height", value: `${weight} kg / ${height} cm` }
        : { label: "Weight / Height", value: `${weightLbs} lbs / ${heightFt}'${heightIn}"` },
      { label: "BMI", value: result.bmi.toFixed(1) },
      { label: "Category", value: result.category },
    ]}];
  }, [result, unit, weight, height, weightLbs, heightFt, heightIn]);

  return (
    <CalculatorLayout title="BMI Calculator" description="Calculate your Body Mass Index using metric or imperial measurements." breadcrumbs={[{ label: "Health" }, { label: "BMI Calculator" }]} icon={<Heart className="w-5 h-5" />} pdfSections={pdfSections} calculatorType="bmi" canonicalPath="/health/bmi">
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="space-y-1.5"><Label>Unit System</Label>
            <Select value={unit} onValueChange={setUnit}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="metric">Metric (kg, cm)</SelectItem>
                <SelectItem value="imperial">Imperial (lbs, ft/in)</SelectItem>
              </SelectContent>
            </Select></div>
          {unit === "metric" ? (
            <>
              <div className="space-y-1.5"><Label>Weight (kg)</Label><Input value={weight} onChange={e => setWeight(e.target.value)} type="number" /></div>
              <div className="space-y-1.5"><Label>Height (cm)</Label><Input value={height} onChange={e => setHeight(e.target.value)} type="number" /></div>
            </>
          ) : (
            <>
              <div className="space-y-1.5"><Label>Weight (lbs)</Label><Input value={weightLbs} onChange={e => setWeightLbs(e.target.value)} type="number" /></div>
              <div className="flex gap-3">
                <div className="space-y-1.5 flex-1"><Label>Height (ft)</Label><Input value={heightFt} onChange={e => setHeightFt(e.target.value)} type="number" /></div>
                <div className="space-y-1.5 flex-1"><Label>Height (in)</Label><Input value={heightIn} onChange={e => setHeightIn(e.target.value)} type="number" /></div>
              </div>
            </>
          )}
          <Button className="w-full" size="lg" onClick={calculate}>Calculate BMI</Button>
        </div>
        {result && (
          <div className="space-y-4">
            <ResultCard title="BMI Result" rows={[
              { label: "Your BMI", value: result.bmi.toFixed(1), highlight: true },
              { label: "Category", value: result.category },
              { label: "Underweight", value: "< 18.5" },
              { label: "Normal weight", value: "18.5 – 24.9" },
              { label: "Overweight", value: "25 – 29.9" },
              { label: "Obese", value: "≥ 30" },
            ]}>
              <ShareButtons
                title="BMI Calculation — Terbit Calculator"
                text={`My BMI is ${result.bmi.toFixed(1)} (${result.category}). Calculate yours at Terbit!`}
              />
            </ResultCard>
          </div>
        )}
      </div>

      <RelatedCalculators
        calculators={[
          {
            label: "Body Fat Calculator",
            path: "/health/body-fat",
            description: "Estimate your body fat percentage using the Navy method.",
            icon: <Activity className="w-5 h-5" />
          },
          {
            label: "Calorie Calculator",
            path: "/health/calorie",
            description: "Calculate your daily calorie needs based on activity level.",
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
