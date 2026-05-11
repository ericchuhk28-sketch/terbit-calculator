import Layout from "@/components/Layout";
import { useHistory } from "@/contexts/HistoryContext";
import { Clock, Trash2, ChevronRight, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { format } from "date-fns";

const CATEGORY_COLORS: Record<string, string> = {
  mortgage: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  loan: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "compound-interest": "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
  investment: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
  salary: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
  "sales-tax": "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
  inflation: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
  bmi: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
  calorie: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
  "body-fat": "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  bmr: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  "ideal-weight": "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  scientific: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400",
  fraction: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400",
  percentage: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400",
  "std-dev": "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
  triangle: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
  random: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
  age: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  "date-difference": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  time: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  hours: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
};

const CALC_PATHS: Record<string, string> = {
  mortgage: "/financial/mortgage",
  loan: "/financial/loan",
  "compound-interest": "/financial/compound-interest",
  investment: "/financial/investment",
  salary: "/financial/salary",
  "sales-tax": "/financial/sales-tax",
  inflation: "/financial/inflation",
  bmi: "/health/bmi",
  calorie: "/health/calorie",
  "body-fat": "/health/body-fat",
  bmr: "/health/bmr",
  "ideal-weight": "/health/ideal-weight",
  scientific: "/scientific",
  fraction: "/math/fraction",
  percentage: "/math/percentage",
  "std-dev": "/math/std-dev",
  triangle: "/math/triangle",
  random: "/math/random",
  age: "/datetime/age",
  "date-difference": "/datetime/date-difference",
  time: "/datetime/time",
  hours: "/datetime/hours",
};

export default function HistoryPage() {
  const { history, clearHistory, removeEntry } = useHistory();

  return (
    <Layout>
      <div className="container py-8 md:py-12">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: "var(--terbit-gradient)" }}>
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Calculation History</h1>
              <p className="text-sm text-muted-foreground">{history.length} saved calculation{history.length !== 1 ? "s" : ""} this session</p>
            </div>
          </div>
          {history.length > 0 && (
            <Button variant="outline" size="sm" className="gap-2 text-destructive hover:text-destructive" onClick={clearHistory}>
              <Trash2 className="w-4 h-4" />
              Clear All
            </Button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-border rounded-2xl">
            <Calculator className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-40" />
            <h2 className="text-lg font-semibold text-foreground mb-2">No calculations yet</h2>
            <p className="text-muted-foreground text-sm mb-6">Your calculation history will appear here as you use the calculators.</p>
            <Link href="/">
              <Button>Browse Calculators</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {[...history].reverse().map((entry) => {
              const colorClass = CATEGORY_COLORS[entry.calculatorType] || "bg-secondary text-secondary-foreground";
              const path = CALC_PATHS[entry.calculatorType];
              return (
                <div key={entry.id} className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card hover:shadow-sm transition-all">
                  <div className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex-shrink-0 mt-0.5 ${colorClass}`}>
                    {entry.calculatorName.replace(" Calculator", "").replace(" Generator", "")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-sm text-foreground">{entry.calculatorName}</span>
                      <span className="text-xs text-muted-foreground">
                        {format(new Date(entry.timestamp), "MMM d, yyyy · h:mm a")}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                      {Object.entries(entry.inputs).slice(0, 4).map(([k, v]) => (
                        <span key={k} className="text-xs text-muted-foreground">
                          <span className="font-medium text-foreground/70">{k}:</span> {String(v)}
                        </span>
                      ))}
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                      {Object.entries(entry.result).slice(0, 3).map(([k, v]) => (
                        <span key={k} className="text-xs font-semibold text-primary">
                          {k}: {String(v)}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {path && (
                      <Link href={path}>
                        <Button variant="ghost" size="sm" className="h-8 px-2 gap-1 text-xs">
                          Open <ChevronRight className="w-3.5 h-3.5" />
                        </Button>
                      </Link>
                    )}
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive" onClick={() => removeEntry(entry.id)}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
