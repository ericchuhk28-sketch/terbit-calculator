import CalculatorLayout from "@/components/CalculatorLayout";
import { Calculator } from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import { useHistory } from "@/contexts/HistoryContext";
import { toast } from "sonner";

type AngleMode = "deg" | "rad";

function toRad(val: number, mode: AngleMode) {
  return mode === "deg" ? (val * Math.PI) / 180 : val;
}

const BUTTONS = [
  // Row 1
  { label: "sin", type: "fn", fn: (v: number, m: AngleMode) => Math.sin(toRad(v, m)) },
  { label: "cos", type: "fn", fn: (v: number, m: AngleMode) => Math.cos(toRad(v, m)) },
  { label: "tan", type: "fn", fn: (v: number, m: AngleMode) => Math.tan(toRad(v, m)) },
  { label: "sin⁻¹", type: "fn", fn: (v: number) => (Math.asin(v) * 180) / Math.PI },
  { label: "cos⁻¹", type: "fn", fn: (v: number) => (Math.acos(v) * 180) / Math.PI },
  { label: "tan⁻¹", type: "fn", fn: (v: number) => (Math.atan(v) * 180) / Math.PI },
  // Row 2
  { label: "π", type: "const", value: Math.PI },
  { label: "e", type: "const", value: Math.E },
  { label: "x²", type: "fn", fn: (v: number) => v * v },
  { label: "x³", type: "fn", fn: (v: number) => v * v * v },
  { label: "xʸ", type: "power" },
  { label: "eˣ", type: "fn", fn: (v: number) => Math.exp(v) },
  // Row 3
  { label: "10ˣ", type: "fn", fn: (v: number) => Math.pow(10, v) },
  { label: "√", type: "fn", fn: (v: number) => Math.sqrt(v) },
  { label: "∛", type: "fn", fn: (v: number) => Math.cbrt(v) },
  { label: "ln", type: "fn", fn: (v: number) => Math.log(v) },
  { label: "log", type: "fn", fn: (v: number) => Math.log10(v) },
  { label: "n!", type: "fn", fn: (v: number) => { let r = 1; for (let i = 2; i <= Math.round(v); i++) r *= i; return r; } },
  // Row 4
  { label: "1/x", type: "fn", fn: (v: number) => 1 / v },
  { label: "%", type: "fn", fn: (v: number) => v / 100 },
  { label: "(", type: "paren", value: "(" },
  { label: ")", type: "paren", value: ")" },
  { label: "AC", type: "clear" },
  { label: "⌫", type: "backspace" },
  // Row 5 — digits + ops
  { label: "7", type: "digit" },
  { label: "8", type: "digit" },
  { label: "9", type: "digit" },
  { label: "÷", type: "op", op: "/" },
  { label: "M+", type: "mem", mem: "add" },
  { label: "M-", type: "mem", mem: "sub" },
  // Row 6
  { label: "4", type: "digit" },
  { label: "5", type: "digit" },
  { label: "6", type: "digit" },
  { label: "×", type: "op", op: "*" },
  { label: "MR", type: "mem", mem: "recall" },
  { label: "MC", type: "mem", mem: "clear" },
  // Row 7
  { label: "1", type: "digit" },
  { label: "2", type: "digit" },
  { label: "3", type: "digit" },
  { label: "−", type: "op", op: "-" },
  { label: "Ans", type: "ans" },
  { label: "RND", type: "fn", fn: () => Math.random() },
  // Row 8
  { label: "0", type: "digit", wide: true },
  { label: ".", type: "digit" },
  { label: "EXP", type: "exp" },
  { label: "+", type: "op", op: "+" },
  { label: "=", type: "equals" },
];

function safeEval(expr: string): number {
  // Replace display symbols with JS operators
  const sanitized = expr
    .replace(/÷/g, "/")
    .replace(/×/g, "*")
    .replace(/−/g, "-")
    .replace(/\^/g, "**");
  // Only allow safe characters
  if (!/^[0-9+\-*/.()e\s**]+$/.test(sanitized)) throw new Error("Invalid expression");
  // eslint-disable-next-line no-new-func
  return Function(`"use strict"; return (${sanitized})`)() as number;
}

export default function ScientificCalculator() {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [angleMode, setAngleMode] = useState<AngleMode>("deg");
  const [memory, setMemory] = useState(0);
  const [lastAnswer, setLastAnswer] = useState(0);
  const [justEvaled, setJustEvaled] = useState(false);
  const { addEntry } = useHistory();

  const appendToDisplay = useCallback((val: string) => {
    setDisplay((prev) => {
      if (justEvaled && /[0-9.]/.test(val)) { setJustEvaled(false); return val; }
      setJustEvaled(false);
      if (prev === "0" && /[0-9]/.test(val)) return val;
      if (prev === "Error") return val;
      return prev + val;
    });
  }, [justEvaled]);

  const handleButton = useCallback((btn: typeof BUTTONS[0]) => {
    if (btn.type === "clear") { setDisplay("0"); setExpression(""); setJustEvaled(false); return; }
    if (btn.type === "backspace") {
      setDisplay((prev) => prev.length <= 1 ? "0" : prev.slice(0, -1));
      return;
    }
    if (btn.type === "digit") { appendToDisplay(btn.label); return; }
    if (btn.type === "power") {
      setDisplay((prev) => prev + "^");
      setJustEvaled(false);
      return;
    }
    if (btn.type === "op") {
      setDisplay((prev) => {
        const last = prev.slice(-1);
        if (["+", "−", "×", "÷", "/", "*", "-"].includes(last)) return prev.slice(0, -1) + btn.label;
        return prev + btn.label;
      });
      setJustEvaled(false);
      return;
    }
    if (btn.type === "paren") { appendToDisplay(btn.value as string); return; }
    if (btn.type === "const") { appendToDisplay(String(btn.value)); return; }
    if (btn.type === "exp") { appendToDisplay("e"); return; }
    if (btn.type === "ans") { appendToDisplay(String(lastAnswer)); return; }
    if (btn.type === "fn" && btn.fn) {
      try {
        const val = parseFloat(display);
        const result = (btn.fn as (v: number, m: AngleMode) => number)(val, angleMode);
        const resultStr = Number.isFinite(result) ? String(parseFloat(result.toPrecision(12))) : "Error";
        setExpression(`${btn.label}(${display})`);
        setDisplay(resultStr);
        setJustEvaled(true);
        if (Number.isFinite(result)) setLastAnswer(result);
      } catch {
        setDisplay("Error");
      }
      return;
    }
    if (btn.type === "mem") {
      if (btn.mem === "add") { setMemory((m) => m + parseFloat(display)); toast.success(`M+ ${display}`); }
      if (btn.mem === "sub") { setMemory((m) => m - parseFloat(display)); toast.success(`M- ${display}`); }
      if (btn.mem === "recall") { setDisplay(String(memory)); }
      if (btn.mem === "clear") { setMemory(0); toast.success("Memory cleared"); }
      return;
    }
    if (btn.type === "equals") {
      try {
        const result = safeEval(display);
        const resultStr = Number.isFinite(result) ? String(parseFloat(result.toPrecision(12))) : "Error";
        setExpression(display + " =");
        setDisplay(resultStr);
        setJustEvaled(true);
        if (Number.isFinite(result)) {
          setLastAnswer(result);
          addEntry({
            calculatorType: "scientific",
            calculatorName: "Scientific Calculator",
            inputs: { expression: display },
            result: { value: resultStr },
          });
        }
      } catch {
        setDisplay("Error");
      }
      return;
    }
  }, [display, angleMode, memory, lastAnswer, appendToDisplay, addEntry, justEvaled]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key;
      if (/[0-9.]/.test(key)) { appendToDisplay(key); return; }
      if (key === "Enter" || key === "=") { handleButton({ label: "=", type: "equals" }); return; }
      if (key === "Backspace") { handleButton({ label: "⌫", type: "backspace" }); return; }
      if (key === "Escape") { handleButton({ label: "AC", type: "clear" }); return; }
      if (["+", "-", "*", "/"].includes(key)) {
        const map: Record<string, string> = { "+": "+", "-": "−", "*": "×", "/": "÷" };
        appendToDisplay(map[key]);
      }
      if (key === "(" || key === ")") appendToDisplay(key);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [appendToDisplay, handleButton]);

  const displayFontSize = display.length > 14 ? "text-2xl" : display.length > 10 ? "text-3xl" : "text-4xl";

  return (
    <CalculatorLayout
      title="Scientific Calculator"
      description="Full scientific calculator with trigonometric functions, logarithms, memory, and more."
      breadcrumbs={[{ label: "Math" }, { label: "Scientific Calculator" }]}
      icon={<Calculator className="w-5 h-5" />}
      canonicalPath="/scientific"
      >
      <div className="max-w-md mx-auto">
        {/* Display */}
        <div className="calc-display rounded-2xl p-5 mb-3 min-h-[110px] flex flex-col justify-end shadow-lg">
          <div className="text-white/50 text-sm font-mono min-h-[20px] truncate">{expression}</div>
          <div className={`${displayFontSize} font-bold text-white font-mono text-right break-all leading-tight mt-1`}>
            {display}
          </div>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-white/40 text-xs">MEM: {memory}</span>
            <div className="flex gap-1 ml-auto">
              {(["deg", "rad"] as AngleMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => setAngleMode(m)}
                  className={`px-2 py-0.5 rounded text-xs font-medium transition-colors ${angleMode === m ? "bg-white/20 text-white" : "text-white/40 hover:text-white/70"}`}
                >
                  {m.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-6 gap-1.5">
          {BUTTONS.map((btn, i) => {
            const isEquals = btn.type === "equals";
            const isClear = btn.type === "clear";
            const isOp = btn.type === "op";
            const isFn = btn.type === "fn" || btn.type === "const";
            const isMem = btn.type === "mem";
            const isWide = btn.label === "0";

            return (
              <button
                key={i}
                onClick={() => handleButton(btn)}
                className={[
                  "calc-btn h-11 text-sm",
                  isEquals ? "calc-btn-equals col-span-1" : "",
                  isClear ? "calc-btn-clear" : "",
                  isOp ? "calc-btn-operator" : "",
                  isFn ? "text-xs font-semibold" : "",
                  isMem ? "text-xs text-muted-foreground" : "",
                  isWide ? "col-span-2" : "",
                ].filter(Boolean).join(" ")}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-muted-foreground text-center mt-4">
          Keyboard supported · Angle mode: <strong>{angleMode.toUpperCase()}</strong>
        </p>
      </div>
    </CalculatorLayout>
  );
}
