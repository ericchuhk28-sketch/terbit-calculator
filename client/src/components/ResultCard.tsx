import { Copy, Share2, Check } from "lucide-react";
import { useState } from "react";
import React from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface ResultRow {
  label: string;
  value: string;
  highlight?: boolean;
}

interface ResultCardProps {
  title?: string;
  rows: ResultRow[];
  shareUrl?: string;
  children?: React.ReactNode;
}

export default function ResultCard({ title = "Result", rows, shareUrl, children }: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = rows.map((r) => `${r.label}: ${r.value}`).join("\n");
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      toast.success("Results copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleShare = () => {
    const url = shareUrl || window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      toast.success("Shareable link copied to clipboard");
    });
  };

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-secondary/50">
        <span className="font-semibold text-sm text-foreground">{title}</span>
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs gap-1.5" onClick={handleCopy}>
            {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy"}
          </Button>
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs gap-1.5" onClick={handleShare}>
            <Share2 className="w-3.5 h-3.5" />
            Share
          </Button>
        </div>
      </div>
      <div className="divide-y divide-border">
        {rows.map((row, i) => (
          <div
            key={i}
            className={`flex items-center justify-between px-5 py-3 ${row.highlight ? "result-highlight" : ""}`}
          >
            <span className="text-sm text-muted-foreground">{row.label}</span>
            <span className={`font-${row.highlight ? "bold text-base" : "semibold text-sm"} text-foreground font-mono`}>
              {row.value}
            </span>
          </div>
        ))}
      </div>
      {children && <div className="px-5 py-4 border-t border-border">{children}</div>}
    </div>
  );
}
