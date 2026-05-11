import SEOHead from "@/components/SEOHead";
import { Link } from "wouter";
import {
  ArrowRight,
  Globe,
  TrendingDown,
  Plane,
  CheckCircle2,
  Award,
  Users,
  Lightbulb,
  ShieldCheck,
  Clock,
  BarChart3,
  Target,
} from "lucide-react";

const STATS = [
  { value: "30+", label: "Years Combined Experience" },
  { value: "26+", label: "Free Calculator Tools" },
  { value: "48+", label: "Airlines Covered" },
  { value: "12", label: "Languages Supported" },
];

const EXPERTISE = [
  "Global Supply Chain Management",
  "Strategic Procurement & Sourcing",
  "Total Landed Cost Optimisation",
  "Cost Reduction & Value Engineering",
  "SME Procurement Advisory",
  "Trade, Logistics & Customs",
  "Supplier Negotiation & Contracts",
  "Cross-border Trade Compliance",
];

const PILLARS = [
  {
    icon: Globe,
    title: "Technology Tools",
    subtitle: "Smart Calculators for Everyone",
    description:
      "We build intuitive, accurate digital tools that replace complex spreadsheets and manual calculations. From financial planning to health metrics, our 26+ free calculators deliver instant, reliable answers.",
    color: "from-blue-500/10 to-blue-600/5",
    border: "border-blue-500/20",
    iconColor: "text-blue-600",
    iconBg: "bg-blue-500/10",
  },
  {
    icon: TrendingDown,
    title: "Procurement Excellence",
    subtitle: "Total Landed Cost for SMEs",
    description:
      "Our Total Landed Cost Calculator is built on 30+ years of real-world procurement expertise. We help SMEs understand the true cost of sourcing — duties, freight, insurance, and all hidden charges — before they commit.",
    color: "from-primary/10 to-primary/5",
    border: "border-primary/20",
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
  },
  {
    icon: Plane,
    title: "Smarter Travel",
    subtitle: "Maximise Every Mile",
    description:
      "We help frequent travellers and business professionals get more from their loyalty programmes. Our Airline Mileage Calculator covers 48+ airlines across 8 regions, helping you plan smarter and travel further.",
    color: "from-purple-500/10 to-purple-600/5",
    border: "border-purple-500/20",
    iconColor: "text-purple-600",
    iconBg: "bg-purple-500/10",
  },
];

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Accuracy First",
    description: "Every calculator is built on verified formulas and real-world data. We never guess.",
  },
  {
    icon: Clock,
    title: "We Save You Time",
    description: "Our mission is simple — replace hours of manual work with seconds of clarity.",
  },
  {
    icon: Lightbulb,
    title: "Expertise Made Accessible",
    description: "Decades of consulting knowledge, distilled into tools anyone can use for free.",
  },
  {
    icon: BarChart3,
    title: "Built for SMEs",
    description: "We understand the challenges small and mid-size businesses face. Our tools are designed for them.",
  },
  {
    icon: Target,
    title: "Precision Over Guesswork",
    description: "We show estimates clearly labelled as estimates, with full transparency on assumptions.",
  },
  {
    icon: Users,
    title: "User-Centric Design",
    description: "Every tool is tested for simplicity. If it takes more than 30 seconds to understand, we redesign it.",
  },
];

export default function About() {
  return (
    <>
      <SEOHead
        title="About Terbit — We Save You Time | Global Supply Chain Experts"
        description="Terbit is a technology company built by supply chain management consultants with 30+ years of global expertise. We build free, professional-grade calculators for procurement, finance, health, and travel."
        canonicalPath="/about"
      />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-primary/80 text-white">
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="container relative py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-medium mb-8 backdrop-blur-sm">
              <Award className="w-4 h-4 text-yellow-400" />
              <span>30+ Years of Global Supply Chain Expertise</span>
            </div>

            <h1
              className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-none"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              We Save{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
                  You Time
                </span>
                <span className="absolute inset-x-0 bottom-1 h-3 bg-yellow-400/20 rounded-full" />
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl mx-auto mb-12">
              Terbit is a technology company built by world-class supply chain consultants. We turn decades of expertise into free, precision tools for everyone.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-5"
                >
                  <div
                    className="text-4xl font-black text-yellow-300 mb-1"
                    style={{ fontFamily: "Poppins, sans-serif" }}
                  >
                    {s.value}
                  </div>
                  <div className="text-xs text-white/70 font-medium leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR STORY ── */}
      <section className="container py-20 md:py-28">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: text */}
            <div>
              <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold uppercase tracking-widest mb-4">
                <span className="w-8 h-0.5 bg-primary rounded-full" />
                Our Story
              </div>
              <h2
                className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Built by Experts,{" "}
                <span className="text-primary">Designed for Everyone</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-5">
                The Terbit team is a group of professional supply chain management consultants from top-tier global consulting firms. With a combined experience of over <strong className="text-foreground">30 years</strong>, we have advised multinational corporations and SMEs across Asia, the Middle East, and Europe on procurement strategy, strategic sourcing, and cost reduction.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                We built Terbit because we saw the same problem everywhere: businesses and individuals spending hours on calculations that should take seconds. Our answer was simple — take our consulting expertise and turn it into free, accessible tools.
              </p>
              <Link href="/procurement/tlc">
                <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 transition-all hover:gap-3">
                  Try Our TLC Calculator
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>

            {/* Right: expertise tags */}
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/15 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-foreground">Our Expertise</div>
                  <div className="text-sm text-muted-foreground">What we bring to every tool</div>
                </div>
              </div>
              <div className="space-y-3">
                {EXPERTISE.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── THREE PILLARS ── */}
      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="container">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold uppercase tracking-widest mb-4">
              <span className="w-8 h-0.5 bg-primary rounded-full" />
              What We Do
              <span className="w-8 h-0.5 bg-primary rounded-full" />
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Three Pillars of Terbit
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Everything we build serves one of three core missions — tools, procurement, and travel.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className={`bg-gradient-to-br ${p.color} border ${p.border} rounded-3xl p-8 flex flex-col gap-5 hover:shadow-lg transition-shadow`}
                >
                  <div className={`w-14 h-14 rounded-2xl ${p.iconBg} flex items-center justify-center`}>
                    <Icon className={`w-7 h-7 ${p.iconColor}`} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                      {p.subtitle}
                    </div>
                    <h3
                      className="text-xl font-bold text-foreground mb-3"
                      style={{ fontFamily: "Poppins, sans-serif" }}
                    >
                      {p.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{p.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="container py-20 md:py-28">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold uppercase tracking-widest mb-4">
              <span className="w-8 h-0.5 bg-primary rounded-full" />
              Our Values
              <span className="w-8 h-0.5 bg-primary rounded-full" />
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              What Drives Everything We Build
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="group bg-card border border-border rounded-2xl p-6 hover:border-primary/40 hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{v.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-slate-800 text-white py-20 md:py-28">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2
              className="text-3xl md:text-5xl font-black mb-5 leading-tight"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Ready to Save Time?
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
              Explore 26+ free professional-grade calculators — no sign-up, no fees, no limits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <button className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-primary font-bold text-base hover:bg-white/90 transition-all hover:gap-3 shadow-lg">
                  Explore All Calculators
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <a
                href="mailto:info@terbit-my.com"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/10 border border-white/30 text-white font-semibold text-base hover:bg-white/20 transition-all backdrop-blur-sm"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
