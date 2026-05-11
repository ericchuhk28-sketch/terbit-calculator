import { useEffect, useRef } from "react";

/**
 * AdSlot — Google AdSense-ready ad placement component.
 *
 * Usage:
 *   1. Replace ADSENSE_CLIENT_ID below with your actual AdSense publisher ID (ca-pub-XXXXXXXXXXXXXXXX)
 *      once your AdSense account is approved.
 *   2. Replace each adSlot prop value with the specific ad unit slot ID from your AdSense dashboard.
 *   3. Add your AdSense script tag to client/index.html (see comment in that file).
 *
 * Until AdSense is approved, this component renders a clearly labelled placeholder
 * so the layout is preserved and you can see exactly where ads will appear.
 */

const ADSENSE_CLIENT_ID = "ca-pub-9305098311540326"; // Terbit AdSense Publisher ID
const ADSENSE_APPROVED = true; // AdSense account active

export type AdFormat = "horizontal" | "rectangle" | "vertical" | "auto";

interface AdSlotProps {
  /** AdSense ad unit slot ID — get this from your AdSense dashboard */
  adSlot?: string;
  format?: AdFormat;
  className?: string;
  label?: string;
}

const FORMAT_STYLES: Record<AdFormat, React.CSSProperties> = {
  horizontal: { width: "100%", height: "90px", minHeight: "90px" },
  rectangle: { width: "300px", height: "250px" },
  vertical: { width: "160px", height: "600px" },
  auto: { width: "100%", minHeight: "90px" },
};

const FORMAT_LABELS: Record<AdFormat, string> = {
  horizontal: "Leaderboard (728×90)",
  rectangle: "Medium Rectangle (300×250)",
  vertical: "Wide Skyscraper (160×600)",
  auto: "Responsive Ad",
};

export default function AdSlot({
  adSlot = "0000000000",
  format = "auto",
  className = "",
  label,
}: AdSlotProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (!ADSENSE_APPROVED || pushed.current) return;
    try {
      // Push the ad unit to AdSense once the component mounts
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // AdSense script not loaded yet — safe to ignore
    }
  }, []);

  if (!ADSENSE_APPROVED) {
    // Render a clearly labelled placeholder until AdSense is live
    return (
      <div
        className={`flex items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 text-muted-foreground text-xs font-medium select-none ${className}`}
        style={FORMAT_STYLES[format]}
        aria-hidden="true"
      >
        <span className="opacity-60">
          {label || `Ad — ${FORMAT_LABELS[format]}`}
        </span>
      </div>
    );
  }

  return (
    <div className={className}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", ...FORMAT_STYLES[format] }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={adSlot}
        data-ad-format={format === "auto" ? "auto" : undefined}
        data-full-width-responsive={format === "auto" ? "true" : undefined}
      />
    </div>
  );
}

/**
 * Pre-configured ad placements for common positions.
 * Replace adSlot values with real slot IDs from AdSense after approval.
 */

/** Horizontal leaderboard — placed below the hero or between sections */
export function AdHorizontal({ className = "" }: { className?: string }) {
  return <AdSlot adSlot="1111111111" format="horizontal" className={className} />;
}

/** Medium rectangle — placed in sidebars or between calculator sections */
export function AdRectangle({ className = "" }: { className?: string }) {
  return <AdSlot adSlot="2222222222" format="rectangle" className={className} />;
}

/** Responsive auto ad — placed between content sections */
export function AdResponsive({ className = "" }: { className?: string }) {
  return <AdSlot adSlot="3333333333" format="auto" className={className} />;
}
