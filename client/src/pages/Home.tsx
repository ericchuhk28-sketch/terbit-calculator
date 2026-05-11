import Layout from "@/components/Layout";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import SEOHead, { buildWebSiteSchema, buildOrganizationSchema } from "@/components/SEOHead";
import { AdHorizontal } from "@/components/AdSlot";
import {
  Search, TrendingUp, Heart, Calculator, Clock, Zap, ArrowRight, Package,
  Home as HomeIcon, DollarSign, PiggyBank, Percent, BarChart2, Receipt,
  TrendingDown, Activity, Flame, Droplet, Scale, Weight, Divide, Hash,
  Sigma, Triangle, Shuffle, CalendarDays, CalendarRange, Timer, AlarmClock,
  Globe, Map, FlaskConical, Plane, Building
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const LOGO_URL = "/manus-storage/TerbitLogo16July2024_7237176b.png";

const CATEGORIES = [
  {
    id: "procurement",
    label: "Procurement",
    icon: Package,
    color: "from-emerald-600 to-green-700",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
    textColor: "text-emerald-700 dark:text-emerald-400",
    description: "Total Landed Cost & procurement tools",
    items: [
      { label: "Total Landed Cost", path: "/procurement/tlc", desc: "True cost from origin to destination", icon: Globe },
      { label: "Procurement Roadmap", path: "/procurement/roadmap", desc: "12-phase procurement guide", icon: Map },
    ],
  },
  {
    id: "travel",
    label: "Travel",
    icon: Plane,
    color: "from-sky-500 to-blue-600",
    bgColor: "bg-sky-50 dark:bg-sky-950/30",
    textColor: "text-sky-600 dark:text-sky-400",
    description: "Airline mileage, loyalty programmes & travel tools",
    items: [
      { label: "Airline Mileage Calculator", path: "/travel/airline-mileage", desc: "Miles earned, award redemption & tier progress for 50+ airlines", icon: Plane },
      { label: "Hotel Cost Calculator", path: "/travel/hotel-cost", desc: "Loyalty points, tier progress & cost estimates for 14 hotel chains", icon: Building },
    ],
  },
  {
    id: "financial",
    label: "Financial",
    icon: TrendingUp,
    color: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
    textColor: "text-blue-600 dark:text-blue-400",
    description: "Mortgage, loans, investments, and more",
    items: [
      { label: "Mortgage Calculator", path: "/financial/mortgage", desc: "Monthly payments & amortization", icon: HomeIcon },
      { label: "Loan Calculator", path: "/financial/loan", desc: "Personal & auto loan payments", icon: DollarSign },
      { label: "Compound Interest", path: "/financial/compound-interest", desc: "Growth over time with compounding", icon: PiggyBank },
      { label: "Investment Calculator", path: "/financial/investment", desc: "Future value & ROI projections", icon: BarChart2 },
      { label: "Salary Calculator", path: "/financial/salary", desc: "Gross to net, hourly & annual", icon: Receipt },
      { label: "Sales Tax Calculator", path: "/financial/sales-tax", desc: "Tax amount & total price", icon: Percent },
      { label: "Inflation Calculator", path: "/financial/inflation", desc: "Purchasing power over time", icon: TrendingDown },
      { label: "Foreign Exchange", path: "/financial/fx", desc: "Live currency conversion rates", icon: TrendingUp },
    ],
  },
  {
    id: "health",
    label: "Fitness & Health",
    icon: Heart,
    color: "from-rose-500 to-pink-600",
    bgColor: "bg-rose-50 dark:bg-rose-950/30",
    textColor: "text-rose-600 dark:text-rose-400",
    description: "BMI, calories, body composition",
    items: [
      { label: "BMI Calculator", path: "/health/bmi", desc: "Body Mass Index (metric & imperial)", icon: Activity },
      { label: "Calorie Calculator", path: "/health/calorie", desc: "Daily calorie needs (TDEE)", icon: Flame },
      { label: "Body Fat Calculator", path: "/health/body-fat", desc: "Body fat % via Navy method", icon: Droplet },
      { label: "BMR Calculator", path: "/health/bmr", desc: "Basal Metabolic Rate", icon: FlaskConical },
      { label: "Ideal Weight", path: "/health/ideal-weight", desc: "Healthy weight range", icon: Scale },
    ],
  },
  {
    id: "math",
    label: "Math",
    icon: Calculator,
    color: "from-teal-500 to-cyan-600",
    bgColor: "bg-teal-50 dark:bg-teal-950/30",
    textColor: "text-teal-600 dark:text-teal-400",
    description: "Scientific, fractions, statistics",
    items: [
      { label: "Scientific Calculator", path: "/scientific", desc: "Full scientific functions", icon: Calculator },
      { label: "Fraction Calculator", path: "/math/fraction", desc: "Add, subtract, multiply, divide", icon: Divide },
      { label: "Percentage Calculator", path: "/math/percentage", desc: "Percent of, change, difference", icon: Percent },
      { label: "Standard Deviation", path: "/math/std-dev", desc: "Population & sample std dev", icon: Sigma },
      { label: "Triangle Calculator", path: "/math/triangle", desc: "Sides, angles, area", icon: Triangle },
      { label: "Random Number", path: "/math/random", desc: "Generate random numbers", icon: Shuffle },
    ],
  },
  {
    id: "datetime",
    label: "Date & Time",
    icon: Clock,
    color: "from-violet-500 to-purple-600",
    bgColor: "bg-violet-50 dark:bg-violet-950/30",
    textColor: "text-violet-600 dark:text-violet-400",
    description: "Age, date differences, time math",
    items: [
      { label: "Age Calculator", path: "/datetime/age", desc: "Exact age from birthdate", icon: CalendarDays },
      { label: "Date Difference", path: "/datetime/date-difference", desc: "Days between two dates", icon: CalendarRange },
      { label: "Time Calculator", path: "/datetime/time", desc: "Add & subtract time", icon: Timer },
      { label: "Hours Calculator", path: "/datetime/hours", desc: "Work hours between times", icon: AlarmClock },
    ],
  },
];

const ALL_ITEMS = CATEGORIES.flatMap((c) =>
  c.items.map((i) => ({ ...i, category: c.label, bgColor: c.bgColor, textColor: c.textColor }))
);

export default function Home() {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState<typeof ALL_ITEMS>([]);

  useEffect(() => {
    if (!query.trim()) { setSearchResults([]); return; }
    const q = query.toLowerCase();
    setSearchResults(
      ALL_ITEMS.filter(
        (i) => i.label.toLowerCase().includes(q) || i.category.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q)
      )
    );
  }, [query]);

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [buildWebSiteSchema(), buildOrganizationSchema()],
  };

  return (
    <Layout>
      <SEOHead
        title="Free Online Calculators — Finance, Health, Math & Procurement"
        description="Terbit offers 25+ free online calculators including mortgage, BMI, compound interest, total landed cost, age calculator, and more. Fast, accurate, no sign-up required."
        keywords="free online calculator, mortgage calculator, BMI calculator, compound interest calculator, total landed cost calculator, age calculator, percentage calculator, loan calculator, salary calculator"
        canonicalPath="/"
        jsonLd={homeJsonLd}
      />
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ background: "var(--terbit-gradient)" }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-8 left-1/4 w-64 h-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 rounded-full bg-white blur-3xl" />
        </div>
        <div className="container relative py-14 md:py-22 text-center">
          <div className="flex justify-center mb-5">
            <img src={LOGO_URL} alt="Terbit" className="h-16 md:h-20 object-contain drop-shadow-lg" />
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3 tracking-tight" style={{ fontFamily: "Poppins, sans-serif" }}>
            Free Online Calculators
          </h1>
          <p className="text-white/80 text-base md:text-lg mb-8 max-w-xl mx-auto">
            Fast, accurate calculators for finance, health, math, procurement, and more — all in one place.
          </p>

          {/* Search */}
          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 25+ calculators..."
              className="pl-12 text-base bg-white dark:bg-card border-0 shadow-lg rounded-xl text-foreground"
              style={{ height: "52px" }}
            />
            {searchResults.length > 0 && (
              <div className="absolute top-full mt-2 w-full bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden text-left">
                {searchResults.slice(0, 8).map((r) => {
                  const Icon = r.icon;
                  return (
                    <Link key={r.path} href={r.path}>
                      <div
                        className="flex items-center gap-3 px-4 py-3 hover:bg-accent cursor-pointer transition-colors"
                        onClick={() => setQuery("")}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${r.bgColor} ${r.textColor}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm text-foreground">{r.label}</div>
                          <div className="text-xs text-muted-foreground truncate">{r.desc}</div>
                        </div>
                        <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full flex-shrink-0">{r.category}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Ad slot — between hero and calculator grid */}
      <div className="container pt-6">
        <AdHorizontal className="mx-auto max-w-3xl" />
      </div>

      {/* ── All Calculators — Icon Grid ───────────────────────────────────── */}
      <section className="container py-12">
        <div className="flex items-center gap-2 mb-8">
          <Zap className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>
            All Calculators
          </h2>
          <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full ml-1">
            {ALL_ITEMS.length} tools
          </span>
        </div>

        {CATEGORIES.map((cat) => {
          const CatIcon = cat.icon;
          return (
            <div key={cat.id} className="mb-10">
              {/* Category header */}
              <div className="flex items-center gap-2 mb-4">
                <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center`}>
                  <CatIcon className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-base font-bold text-foreground">{cat.label}</h3>
                <span className="text-xs text-muted-foreground">{cat.description}</span>
              </div>

              {/* Icon tile grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3">
                {cat.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link key={item.path} href={item.path}>
                      <div className="group flex flex-col items-center text-center p-3 rounded-xl border border-border bg-card hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer h-full">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-2.5 ${cat.bgColor} ${cat.textColor} group-hover:scale-110 transition-transform duration-200`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-semibold text-foreground leading-tight line-clamp-2">
                          {item.label}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* ── Why Terbit ───────────────────────────────────────────────────── */}
      <section className="border-t border-border">
        <div className="container py-12">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: "Fast & Accurate", desc: "Instant results with precise calculations you can trust for important decisions." },
              { icon: Heart, title: "Free to Use", desc: "All calculators are completely free. No sign-up required for basic calculations." },
              { icon: Package, title: "Procurement Ready", desc: "Includes a professional Total Landed Cost calculator built for procurement teams." },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="flex gap-4 p-5 rounded-xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "var(--terbit-gradient-soft)" }}>
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-sm mb-1">{f.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ───────────────────────────────────────────────────── */}
      <section className="container py-12 border-t border-border">
        <div className="rounded-2xl p-8 md:p-12 text-center" style={{ background: "var(--terbit-gradient-soft)" }}>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3" style={{ fontFamily: "Poppins, sans-serif" }}>
            All calculations, one place
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto text-sm">
            Terbit provides fast, accurate, and free calculators for everyday needs — from personal finance to procurement and beyond.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/history">
              <Button size="lg" className="gap-2">
                View Calculation History
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/procurement/tlc">
              <Button size="lg" variant="outline" className="gap-2 bg-background">
                <Package className="w-4 h-4" />
                Total Landed Cost
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
