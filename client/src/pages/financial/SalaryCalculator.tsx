import CalculatorLayout from "@/components/CalculatorLayout";
import ResultCard from "@/components/ResultCard";
import { TrendingUp } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useHistory } from "@/contexts/HistoryContext";

export default function SalaryCalculator() {
  const [salary, setSalary] = useState("75000");
  const [period, setPeriod] = useState("annual");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [result, setResult] = useState<null | Record<string, number>>(null);
  const { addEntry } = useHistory();

  const calculate = () => {
    const val = parseFloat(salary);
    const hrs = parseFloat(hoursPerWeek) || 40;
    if (!val) return;
    let annual = val;
    if (period === "hourly") annual = val * hrs * 52;
    else if (period === "monthly") annual = val * 12;
    else if (period === "weekly") annual = val * 52;
    else if (period === "biweekly") annual = val * 26;
    const monthly = annual / 12;
    const biweekly = annual / 26;
    const weekly = annual / 52;
    const daily = annual / 260;
    const hourly = annual / (hrs * 52);
    const res = { annual, monthly, biweekly, weekly, daily, hourly };
    setResult(res);
    addEntry({ calculatorType: "salary", calculatorName: "Salary Calculator", inputs: { salary, period, hoursPerWeek }, result: { annual: annual.toFixed(2), hourly: hourly.toFixed(2) } });
  };

  const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

  const pdfSections = useMemo(() => {
    if (!result) return [];
    const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
    return [
      { title: "Salary Breakdown", rows: [
        { label: "Annual", value: fmt(result.annual) },
        { label: "Monthly", value: fmt(result.monthly) },
        { label: "Weekly", value: fmt(result.weekly) },
        { label: "Daily", value: fmt(result.daily) },
        { label: "Hourly", value: fmt(result.hourly) },
      ]},
    ];
  }, [result]);

  return (
    <CalculatorLayout title="Salary Calculator" description="Convert between hourly, weekly, monthly, and annual salary figures." breadcrumbs={[{ label: "Financial" }, { label: "Salary Calculator" }]} icon={<TrendingUp className="w-5 h-5" />}
      canonicalPath="/financial/salary"
      >
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        <div className="space-y-5">
          <div className="space-y-1.5"><Label>Salary Amount</Label>
            <div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
              <Input className="pl-7" value={salary} onChange={e => setSalary(e.target.value)} type="number" /></div></div>
          <div className="space-y-1.5"><Label>Pay Period</Label>
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="hourly">Hourly</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="biweekly">Bi-weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="annual">Annual</SelectItem>
              </SelectContent>
            </Select></div>
          <div className="space-y-1.5"><Label>Hours per Week</Label>
            <Input value={hoursPerWeek} onChange={e => setHoursPerWeek(e.target.value)} type="number" /></div>
          <Button className="w-full" size="lg" onClick={calculate}>Calculate</Button>
        </div>
        {result && (
          <ResultCard title="Salary Breakdown"
            rows={[
              { label: "Annual", value: fmt(result.annual), highlight: true },
              { label: "Monthly", value: fmt(result.monthly) },
              { label: "Bi-weekly", value: fmt(result.biweekly) },
              { label: "Weekly", value: fmt(result.weekly) },
              { label: "Daily", value: fmt(result.daily) },
              { label: "Hourly", value: fmt(result.hourly) },
            ]} />
        )}
      </div>
    </CalculatorLayout>
  );
}
