import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import { Heart } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useHistory } from "@/contexts/HistoryContext";

export default function IdealWeightCalculator() {
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState("175");
  const [result, setResult] = useState<null | { devine: number; robinson: number; miller: number; bmi: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const h = parseFloat(height);
    if (!h) return;
    const inchesOver5ft = (h / 2.54) - 60;
    let devine: number, robinson: number, miller: number;
    if (gender === "male") {
      devine = 50 + 2.3 * inchesOver5ft;
      robinson = 52 + 1.9 * inchesOver5ft;
      miller = 56.2 + 1.41 * inchesOver5ft;
    } else {
      devine = 45.5 + 2.3 * inchesOver5ft;
      robinson = 49 + 1.7 * inchesOver5ft;
      miller = 53.1 + 1.36 * inchesOver5ft;
    }
    const hm = h / 100;
    const bmi = 21.75 * hm * hm; // midpoint of healthy BMI range
    setResult({ devine, robinson, miller, bmi });
    addEntry({ calculatorType: "ideal-weight", calculatorName: "Ideal Weight Calculator", inputs: { gender, height }, result: { devine: devine.toFixed(1), robinson: robinson.toFixed(1) } });
  };

  const pdfSections = useMemo(() => {
    if (!result) return [];
    return [
      { title: "Ideal Weight Estimates", rows: [
        { label: "Devine Formula", value: `${result.devine.toFixed(1)} kg` },
        { label: "Robinson Formula", value: `${result.robinson.toFixed(1)} kg` },
        { label: "Miller Formula", value: `${result.miller.toFixed(1)} kg` },
        { label: "BMI-Based (22.5)", value: `${result.bmi.toFixed(1)} kg` },
      ]},
    ];
  }, [result]);

  return (
    <CalculatorLayout title="Ideal Weight Calculator" description="Estimate your ideal body weight using multiple established formulas." breadcrumbs={[{ label: "Health" }, { label: "Ideal Weight Calculator" }]} icon={<Heart className="w-5 h-5" />}
      canonicalPath="/health/ideal-weight"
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
          <Button className="w-full" size="lg" onClick={calculate}>Calculate</Button>
        </div>
        {result && (
          <ResultCard title="Ideal Weight Estimates" rows={[
            { label: "Devine Formula", value: `${result.devine.toFixed(1)} kg`, highlight: true },
            { label: "Robinson Formula", value: `${result.robinson.toFixed(1)} kg` },
            { label: "Miller Formula", value: `${result.miller.toFixed(1)} kg` },
            { label: "Healthy BMI midpoint", value: `${result.bmi.toFixed(1)} kg` },
          ]} />
        )}
      </div>
    </CalculatorLayout>
  );
}
