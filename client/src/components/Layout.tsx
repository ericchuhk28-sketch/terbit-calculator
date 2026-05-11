import { Link, useLocation } from "wouter";
import { Moon, Sun, History, Menu, X, Search, ChevronDown } from "lucide-react";
import LanguageSelector from "@/components/LanguageSelector";
import { AdHorizontal } from "@/components/AdSlot";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";
import { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";

const LOGO_URL = "/manus-storage/TerbitLogo16July2024_7237176b.png";

const NAV_CATEGORIES = [
  {
    label: "Procurement",
    items: [
      { label: "Total Landed Cost", path: "/procurement/tlc" },
      { label: "Procurement Roadmap", path: "/procurement/roadmap" },
    ],
  },
  {
    label: "Travel",
    items: [
      { label: "Airline Mileage Calculator", path: "/travel/airline-mileage" },
      { label: "Hotel Cost Calculator", path: "/travel/hotel-cost" },
    ],
  },
  {
    label: "Financial",
    items: [
      { label: "Mortgage", path: "/financial/mortgage" },
      { label: "Loan", path: "/financial/loan" },
      { label: "Compound Interest", path: "/financial/compound-interest" },
      { label: "Investment", path: "/financial/investment" },
      { label: "Salary", path: "/financial/salary" },
      { label: "Sales Tax", path: "/financial/sales-tax" },
      { label: "Inflation", path: "/financial/inflation" },
      { label: "Foreign Exchange", path: "/financial/fx" },
    ],
  },
  {
    label: "Health",
    items: [
      { label: "BMI", path: "/health/bmi" },
      { label: "Calorie", path: "/health/calorie" },
      { label: "Body Fat", path: "/health/body-fat" },
      { label: "BMR", path: "/health/bmr" },
      { label: "Ideal Weight", path: "/health/ideal-weight" },
    ],
  },
  {
    label: "Math",
    items: [
      { label: "Scientific", path: "/scientific" },
      { label: "Fraction", path: "/math/fraction" },
      { label: "Percentage", path: "/math/percentage" },
      { label: "Std Deviation", path: "/math/std-dev" },
      { label: "Triangle", path: "/math/triangle" },
      { label: "Random Number", path: "/math/random" },
    ],
  },
  {
    label: "Date & Time",
    items: [
      { label: "Age", path: "/datetime/age" },
      { label: "Date Difference", path: "/datetime/date-difference" },
      { label: "Time", path: "/datetime/time" },
      { label: "Hours", path: "/datetime/hours" },
    ],
  },
];

const ALL_CALCULATORS = NAV_CATEGORIES.flatMap((c) =>
  c.items.map((item) => ({ ...item, category: c.label }))
);

function SearchBar({ onClose }: { onClose?: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<typeof ALL_CALCULATORS>([]);
  const [, navigate] = useLocation();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim().length < 1) { setResults([]); return; }
    const q = query.toLowerCase();
    setResults(ALL_CALCULATORS.filter((c) => c.label.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)).slice(0, 6));
  }, [query]);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setResults([]);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative w-full max-w-sm">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search calculators..."
          className="pl-9 h-9 text-sm bg-secondary border-border"
        />
      </div>
      {results.length > 0 && (
        <div className="absolute top-full mt-1 w-full bg-card border border-border rounded-lg shadow-lg z-50 overflow-hidden">
          {results.map((r) => (
            <button
              key={r.path}
              className="w-full text-left px-4 py-2.5 hover:bg-accent text-sm flex items-center justify-between group transition-colors"
              onClick={() => { navigate(r.path); setQuery(""); setResults([]); onClose?.(); }}
            >
              <span className="font-medium text-foreground">{r.label}</span>
              <span className="text-xs text-muted-foreground group-hover:text-accent-foreground">{r.category}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function DropdownNav() {
  const [open, setOpen] = useState<string | null>(null);
  const [, navigate] = useLocation();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="hidden md:flex items-center gap-1">
      {NAV_CATEGORIES.map((cat) => (
        <div key={cat.label} className="relative">
          <button
            className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            onClick={() => setOpen(open === cat.label ? null : cat.label)}
          >
            {cat.label}
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open === cat.label ? "rotate-180" : ""}`} />
          </button>
          {open === cat.label && (
            <div className="absolute top-full left-0 mt-1 w-48 bg-card border border-border rounded-lg shadow-lg z-50 overflow-hidden">
              {cat.items.map((item) => (
                <button
                  key={item.path}
                  className="w-full text-left px-4 py-2.5 text-sm hover:bg-accent hover:text-accent-foreground transition-colors text-foreground"
                  onClick={() => { navigate(item.path); setOpen(null); }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [, navigate] = useLocation();
  const [expandedCat, setExpandedCat] = useState<string | null>(null);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute top-0 left-0 bottom-0 w-72 bg-card shadow-xl flex flex-col overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <img src={LOGO_URL} alt="Terbit" className="h-8 object-contain" />
          <button onClick={onClose} className="p-2 rounded-md hover:bg-accent">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-3">
          <SearchBar onClose={onClose} />
        </div>
        <nav className="flex-1 p-3 space-y-1">
          <button
            className="w-full text-left px-3 py-2 rounded-md text-sm font-medium hover:bg-accent transition-colors"
            onClick={() => { navigate("/about"); onClose(); }}
          >
            About Terbit
          </button>
          <button
            className="w-full text-left px-3 py-2 rounded-md text-sm font-medium hover:bg-accent transition-colors"
            onClick={() => { navigate("/contact"); onClose(); }}
          >
            Contact Us
          </button>
          <button
            className="w-full text-left px-3 py-2 rounded-md text-sm font-medium hover:bg-accent transition-colors"
            onClick={() => { navigate("/history"); onClose(); }}
          >
            History
          </button>
          {NAV_CATEGORIES.map((cat) => (
            <div key={cat.label}>
              <button
                className="w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-semibold hover:bg-accent transition-colors"
                onClick={() => setExpandedCat(expandedCat === cat.label ? null : cat.label)}
              >
                {cat.label}
                <ChevronDown className={`w-4 h-4 transition-transform ${expandedCat === cat.label ? "rotate-180" : ""}`} />
              </button>
              {expandedCat === cat.label && (
                <div className="ml-3 mt-1 space-y-0.5">
                  {cat.items.map((item) => (
                    <button
                      key={item.path}
                      className="w-full text-left px-3 py-2 rounded-md text-sm hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
                      onClick={() => { navigate(item.path); onClose(); }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}



export default function Layout({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top Nav */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-sm">
        <div className="container">
          <div className="flex items-center justify-between h-14 gap-4">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <img src={LOGO_URL} alt="Terbit" className="h-8 object-contain" />
            </Link>

            {/* Desktop Nav */}
            <DropdownNav />
            {/* Static links */}
            <div className="hidden md:flex items-center gap-0.5">
              <Link href="/about">
                <button className="px-3 py-2 rounded-md text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors">About</button>
              </Link>
              <Link href="/contact">
                <button className="px-3 py-2 rounded-md text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors">Contact</button>
              </Link>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2 ml-auto">
              <div className="hidden sm:block">
                <SearchBar />
              </div>
              <Link href="/history">
                <Button variant="ghost" size="icon" className="h-9 w-9" title="Calculation History">
                  <History className="w-4 h-4" />
                </Button>
              </Link>
              <LanguageSelector />
              <Button variant="ghost" size="icon" className="h-9 w-9" onClick={toggleTheme} title="Toggle theme">
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
              <button
                className="md:hidden p-2 rounded-md hover:bg-accent"
                onClick={() => setMobileOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Page Content */}
      <main className="flex-1 page-enter">
        {children}
      </main>

      {/* Footer Ad */}
      <div className="container pb-4">
        <AdHorizontal />
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-12">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src={LOGO_URL} alt="Terbit" className="h-7 object-contain" />
              <span className="text-sm text-muted-foreground">Free online calculators for everyone</span>
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              {NAV_CATEGORIES.map((cat) => (
                <span key={cat.label} className="font-medium text-foreground">{cat.label}</span>
              ))}
              <Link href="/procurement/tlc" className="font-medium text-primary hover:underline">TLC Calculator</Link>

            </div>
          </div>
          {/* Social Media Links — Coming Soon */}
          <div className="mt-6 pt-6 border-t border-border flex flex-wrap items-center justify-center gap-2 mb-4">
            <span className="text-xs text-muted-foreground mr-1">Follow us:</span>
            {[
              { label: "LinkedIn", color: "#0A66C2", bg: "bg-[#0A66C2]/10", text: "text-[#0A66C2]", hover: "hover:bg-[#0A66C2]/20", icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
              { label: "Facebook", color: "#1877F2", bg: "bg-[#1877F2]/10", text: "text-[#1877F2]", hover: "hover:bg-[#1877F2]/20", icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> },
              { label: "Instagram", color: "#E4405F", bg: "bg-[#E4405F]/10", text: "text-[#E4405F]", hover: "hover:bg-[#E4405F]/20", icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg> },
              { label: "TikTok", color: "", bg: "bg-foreground/5", text: "text-foreground", hover: "hover:bg-foreground/10", icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/></svg> },
              { label: "YouTube", color: "#FF0000", bg: "bg-[#FF0000]/10", text: "text-[#FF0000]", hover: "hover:bg-[#FF0000]/20", icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg> },
              { label: "X", color: "", bg: "bg-foreground/5", text: "text-foreground", hover: "hover:bg-foreground/10", icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/></svg> },
            ].map(({ label, bg, text, hover, icon }) => (
              <div
                key={label}
                title={`${label} — Coming Soon`}
                className={`relative group w-8 h-8 rounded-full flex items-center justify-center ${bg} ${text} cursor-default opacity-50`}
              >
                {icon}
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-0.5 rounded text-[10px] bg-popover text-popover-foreground border border-border shadow whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                  {label} — Coming Soon
                </span>
              </div>
            ))}
          </div>

          <div className="text-center text-xs text-muted-foreground">
            <div className="flex flex-wrap items-center justify-center gap-3 mb-2">
              <Link href="/about" className="hover:text-primary hover:underline transition-colors">About Terbit</Link>
              <span className="text-border">·</span>
              <Link href="/faq" className="hover:text-primary hover:underline transition-colors">FAQ</Link>
              <span className="text-border">·</span>
              <Link href="/privacy" className="hover:text-primary hover:underline transition-colors">Privacy Policy</Link>
              <span className="text-border">·</span>
              <Link href="/terms" className="hover:text-primary hover:underline transition-colors">Terms of Service</Link>
              <span className="text-border">·</span>
              <Link href="/contact" className="hover:text-primary hover:underline transition-colors">Contact Us</Link>
              <span className="text-border">·</span>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary hover:underline transition-colors"
              >
                Sitemap
              </a>
              <span className="text-border">·</span>
              <a
                href="https://search.google.com/search-console"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary hover:underline transition-colors"
                title="Submit sitemap: https://terbit-calculator.com/sitemap.xml to Google Search Console"
              >
                Google Search Console
              </a>
            </div>
            © {new Date().getFullYear()} Terbit. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
