import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import ShareButtons from "@/components/ShareButtons";
import { Clock } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useHistory } from "@/contexts/HistoryContext";

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState("1990-01-01");
  const [toDate, setToDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [result, setResult] = useState<null | { years: number; months: number; days: number; totalDays: number; totalWeeks: number; totalMonths: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const birth = new Date(birthDate);
    const to = new Date(toDate);
    if (isNaN(birth.getTime()) || isNaN(to.getTime()) || birth > to) return;

    const totalDays = Math.floor((to.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = (to.getFullYear() - birth.getFullYear()) * 12 + (to.getMonth() - birth.getMonth());

    let years = to.getFullYear() - birth.getFullYear();
    let months = to.getMonth() - birth.getMonth();
    let days = to.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(to.getFullYear(), to.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) { years--; months += 12; }

    const res = { years, months, days, totalDays, totalWeeks, totalMonths };
    setResult(res);
    addEntry({ calculatorType: "age", calculatorName: "Age Calculator", inputs: { birthDate, toDate }, result: { years: String(years), months: String(months), days: String(days), totalDays: String(totalDays) } });
  };

  const pdfSections = useMemo(() => {
    if (!result) return [];
    return [
      { title: "Age Result", rows: [
        { label: "Age", value: `${result.years} years, ${result.months} months, ${result.days} days` },
        { label: "Total Days", value: result.totalDays.toLocaleString() },
        { label: "Total Weeks", value: result.totalWeeks.toLocaleString() },
        { label: "Total Months", value: result.totalMonths.toLocaleString() },
      ]},
    ];
  }, [result]);

  return (
    <CalculatorLayout title="Age Calculator" description="Calculate exact age in years, months, and days between any two dates." breadcrumbs={[{ label: "Date & Time" }, { label: "Age Calculator" }]} icon={<Clock className="w-5 h-5" />}
      canonicalPath="/datetime/age"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="space-y-1.5"><Label>Date of Birth</Label><Input type="date" value={birthDate} onChange={e => setBirthDate(e.target.value)} /></div>
          <div className="space-y-1.5"><Label>Age at Date</Label><Input type="date" value={toDate} onChange={e => setToDate(e.target.value)} /></div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate Age</Button>
        </div>
        {result && (
          <ResultCard title="Age Result" rows={[
            { label: "Age", value: `${result.years} years, ${result.months} months, ${result.days} days`, highlight: true },
            { label: "Total Days", value: result.totalDays.toLocaleString() },
            { label: "Total Weeks", value: result.totalWeeks.toLocaleString() },
            { label: "Total Months", value: result.totalMonths.toLocaleString() },
          ]}>
            <ShareButtons
              title="Age Calculation — Terbit Calculator"
              text={`I am ${result.years} years, ${result.months} months, and ${result.days} days old. Calculate your age at Terbit!`}
            />
          </ResultCard>
        )}
      </div>
    </CalculatorLayout>
  );
}
