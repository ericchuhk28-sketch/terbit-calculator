import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Globe, Check, ChevronDown } from "lucide-react";

const LANGUAGES = [
  { code: "en",    label: "English",            flag: "🇬🇧", region: "Global" },
  { code: "fr",    label: "Français",           flag: "🇫🇷", region: "France" },
  { code: "de",    label: "Deutsch",            flag: "🇩🇪", region: "Germany" },
  { code: "zh-TW", label: "繁體中文",            flag: "🇹🇼", region: "Taiwan" },
  { code: "zh-CN", label: "简体中文",            flag: "🇨🇳", region: "China" },
  { code: "ja",    label: "日本語",              flag: "🇯🇵", region: "Japan" },
  { code: "ko",    label: "한국어",              flag: "🇰🇷", region: "Korea" },
  { code: "ms",    label: "Bahasa Melayu",      flag: "🇲🇾", region: "Malaysia" },
  { code: "th",    label: "ภาษาไทย",            flag: "🇹🇭", region: "Thailand" },
  { code: "id",    label: "Bahasa Indonesia",   flag: "🇮🇩", region: "Indonesia" },
  { code: "ms-BN", label: "Melayu Brunei",      flag: "🇧🇳", region: "Brunei" },
  { code: "ar",    label: "العربية",            flag: "🇸🇦", region: "Saudi Arabia / UAE" },
];

export default function LanguageSelector() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = LANGUAGES.find((l) => l.code === i18n.language) ?? LANGUAGES[0];

  // Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSelect = (code: string) => {
    i18n.changeLanguage(code);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent transition-colors"
        aria-label="Select language"
        title="Select language"
      >
        <Globe className="w-4 h-4" />
        <span className="hidden sm:inline">{current.flag}</span>
        <span className="hidden md:inline text-xs">{current.label}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-popover border border-border rounded-xl shadow-xl z-50 overflow-hidden">
          <div className="px-3 py-2 border-b border-border bg-muted/40">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Select Language</p>
          </div>
          <div className="max-h-80 overflow-y-auto py-1">
            {LANGUAGES.map((lang) => {
              const isActive = i18n.language === lang.code;
              return (
                <button
                  key={lang.code}
                  onClick={() => handleSelect(lang.code)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-accent transition-colors ${isActive ? "bg-primary/10" : ""}`}
                >
                  <span className="text-xl leading-none">{lang.flag}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${isActive ? "text-primary" : "text-foreground"}`}>
                      {lang.label}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">{lang.region}</p>
                  </div>
                  {isActive && <Check className="w-4 h-4 text-primary flex-shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
