import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import { Clock } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useHistory } from "@/contexts/HistoryContext";

export default function DateDifferenceCalculator() {
  const [date1, setDate1] = useState("2024-01-01");
  const [date2, setDate2] = useState(() => new Date().toISOString().split("T")[0]);
  const [result, setResult] = useState<null | { days: number; weeks: number; months: number; years: number; hours: number; minutes: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const d1 = new Date(date1), d2 = new Date(date2);
    if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return;
    const earlier = d1 < d2 ? d1 : d2;
    const later = d1 < d2 ? d2 : d1;
    const diffMs = later.getTime() - earlier.getTime();
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(days / 7);
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor(diffMs / (1000 * 60));
    const months = (later.getFullYear() - earlier.getFullYear()) * 12 + (later.getMonth() - earlier.getMonth());
    const years = later.getFullYear() - earlier.getFullYear();
    const res = { days, weeks, months, years, hours, minutes };
    setResult(res);
    addEntry({ calculatorType: "date-difference", calculatorName: "Date Difference Calculator", inputs: { date1, date2 }, result: { days: String(days), weeks: String(weeks) } });
  };

  const pdfSections = useMemo(() => {
    if (!result) return [];
    return [
      { title: "Date Difference", rows: [
        { label: "Days", value: result.days.toLocaleString() },
        { label: "Weeks", value: result.weeks.toLocaleString() },
        { label: "Months", value: result.months.toLocaleString() },
        { label: "Years", value: result.years.toLocaleString() },
        { label: "Hours", value: result.hours.toLocaleString() },
        { label: "Minutes", value: result.minutes.toLocaleString() },
      ]},
    ];
  }, [result]);

  return (
    <CalculatorLayout title="Date Difference Calculator" description="Calculate the exact number of days, weeks, months, and years between two dates." breadcrumbs={[{ label: "Date & Time" }, { label: "Date Difference" }]} icon={<Clock className="w-5 h-5" />}
      canonicalPath="/datetime/date-difference"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="space-y-1.5"><Label>Start Date</Label><Input type="date" value={date1} onChange={e => setDate1(e.target.value)} /></div>
          <div className="space-y-1.5"><Label>End Date</Label><Input type="date" value={date2} onChange={e => setDate2(e.target.value)} /></div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate Difference</Button>
        </div>
        {result && (
          <ResultCard title="Date Difference" rows={[
            { label: "Days", value: result.days.toLocaleString(), highlight: true },
            { label: "Weeks", value: result.weeks.toLocaleString() },
            { label: "Months (approx.)", value: result.months.toLocaleString() },
            { label: "Years (approx.)", value: result.years.toLocaleString() },
            { label: "Hours", value: result.hours.toLocaleString() },
            { label: "Minutes", value: result.minutes.toLocaleString() },
          ]} />
        )}
      </div>
    </CalculatorLayout>
  );
}
