import { useState, useCallback, useRef, useMemo, useEffect } from "react";
import Layout from "@/components/Layout";
import PdfExportButton from "@/components/PdfExportButton";
import ShareButtons from "@/components/ShareButtons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import {
  Package, Truck, Shield, FileText, Warehouse, MapPin,
  DollarSign, AlertTriangle, BarChart3, Copy, Share2,
  ChevronDown, ChevronUp, Info, Plus, Trash2, TrendingDown, CheckCircle, ArrowRightLeft, Loader2
} from "lucide-react";
import { useHistory } from "@/contexts/HistoryContext";
import { trpc } from "@/lib/trpc";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from "recharts";
import { Link } from "wouter";

// ── Types ──────────────────────────────────────────────────────────────────
interface CostInputs {
  // Product
  unitPrice: string;
  quantity: string;
  currency: string;
  exchangeRate: string;
  // Logistics
  freightCost: string;
  freightType: string;
  insurance: string;
  // Import & Compliance
  customsDutyRate: string;
  vatRate: string;
  brokerageFee: string;
  portHandling: string;
  inspectionFee: string;
  // Warehousing & Delivery
  warehouseCost: string;
  lastMileCost: string;
  // Risk & Finance
  paymentTermsCost: string;
  defectAllowanceRate: string;
  otherCosts: string;
}

interface SupplierData {
  name: string;
  inputs: CostInputs;
}

const DEFAULT_INPUTS: CostInputs = {
  unitPrice: "",
  quantity: "1000",
  currency: "USD",
  exchangeRate: "1",
  freightCost: "",
  freightType: "sea",
  insurance: "",
  customsDutyRate: "",
  vatRate: "",
  brokerageFee: "",
  portHandling: "",
  inspectionFee: "",
  warehouseCost: "",
  lastMileCost: "",
  paymentTermsCost: "",
  defectAllowanceRate: "",
  otherCosts: "",
};

const CURRENCIES = ["USD", "EUR", "GBP", "MYR", "SGD", "AUD", "JPY", "CNY", "INR", "IDR"];
const FREIGHT_TYPES = [
  { value: "sea", label: "Sea Freight (FCL/LCL)" },
  { value: "air", label: "Air Freight" },
  { value: "road", label: "Road/Truck" },
  { value: "rail", label: "Rail" },
  { value: "courier", label: "Express Courier" },
];

const CHART_COLORS = [
  "#1f6b1f", "#c8d400", "#2d8a2d", "#a0b800", "#4aaa4a",
  "#8fa000", "#6dc46d", "#6e7a00", "#3d9e3d", "#b5c400",
];

// ── Calculation Logic ──────────────────────────────────────────────────────
function calcTLC(inp: CostInputs) {
  const qty = parseFloat(inp.quantity) || 1;
  const fx = parseFloat(inp.exchangeRate) || 1;
  const toBase = (v: string) => (parseFloat(v) || 0) * fx;

  const productTotal = toBase(inp.unitPrice) * qty;
  const freight = toBase(inp.freightCost);
  const insurance = toBase(inp.insurance);
  const cif = productTotal + freight + insurance;

  const dutyRate = (parseFloat(inp.customsDutyRate) || 0) / 100;
  const vatRate = (parseFloat(inp.vatRate) || 0) / 100;
  const duty = cif * dutyRate;
  const vat = (cif + duty) * vatRate;
  const brokerage = toBase(inp.brokerageFee);
  const portHandling = toBase(inp.portHandling);
  const inspection = toBase(inp.inspectionFee);
  const warehouse = toBase(inp.warehouseCost);
  const lastMile = toBase(inp.lastMileCost);
  const paymentCost = toBase(inp.paymentTermsCost);
  const defectRate = (parseFloat(inp.defectAllowanceRate) || 0) / 100;
  const defectAllowance = productTotal * defectRate;
  const other = toBase(inp.otherCosts);

  const total = productTotal + freight + insurance + duty + vat +
    brokerage + portHandling + inspection + warehouse +
    lastMile + paymentCost + defectAllowance + other;

  const perUnit = qty > 0 ? total / qty : 0;
  const unitPriceBase = toBase(inp.unitPrice);
  const markup = unitPriceBase > 0 ? ((perUnit - unitPriceBase) / unitPriceBase) * 100 : 0;

  return {
    productTotal, freight, insurance, cif, duty, vat,
    brokerage, portHandling, inspection, warehouse,
    lastMile, paymentCost, defectAllowance, other,
    total, perUnit, markup, qty, unitPriceBase,
  };
}

function buildChartData(r: ReturnType<typeof calcTLC>) {
  return [
    { name: "Product Cost", value: r.productTotal },
    { name: "Freight", value: r.freight },
    { name: "Insurance", value: r.insurance },
    { name: "Customs Duty", value: r.duty },
    { name: "VAT / GST", value: r.vat },
    { name: "Brokerage", value: r.brokerage },
    { name: "Port Handling", value: r.portHandling },
    { name: "Inspection", value: r.inspection },
    { name: "Warehousing", value: r.warehouse },
    { name: "Last-Mile", value: r.lastMile },
    { name: "Payment Terms", value: r.paymentCost },
    { name: "Defect Allowance", value: r.defectAllowance },
    { name: "Other", value: r.other },
  ].filter(d => d.value > 0);
}

// ── Sub-components ─────────────────────────────────────────────────────────
function CostSection({ title, icon, children, defaultOpen = true }: {
  title: string; icon: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-5 py-3.5 bg-secondary/60 hover:bg-secondary transition-colors"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-2.5 font-semibold text-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>
          <span className="text-primary">{icon}</span>
          {title}
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
      </button>
      {open && <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">{children}</div>}
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1.5">
        <Label className="text-sm font-medium">{label}</Label>
        {hint && (
          <div className="group relative">
            <Info className="w-3.5 h-3.5 text-muted-foreground cursor-help" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 bg-popover text-popover-foreground text-xs rounded-lg px-3 py-2 shadow-lg border border-border opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
              {hint}
            </div>
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

function NumInput({ value, onChange, placeholder = "0.00", prefix }: {
  value: string; onChange: (v: string) => void; placeholder?: string; prefix?: string;
}) {
  return (
    <div className="relative">
      {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">{prefix}</span>}
      <Input
        type="number"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={prefix ? "pl-7" : ""}
        min="0"
        step="any"
      />
    </div>
  );
}

function ResultRow({ label, value, highlight, pct }: { label: string; value: string; highlight?: boolean; pct?: string }) {
  return (
    <div className={`flex items-center justify-between py-2.5 px-4 rounded-lg ${highlight ? "result-highlight font-bold" : "hover:bg-secondary/50"} transition-colors`}>
      <span className={`text-sm ${highlight ? "text-foreground font-semibold" : "text-muted-foreground"}`}>{label}</span>
      <div className="flex items-center gap-2">
        {pct && <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">{pct}</span>}
        <span className={`text-sm font-semibold ${highlight ? "text-primary text-base" : "text-foreground"}`}>{value}</span>
      </div>
    </div>
  );
}

// ── Inline FX Converter Widget ────────────────────────────────────────────────
function InlineFxWidget({ currency, exchangeRate, onExchangeRateChange }: {
  currency: string;
  exchangeRate: string;
  onExchangeRateChange: (v: string) => void;
}) {
  const [showWidget, setShowWidget] = useState(false);
  const [amount, setAmount] = useState("1");
  const [fromCurrency, setFromCurrency] = useState(currency);
  const [toCurrency, setToCurrency] = useState("MYR");
  const [hasFetched, setHasFetched] = useState(false);

  const { data, isLoading, error } = trpc.fx.getRates.useQuery(
    { base: fromCurrency },
    { enabled: hasFetched && showWidget, staleTime: 60000, refetchOnWindowFocus: false, retry: 1 }
  );

  // Sync fromCurrency with supplier currency when it changes
  useEffect(() => {
    if (currency !== fromCurrency) {
      setFromCurrency(currency);
    }
  }, [currency, fromCurrency]);

  useEffect(() => {
    if (showWidget && !hasFetched) setHasFetched(true);
  }, [showWidget, hasFetched]);

  const rate = useMemo(() => data?.rates?.[toCurrency] ?? null, [data, toCurrency]);
  const numAmount = parseFloat(amount) || 1;
  const converted = rate ? numAmount * rate : 0;

  const handleApplyRate = () => {
    if (rate) {
      onExchangeRateChange(rate.toFixed(6));
      setShowWidget(false);
      toast.success(`Exchange rate updated: 1 ${fromCurrency} = ${rate.toFixed(4)} ${toCurrency}`);
    }
  };

  return (
    <div className="space-y-2">
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-full gap-2 text-xs"
        onClick={() => setShowWidget(!showWidget)}
      >
        <ArrowRightLeft className="w-3.5 h-3.5" />
        {showWidget ? "Hide FX Converter" : "Quick FX Converter"}
      </Button>

      {showWidget && (
        <div className="p-3 bg-secondary/40 rounded-lg border border-border space-y-3">
          <div className="text-xs text-muted-foreground font-medium">Convert supplier currency to base currency</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label className="text-xs">From Currency</Label>
              <Select value={fromCurrency} onValueChange={setFromCurrency}>
                <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                <SelectContent>{CURRENCIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label className="text-xs">To Currency</Label>
              <Select value={toCurrency} onValueChange={setToCurrency}>
                <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                <SelectContent>{CURRENCIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Amount ({fromCurrency})</Label>
            <Input
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="1.00"
              className="h-8 text-xs"
              min="0"
              step="any"
            />
          </div>
          {isLoading && (
            <div className="flex items-center justify-center gap-2 py-2 text-xs text-muted-foreground">
              <Loader2 className="w-3 h-3 animate-spin" /> Fetching rates...
            </div>
          )}
          {error && !isLoading && (
            <div className="p-2 bg-destructive/10 rounded border border-destructive/30">
              <p className="text-xs text-destructive font-medium">Unable to fetch exchange rates</p>
              <p className="text-xs text-muted-foreground mt-1">Please try again or enter the rate manually</p>
            </div>
          )}
          {rate && !isLoading && !error && (
            <div className="p-2 bg-primary/10 rounded border border-primary/20">
              <p className="text-xs font-semibold text-primary">
                {numAmount.toFixed(2)} {fromCurrency} = {converted.toFixed(4)} {toCurrency}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Rate: 1 {fromCurrency} = {rate.toFixed(6)} {toCurrency}</p>
            </div>
          )}
          <Button
            type="button"
            size="sm"
            onClick={handleApplyRate}
            disabled={!rate || isLoading}
            className="w-full h-8 text-xs"
          >
            Apply Rate to Exchange Rate Field
          </Button>
        </div>
      )}
    </div>
  );
}

// ── Input Form ─────────────────────────────────────────────────────────────
function InputForm({ inputs, onChange }: { inputs: CostInputs; onChange: (k: keyof CostInputs, v: string) => void }) {
  const set = (k: keyof CostInputs) => (v: string) => onChange(k, v);
  return (
    <div className="space-y-4">
      <CostSection title="Product & Quantity" icon={<Package className="w-4 h-4" />}>
        <Field label="Unit Price" hint="Price per unit from the supplier invoice">
          <NumInput value={inputs.unitPrice} onChange={set("unitPrice")} placeholder="0.00" />
        </Field>
        <Field label="Quantity (units)" hint="Total number of units being purchased">
          <NumInput value={inputs.quantity} onChange={set("quantity")} placeholder="1000" />
        </Field>
        <Field label="Supplier Currency">
          <Select value={inputs.currency} onValueChange={set("currency")}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>{CURRENCIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
          </Select>
        </Field>
        <Field label="Exchange Rate to Base" hint="1 supplier currency = X base currency. Set to 1 if same currency.">
          <NumInput value={inputs.exchangeRate} onChange={set("exchangeRate")} placeholder="1.00" />
        </Field>
        <div className="sm:col-span-2">
          <InlineFxWidget
            currency={inputs.currency}
            exchangeRate={inputs.exchangeRate}
            onExchangeRateChange={set("exchangeRate")}
          />
        </div>
      </CostSection>

      <CostSection title="Freight & Logistics" icon={<Truck className="w-4 h-4" />}>
        <Field label="Freight Mode">
          <Select value={inputs.freightType} onValueChange={set("freightType")}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>{FREIGHT_TYPES.map(f => <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>)}</SelectContent>
          </Select>
        </Field>
        <Field label="Total Freight Cost" hint="Total shipping cost for the entire shipment">
          <NumInput value={inputs.freightCost} onChange={set("freightCost")} placeholder="0.00" />
        </Field>
        <Field label="Cargo Insurance" hint="Insurance premium for the shipment">
          <NumInput value={inputs.insurance} onChange={set("insurance")} placeholder="0.00" />
        </Field>
      </CostSection>

      <CostSection title="Import, Duties & Compliance" icon={<FileText className="w-4 h-4" />}>
        <Field label="Customs Duty Rate (%)" hint="Import tariff rate applied to CIF value (Cost + Insurance + Freight)">
          <NumInput value={inputs.customsDutyRate} onChange={set("customsDutyRate")} placeholder="0.00" />
        </Field>
        <Field label="VAT / GST Rate (%)" hint="Value-added tax or goods & services tax on importation">
          <NumInput value={inputs.vatRate} onChange={set("vatRate")} placeholder="0.00" />
        </Field>
        <Field label="Customs Brokerage Fee" hint="Fee paid to customs broker for import clearance">
          <NumInput value={inputs.brokerageFee} onChange={set("brokerageFee")} placeholder="0.00" />
        </Field>
        <Field label="Port & Terminal Handling" hint="Loading, unloading, and terminal handling charges">
          <NumInput value={inputs.portHandling} onChange={set("portHandling")} placeholder="0.00" />
        </Field>
        <Field label="Inspection & Compliance Fee" hint="Product testing, certifications, regulatory compliance costs">
          <NumInput value={inputs.inspectionFee} onChange={set("inspectionFee")} placeholder="0.00" />
        </Field>
      </CostSection>

      <CostSection title="Warehousing & Last-Mile Delivery" icon={<Warehouse className="w-4 h-4" />} defaultOpen={false}>
        <Field label="Warehousing & Storage Cost" hint="Cost of storing goods before distribution">
          <NumInput value={inputs.warehouseCost} onChange={set("warehouseCost")} placeholder="0.00" />
        </Field>
        <Field label="Last-Mile Delivery Cost" hint="Transport from warehouse or port to final destination">
          <NumInput value={inputs.lastMileCost} onChange={set("lastMileCost")} placeholder="0.00" />
        </Field>
      </CostSection>

      <CostSection title="Risk, Finance & Other" icon={<AlertTriangle className="w-4 h-4" />} defaultOpen={false}>
        <Field label="Payment Terms Cost" hint="Cost of capital for advance payments, letters of credit, or financing">
          <NumInput value={inputs.paymentTermsCost} onChange={set("paymentTermsCost")} placeholder="0.00" />
        </Field>
        <Field label="Defect Allowance Rate (%)" hint="Estimated percentage of product value lost to defects and returns">
          <NumInput value={inputs.defectAllowanceRate} onChange={set("defectAllowanceRate")} placeholder="0.00" />
        </Field>
        <Field label="Other Costs" hint="Any additional costs not covered above">
          <NumInput value={inputs.otherCosts} onChange={set("otherCosts")} placeholder="0.00" />
        </Field>
      </CostSection>
    </div>
  );
}

// ── Results Panel ──────────────────────────────────────────────────────────
function ResultsPanel({ result, currency }: { result: ReturnType<typeof calcTLC>; currency: string }) {
  const fmt = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pct = (v: number) => result.total > 0 ? `${((v / result.total) * 100).toFixed(1)}%` : "—";
  const chartData = buildChartData(result);

  return (
    <div className="space-y-5">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl p-4 text-white" style={{ background: "var(--terbit-gradient)" }}>
          <p className="text-xs font-medium opacity-80 mb-1">Total Landed Cost</p>
          <p className="text-2xl font-bold" style={{ fontFamily: "Poppins, sans-serif" }}>{currency} {fmt(result.total)}</p>
          <p className="text-xs opacity-70 mt-1">for {result.qty.toLocaleString()} units</p>
        </div>
        <div className="rounded-xl p-4 border border-border bg-card">
          <p className="text-xs font-medium text-muted-foreground mb-1">Cost Per Unit</p>
          <p className="text-2xl font-bold text-primary" style={{ fontFamily: "Poppins, sans-serif" }}>{currency} {fmt(result.perUnit)}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {result.markup > 0 ? `+${result.markup.toFixed(1)}% above unit price` : "vs. unit price"}
          </p>
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="px-5 py-3 border-b border-border bg-secondary/40">
          <span className="font-semibold text-sm" style={{ fontFamily: "Poppins, sans-serif" }}>Cost Breakdown</span>
        </div>
        <div className="p-3 space-y-0.5">
          <ResultRow label="Product Cost" value={`${currency} ${fmt(result.productTotal)}`} pct={pct(result.productTotal)} />
          {result.freight > 0 && <ResultRow label="Freight" value={`${currency} ${fmt(result.freight)}`} pct={pct(result.freight)} />}
          {result.insurance > 0 && <ResultRow label="Insurance" value={`${currency} ${fmt(result.insurance)}`} pct={pct(result.insurance)} />}
          {(result.freight > 0 || result.insurance > 0) && (
            <ResultRow label="CIF Value" value={`${currency} ${fmt(result.cif)}`} />
          )}
          {result.duty > 0 && <ResultRow label="Customs Duty" value={`${currency} ${fmt(result.duty)}`} pct={pct(result.duty)} />}
          {result.vat > 0 && <ResultRow label="VAT / GST" value={`${currency} ${fmt(result.vat)}`} pct={pct(result.vat)} />}
          {result.brokerage > 0 && <ResultRow label="Brokerage Fee" value={`${currency} ${fmt(result.brokerage)}`} pct={pct(result.brokerage)} />}
          {result.portHandling > 0 && <ResultRow label="Port Handling" value={`${currency} ${fmt(result.portHandling)}`} pct={pct(result.portHandling)} />}
          {result.inspection > 0 && <ResultRow label="Inspection" value={`${currency} ${fmt(result.inspection)}`} pct={pct(result.inspection)} />}
          {result.warehouse > 0 && <ResultRow label="Warehousing" value={`${currency} ${fmt(result.warehouse)}`} pct={pct(result.warehouse)} />}
          {result.lastMile > 0 && <ResultRow label="Last-Mile Delivery" value={`${currency} ${fmt(result.lastMile)}`} pct={pct(result.lastMile)} />}
          {result.paymentCost > 0 && <ResultRow label="Payment Terms Cost" value={`${currency} ${fmt(result.paymentCost)}`} pct={pct(result.paymentCost)} />}
          {result.defectAllowance > 0 && <ResultRow label="Defect Allowance" value={`${currency} ${fmt(result.defectAllowance)}`} pct={pct(result.defectAllowance)} />}
          {result.other > 0 && <ResultRow label="Other Costs" value={`${currency} ${fmt(result.other)}`} pct={pct(result.other)} />}
          <div className="border-t border-border mt-2 pt-2">
            <ResultRow label="Total Landed Cost" value={`${currency} ${fmt(result.total)}`} highlight />
            <ResultRow label="Cost Per Unit" value={`${currency} ${fmt(result.perUnit)}`} highlight />
          </div>
        </div>
      </div>

      {/* Pie Chart */}
      {chartData.length > 1 && (
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="font-semibold text-sm mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>Cost Distribution</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={chartData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={2} dataKey="value">
                {chartData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(v: number) => [`${currency} ${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, ""]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-x-3 gap-y-1.5 mt-2">
            {chartData.map((d, i) => (
              <div key={i} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }} />
                {d.name}
              </div>
            ))}
           </div>
        </div>
      )}

      {/* ── Consult a Professional CTA ── */}
      <div className="rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30 p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center flex-shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <div className="flex-1">
          <p className="font-semibold text-blue-900 dark:text-blue-200 text-sm" style={{ fontFamily: "Poppins, sans-serif" }}>Need a precise landed cost assessment?</p>
          <p className="text-xs text-blue-700 dark:text-blue-400 mt-0.5 leading-relaxed">
            These are estimates only. For binding quotations, HS tariff classification, and trade compliance advice, consult a licensed customs broker or freight forwarder.
          </p>
        </div>
        <div className="flex gap-2 flex-shrink-0 flex-wrap">
          <a
            href="https://www.fiata.org/membership/members/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors"
          >
            Find a Broker
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        </div>
      </div>
      {/* ── Share Results ── */}
      <ShareButtons
        title="Check out my Total Landed Cost calculation on Terbit — a free procurement tool!"
        url="https://terbit-calculator.com/procurement/tlc"
        className="pt-2"
      />
    </div>
  );
}
// ── Comparison View ────────────────────────────────────────────────────────
function ComparisonView() {
  const [suppliers, setSuppliers] = useState<SupplierData[]>([
    { name: "Supplier A", inputs: { ...DEFAULT_INPUTS } },
    { name: "Supplier B", inputs: { ...DEFAULT_INPUTS } },
  ]);
  const [activeTab, setActiveTab] = useState("0");

  const results = useMemo(() => suppliers.map(s => calcTLC(s.inputs)), [suppliers]);

  const addSupplier = () => {
    if (suppliers.length >= 3) return;
    setSuppliers(prev => [...prev, { name: `Supplier ${String.fromCharCode(65 + prev.length)}`, inputs: { ...DEFAULT_INPUTS } }]);
  };
  const removeSupplier = (i: number) => {
    if (suppliers.length <= 2) return;
    setSuppliers(prev => prev.filter((_, idx) => idx !== i));
    setActiveTab("0");
  };
  const updateInput = (si: number, k: keyof CostInputs, v: string) => {
    setSuppliers(prev => prev.map((s, i) => i === si ? { ...s, inputs: { ...s.inputs, [k]: v } } : s));
  };
  const updateName = (si: number, name: string) => {
    setSuppliers(prev => prev.map((s, i) => i === si ? { ...s, name } : s));
  };

  const fmt = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const bestIdx = results.reduce((best, r, i) => r.total > 0 && (results[best].total === 0 || r.total < results[best].total) ? i : best, 0);
  const hasResults = results.some(r => r.total > 0);

  const barData = hasResults ? [{
    name: "Total Landed Cost",
    ...Object.fromEntries(suppliers.map((s, i) => [s.name, results[i].total])),
  }, {
    name: "Cost Per Unit",
    ...Object.fromEntries(suppliers.map((s, i) => [s.name, results[i].perUnit])),
  }] : [];

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center gap-3 flex-wrap">
          <TabsList>
            {suppliers.map((s, i) => (
              <TabsTrigger key={i} value={String(i)} className="gap-1.5">
                {s.name}
                {i === bestIdx && hasResults && results[i].total > 0 && (
                  <span className="terbit-badge-yellow text-xs px-1.5 py-0.5 rounded-full ml-1">Best</span>
                )}
              </TabsTrigger>
            ))}
          </TabsList>
          {suppliers.length < 3 && (
            <Button variant="outline" size="sm" className="gap-1.5" onClick={addSupplier}>
              <Plus className="w-3.5 h-3.5" /> Add Supplier
            </Button>
          )}
        </div>

        {suppliers.map((supplier, si) => (
          <TabsContent key={si} value={String(si)} className="mt-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Input
                  value={supplier.name}
                  onChange={e => updateName(si, e.target.value)}
                  className="w-40 font-semibold"
                />
                {si === bestIdx && hasResults && results[si].total > 0 && (
                  <span className="terbit-badge-yellow text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
                    <TrendingDown className="w-3 h-3" /> Lowest TLC
                  </span>
                )}
              </div>
              {suppliers.length > 2 && (
                <Button variant="ghost" size="sm" className="text-destructive" onClick={() => removeSupplier(si)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              <InputForm inputs={supplier.inputs} onChange={(k, v) => updateInput(si, k, v)} />
              {results[si].total > 0 && (
                <ResultsPanel result={results[si]} currency={supplier.inputs.currency} />
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Side-by-side comparison table */}
      {hasResults && (
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="px-5 py-3.5 border-b border-border bg-secondary/40">
            <span className="font-semibold" style={{ fontFamily: "Poppins, sans-serif" }}>Supplier Comparison</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-5 py-3 text-muted-foreground font-medium">Cost Component</th>
                  {suppliers.map((s, i) => (
                    <th key={i} className={`text-right px-5 py-3 font-semibold ${i === bestIdx && results[i].total > 0 ? "text-primary" : "text-foreground"}`}>
                      {s.name}
                      {i === bestIdx && results[i].total > 0 && <span className="ml-1 text-xs">★</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "Product Cost", key: "productTotal" as const },
                  { label: "Freight", key: "freight" as const },
                  { label: "Insurance", key: "insurance" as const },
                  { label: "Customs Duty", key: "duty" as const },
                  { label: "VAT / GST", key: "vat" as const },
                  { label: "Brokerage + Port", key: null },
                  { label: "Warehousing + Last-Mile", key: null },
                  { label: "Risk & Other", key: null },
                ].map((row, ri) => {
                  const vals = results.map(r => {
                    if (row.key) return r[row.key];
                    if (row.label === "Brokerage + Port") return r.brokerage + r.portHandling + r.inspection;
                    if (row.label === "Warehousing + Last-Mile") return r.warehouse + r.lastMile;
                    return r.paymentCost + r.defectAllowance + r.other;
                  });
                  const allZero = vals.every(v => v === 0);
                  if (allZero) return null;
                  return (
                    <tr key={ri} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                      <td className="px-5 py-2.5 text-muted-foreground">{row.label}</td>
                      {vals.map((v, i) => (
                        <td key={i} className="text-right px-5 py-2.5 font-mono text-foreground">
                          {suppliers[i].inputs.currency} {fmt(v)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
                <tr className="border-t-2 border-primary/30 bg-secondary/30">
                  <td className="px-5 py-3 font-bold text-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>Total Landed Cost</td>
                  {results.map((r, i) => (
                    <td key={i} className={`text-right px-5 py-3 font-bold font-mono ${i === bestIdx && r.total > 0 ? "text-primary" : "text-foreground"}`}>
                      {r.total > 0 ? `${suppliers[i].inputs.currency} ${fmt(r.total)}` : "—"}
                    </td>
                  ))}
                </tr>
                <tr className="bg-secondary/20">
                  <td className="px-5 py-2.5 font-semibold text-foreground">Cost Per Unit</td>
                  {results.map((r, i) => (
                    <td key={i} className={`text-right px-5 py-2.5 font-semibold font-mono ${i === bestIdx && r.total > 0 ? "text-primary" : "text-foreground"}`}>
                      {r.perUnit > 0 ? `${suppliers[i].inputs.currency} ${fmt(r.perUnit)}` : "—"}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Bar Chart Comparison */}
          {barData.length > 0 && (
            <div className="p-5 border-t border-border">
              <p className="font-semibold text-sm mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>Visual Comparison</p>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={barData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v: number) => v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} />
                  <Legend />
                  {suppliers.map((s, i) => (
                    <Bar key={i} dataKey={s.name} fill={CHART_COLORS[i * 2]} radius={[4, 4, 0, 0]} />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── Disclaimer Text ───────────────────────────────────────────────────────
const TLC_DISCLAIMER_POINTS = [
  {
    heading: "Estimates and Approximations Only",
    body: "All Total Landed Cost (TLC) calculations, duty estimates, tax figures, freight cost projections, and per-unit cost breakdowns provided by this calculator are ESTIMATES ONLY. They are based on the information you enter and standard formula approximations. They do not represent a binding quotation, official customs assessment, or guarantee of any kind.",
  },
  {
    heading: "No Guarantee of Accuracy",
    body: "Actual landed costs may differ materially from the estimates shown. Results depend on factors including but not limited to: actual carrier tariffs, real-time freight market rates, country-specific customs duty rates and HS tariff classifications, applicable trade agreements and preferential duty rates, import licensing requirements, anti-dumping or countervailing duties, port congestion surcharges, currency fluctuations, insurance premiums, broker fees, and regulatory changes.",
  },
  {
    heading: "Not Professional or Legal Advice",
    body: "The information provided by this calculator does not constitute legal advice, tax advice, customs advice, trade compliance advice, or any other form of professional advisory service. You should consult a licensed customs broker, freight forwarder, trade compliance specialist, or qualified professional before making any procurement, sourcing, or importation decisions.",
  },
  {
    heading: "Regulatory Compliance",
    body: "Import duties, taxes, and regulatory requirements vary by country, product type, and trade relationship and are subject to change without notice. Terbit does not guarantee that the duty rates, tax rates, or regulatory information used in this calculator are current, complete, or applicable to your specific circumstances.",
  },
  {
    heading: "Currency and Exchange Rates",
    body: "Any currency conversion used in this calculator is based on rates you enter manually. Actual exchange rates at the time of payment may differ. Terbit is not responsible for losses arising from currency fluctuations.",
  },
  {
    heading: "Limitation of Liability",
    body: "Terbit, its directors, employees, agents, and affiliates shall not be liable for any loss, damage, cost, or expense (including but not limited to financial loss, customs penalties, regulatory fines, or business losses) arising directly or indirectly from your reliance on the estimates provided by this calculator. Your use of this calculator is entirely at your own risk.",
  },
  {
    heading: "No Contractual Relationship",
    body: "Use of this calculator does not create any contractual, advisory, or fiduciary relationship between you and Terbit.",
  },
  {
    heading: "Third-Party Costs",
    body: "Costs quoted by freight forwarders, customs brokers, carriers, and other third parties may differ from the estimates shown. Always obtain formal quotations from licensed service providers before committing to a procurement decision.",
  },
];

// ── URL Param Hydration ───────────────────────────────────────────────────
function hydrateFromUrl(): CostInputs {
  const params = new URLSearchParams(window.location.search);
  const result: CostInputs = { ...DEFAULT_INPUTS };
  (Object.keys(DEFAULT_INPUTS) as (keyof CostInputs)[]).forEach(k => {
    const v = params.get(k);
    if (v !== null) (result as unknown as Record<string, string>)[k] = v;
  });
  return result;
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function TotalLandedCostCalculator() {
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);
  const [inputs, setInputs] = useState<CostInputs>(() => hydrateFromUrl());
  const [calculated, setCalculated] = useState(() => {
    // Auto-calculate if URL params were provided (shared link)
    const params = new URLSearchParams(window.location.search);
    return params.has("unitPrice") && params.has("quantity");
  });
  const { addEntry } = useHistory();

  const result = useMemo(() => calcTLC(inputs), [inputs]);

  const updateInput = (k: keyof CostInputs, v: string) => {
    setInputs(prev => ({ ...prev, [k]: v }));
    setCalculated(false);
  };

  // Build PDF sections from current result (only when calculated)
  const pdfSections = useMemo(() => {
    if (!calculated || result.total <= 0) return [];
    const fmt = (v: number) => `${inputs.currency} ${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    return [
      {
        title: "Order Details",
        rows: [
          { label: "Unit Price", value: fmt(parseFloat(inputs.unitPrice) || 0) },
          { label: "Quantity", value: `${inputs.quantity} units` },
          { label: "Currency", value: inputs.currency },
          { label: "Freight Type", value: inputs.freightType.toUpperCase() },
        ],
      },
      {
        title: "Cost Breakdown",
        rows: [
          { label: "Product Cost", value: fmt(result.productTotal) },
          { label: "Freight", value: fmt(result.freight) },
          { label: "Insurance", value: fmt(result.insurance) },
          { label: "Customs Duty", value: fmt(result.duty) },
          { label: "VAT / GST", value: fmt(result.vat) },
          { label: "Customs Brokerage", value: fmt(result.brokerage) },
          { label: "Port Handling", value: fmt(result.portHandling) },
          { label: "Inspection / Compliance", value: fmt(result.inspection) },
          { label: "Warehousing", value: fmt(result.warehouse) },
          { label: "Last-Mile Delivery", value: fmt(result.lastMile) },
          { label: "Payment Terms Cost", value: fmt(result.paymentCost) },
          { label: "Defect Allowance", value: fmt(result.defectAllowance) },
          { label: "Other Costs", value: fmt(result.other) },
        ],
      },
      {
        title: "Total Landed Cost Summary",
        rows: [
          { label: "Total Landed Cost", value: fmt(result.total) },
          { label: "Cost Per Unit", value: fmt(result.perUnit) },
          { label: "Markup Over Unit Price", value: `${result.markup.toFixed(1)}%` },
        ],
      },
    ];
  }, [calculated, result, inputs]);

  // ── Post-payment: auto-download clean PDF when Stripe redirects back ──────
  const exportPdf = trpc.credits.exportPdf.useMutation({
    onSuccess: (data) => {
      if (data.pdf) {
        const byteChars = atob(data.pdf);
        const byteNums = new Array(byteChars.length);
        for (let i = 0; i < byteChars.length; i++) byteNums[i] = byteChars.charCodeAt(i);
        const blob = new Blob([new Uint8Array(byteNums)], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "terbit-total-landed-cost.pdf";
        a.click();
        URL.revokeObjectURL(url);
        toast.success("Clean PDF downloaded — watermark removed!");
        // Clean up URL params so refresh doesn't re-trigger
        const clean = new URL(window.location.href);
        clean.searchParams.delete("clean_export");
        clean.searchParams.delete("paid");
        window.history.replaceState({}, "", clean.toString());
      }
    },
    onError: () => toast.error("Could not generate clean PDF. Please contact support."),
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("clean_export");
    const paid = params.get("paid");
    if (token && paid === "1" && calculated && pdfSections.length > 0) {
      exportPdf.mutate({
        calculatorName: "Total Landed Cost Calculator",
        calculatorType: "total-landed-cost",
        sections: pdfSections,
        removeWatermark: true,
        cleanExportToken: token,
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calculated, pdfSections.length]);

  const calculate = () => {
    if (!inputs.unitPrice || !inputs.quantity) {
      toast.error("Please enter at least a unit price and quantity.");
      return;
    }
    setCalculated(true);
    addEntry({
      calculatorType: "tlc",
      calculatorName: "Total Landed Cost Calculator",
      inputs: {
        unitPrice: inputs.unitPrice,
        quantity: inputs.quantity,
        currency: inputs.currency,
        freightType: inputs.freightType,
        customsDutyRate: inputs.customsDutyRate || "0",
      },
      result: {
        totalLandedCost: result.total.toFixed(2),
        costPerUnit: result.perUnit.toFixed(2),
        markupPct: result.markup.toFixed(1) + "%",
      },
    });
  };

  const copyResult = () => {
    const fmt = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const text = [
      "=== TERBIT — Total Landed Cost Summary ===",
      `Quantity: ${inputs.quantity} units`,
      `Currency: ${inputs.currency}`,
      `Product Cost: ${fmt(result.productTotal)}`,
      `Freight: ${fmt(result.freight)}`,
      `Insurance: ${fmt(result.insurance)}`,
      `Customs Duty: ${fmt(result.duty)}`,
      `VAT/GST: ${fmt(result.vat)}`,
      `Brokerage + Port: ${fmt(result.brokerage + result.portHandling)}`,
      `Warehousing + Last-Mile: ${fmt(result.warehouse + result.lastMile)}`,
      `Risk & Other: ${fmt(result.paymentCost + result.defectAllowance + result.other)}`,
      "──────────────────────────────────────────",
      `TOTAL LANDED COST: ${inputs.currency} ${fmt(result.total)}`,
      `COST PER UNIT: ${inputs.currency} ${fmt(result.perUnit)}`,
      `Markup over unit price: ${result.markup.toFixed(1)}%`,
    ].join("\n");
    navigator.clipboard.writeText(text);
    toast.success("Result copied to clipboard!");
  };

  const shareUrl = () => {
    const params = new URLSearchParams();
    Object.entries(inputs).forEach(([k, v]) => { if (v) params.set(k, v); });
    const url = `${window.location.origin}/procurement/tlc?${params.toString()}`;
    navigator.clipboard.writeText(url);
    toast.success("Shareable link copied!");
  };

  return (
    <Layout>
      <div className="container py-8 md:py-12">

        {/* ── Disclaimer Gate ─────────────────────────────────────────────── */}
        {!disclaimerAccepted && (
          <div className="max-w-3xl mx-auto mb-10">
            <Card className="border-amber-300 dark:border-amber-700 shadow-lg">
              <CardContent className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>
                      Important Disclaimer
                    </h2>
                    <p className="text-sm text-muted-foreground">Please read carefully before using the Total Landed Cost Calculator</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6 max-h-80 overflow-y-auto pr-2 text-sm text-foreground/80 border border-border rounded-lg p-4 bg-secondary/30">
                  {TLC_DISCLAIMER_POINTS.map((point, idx) => (
                    <div key={idx}>
                      <p className="font-semibold text-foreground mb-1">{idx + 1}. {point.heading}</p>
                      <p className="leading-relaxed">{point.body}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 mb-5">
                  <Checkbox
                    id="tlc-disclaimer"
                    checked={disclaimerAccepted}
                    onCheckedChange={(checked) => setDisclaimerAccepted(checked === true)}
                    className="mt-0.5 border-amber-500 data-[state=checked]:bg-amber-600 data-[state=checked]:border-amber-600"
                  />
                  <label htmlFor="tlc-disclaimer" className="text-sm font-medium text-foreground cursor-pointer leading-relaxed">
                    I have read and understood the disclaimer above. I acknowledge that all results are estimates only, and I accept full responsibility for any decisions made based on the figures provided by this calculator. I agree that Terbit shall not be held liable for any loss or damage arising from my use of this calculator.
                  </label>
                </div>

                <Button
                  className="w-full gap-2"
                  size="lg"
                  disabled={!disclaimerAccepted}
                  onClick={() => setDisclaimerAccepted(true)}
                  style={disclaimerAccepted ? { background: "var(--terbit-gradient)" } : {}}
                >
                  <CheckCircle className="w-4 h-4" />
                  {disclaimerAccepted ? "Disclaimer Accepted — Proceed to Calculator" : "Please Accept the Disclaimer to Continue"}
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ── Main Calculator (shown after disclaimer accepted) ────────────── */}
        {disclaimerAccepted && (
        <>

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground font-medium">Total Landed Cost Calculator</span>
          </div>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white flex-shrink-0" style={{ background: "var(--terbit-gradient)" }}>
                <Package className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>
                  Total Landed Cost Calculator
                </h1>
                <p className="text-muted-foreground mt-1">
                  Calculate the true cost of procured goods from origin to destination — including all duties, freight, taxes, and handling charges.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {pdfSections.length > 0 && (
                <PdfExportButton
                  calculatorName="Total Landed Cost Calculator"
                  calculatorType="tlc"
                  sections={pdfSections}
                />
              )}
              <Link href="/procurement/roadmap">
                <Button variant="outline" className="gap-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors">
                  <MapPin className="w-4 h-4" />
                  Procurement Roadmap
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="rounded-xl p-4 mb-6 flex items-start gap-3 border border-primary/20" style={{ background: "var(--terbit-gradient-soft)" }}>
          <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <p className="text-sm text-foreground/80">
            <strong className="text-foreground">Why TLC matters:</strong> A lower unit price does not always mean lower cost.
            A supplier offering $10/unit from overseas may cost $15.50 landed once freight, duties, and handling are included —
            making a local supplier at $13/unit the better value. Use this calculator to find the true cost.
          </p>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="single">
          <TabsList className="mb-6">
            <TabsTrigger value="single" className="gap-2">
              <DollarSign className="w-4 h-4" /> Single Supplier
            </TabsTrigger>
            <TabsTrigger value="compare" className="gap-2">
              <BarChart3 className="w-4 h-4" /> Compare Suppliers
            </TabsTrigger>
          </TabsList>

          {/* Single Supplier Tab */}
          <TabsContent value="single">
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <InputForm inputs={inputs} onChange={updateInput} />
                <div className="flex gap-3">
                  <Button className="flex-1 gap-2" size="lg" onClick={calculate} style={{ background: "var(--terbit-gradient)" }}>
                    <DollarSign className="w-4 h-4" /> Calculate TLC
                  </Button>
                  {calculated && (
                    <>
                      <Button variant="outline" size="lg" className="gap-2" onClick={copyResult}>
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="lg" className="gap-2" onClick={shareUrl}>
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </>
                  )}
                </div>
              </div>

              {calculated && result.total > 0 ? (
                <div className="slide-in">
                  <ResultsPanel result={result} currency={inputs.currency} />
                </div>
              ) : (
                <div className="hidden lg:flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-secondary/20 min-h-64 text-center p-8">
                  <Package className="w-12 h-12 text-muted-foreground mb-4 opacity-40" />
                  <p className="text-muted-foreground font-medium">Fill in the cost components and click <strong>Calculate TLC</strong> to see your full landed cost breakdown.</p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Compare Suppliers Tab */}
          <TabsContent value="compare">
            <ComparisonView />
          </TabsContent>
        </Tabs>

        {/* TLC Formula Reference */}
        <div className="mt-12 rounded-2xl overflow-hidden border border-border">
          <div className="px-6 py-4 text-white" style={{ background: "var(--terbit-gradient)" }}>
            <h2 className="text-lg font-bold" style={{ fontFamily: "Poppins, sans-serif" }}>TLC Formula Reference</h2>
            <p className="text-white/80 text-sm mt-1">Understanding how Total Landed Cost is calculated</p>
          </div>
          <div className="p-6 bg-card">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-foreground mb-3" style={{ fontFamily: "Poppins, sans-serif" }}>Core Formula</h3>
                <div className="rounded-lg bg-secondary/60 p-4 font-mono text-sm space-y-1.5 text-foreground">
                  <div><span className="text-primary font-bold">CIF</span> = Product Cost + Freight + Insurance</div>
                  <div><span className="text-primary font-bold">Duty</span> = CIF × Duty Rate %</div>
                  <div><span className="text-primary font-bold">VAT</span> = (CIF + Duty) × VAT Rate %</div>
                  <div className="border-t border-border pt-2 mt-2">
                    <span className="text-primary font-bold">TLC</span> = CIF + Duty + VAT + Brokerage + Port + Inspection + Warehouse + Last-Mile + Payment Cost + Defect Allowance + Other
                  </div>
                  <div className="border-t border-border pt-2 mt-2">
                    <span className="text-primary font-bold">Cost/Unit</span> = TLC ÷ Quantity
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-3" style={{ fontFamily: "Poppins, sans-serif" }}>Key Definitions</h3>
                <div className="space-y-2 text-sm">
                  {[
                    ["CIF", "Cost, Insurance & Freight — the standard customs valuation basis"],
                    ["Customs Duty", "Import tariff applied to CIF value by destination country"],
                    ["VAT/GST", "Consumption tax applied at importation, often recoverable"],
                    ["Brokerage", "Fee paid to customs broker for clearance services"],
                    ["Defect Allowance", "Reserve for expected product defects and return costs"],
                  ].map(([term, def]) => (
                    <div key={term} className="flex gap-2">
                      <span className="font-semibold text-primary flex-shrink-0 w-28">{term}</span>
                      <span className="text-muted-foreground">{def}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        </>
        )}

      </div>
    </Layout>
  );
}
