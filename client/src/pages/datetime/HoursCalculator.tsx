import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import { Clock } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useHistory } from "@/contexts/HistoryContext";

export default function HoursCalculator() {
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:30");
  const [breakMinutes, setBreakMinutes] = useState("30");
  const [result, setResult] = useState<null | { totalHours: number; workedHours: number; breakHours: number; overtime: number }>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const [sh, sm] = startTime.split(":").map(Number);
    const [eh, em] = endTime.split(":").map(Number);
    const startMins = sh * 60 + sm;
    let endMins = eh * 60 + em;
    if (endMins < startMins) endMins += 24 * 60; // overnight shift
    const totalMins = endMins - startMins;
    const breakMins = parseFloat(breakMinutes) || 0;
    const workedMins = Math.max(0, totalMins - breakMins);
    const totalHours = totalMins / 60;
    const workedHours = workedMins / 60;
    const breakHours = breakMins / 60;
    const overtime = Math.max(0, workedHours - 8);
    const res = { totalHours, workedHours, breakHours, overtime };
    setResult(res);
    addEntry({ calculatorType: "hours", calculatorName: "Hours Calculator", inputs: { startTime, endTime, breakMinutes }, result: { workedHours: workedHours.toFixed(2), overtime: overtime.toFixed(2) } });
  };

  const fmtHours = (h: number) => {
    const hrs = Math.floor(h);
    const mins = Math.round((h - hrs) * 60);
    return `${hrs}h ${mins}m`;
  };

  return (
    <CalculatorLayout
      title="Hours Calculator"
      description="Calculate work hours between two times, including break deductions and overtime."
      breadcrumbs={[{ label: "Date & Time" }, { label: "Hours Calculator" }]}
      icon={<Clock className="w-5 h-5" />}
      canonicalPath="/datetime/hours"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="space-y-1.5">
            <Label>Start Time</Label>
            <Input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>End Time</Label>
            <Input type="time" value={endTime} onChange={e => setEndTime(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Break Duration (minutes)</Label>
            <Input type="number" value={breakMinutes} onChange={e => setBreakMinutes(e.target.value)} min="0" />
          </div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate Hours</Button>
        </div>
        {result && (
          <ResultCard
            title="Work Hours Summary"
            rows={[
              { label: "Hours Worked (net)", value: fmtHours(result.workedHours), highlight: true },
              { label: "Total Time (gross)", value: fmtHours(result.totalHours) },
              { label: "Break Time", value: fmtHours(result.breakHours) },
              { label: "Overtime (over 8h)", value: fmtHours(result.overtime) },
              { label: "Decimal Hours", value: result.workedHours.toFixed(4) },
            ]}
          />
        )}
      </div>
    </CalculatorLayout>
  );
}
