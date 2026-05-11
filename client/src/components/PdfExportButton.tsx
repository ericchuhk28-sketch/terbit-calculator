import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { toast } from "sonner";
import { FileDown, Loader2, Droplets, Sparkles, CreditCard, Mail } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export interface PdfSection {
  title: string;
  rows: { label: string; value: string }[];
}

interface PdfExportButtonProps {
  calculatorName: string;
  calculatorType: string;
  sections: PdfSection[];
  disabled?: boolean;
}

const TLC_TYPE = "total-landed-cost";

function downloadBase64Pdf(base64: string, filename: string) {
  const byteChars = atob(base64);
  const byteNums = new Array(byteChars.length);
  for (let i = 0; i < byteChars.length; i++) {
    byteNums[i] = byteChars.charCodeAt(i);
  }
  const blob = new Blob([new Uint8Array(byteNums)], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function generateToken() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function PdfExportButton({
  calculatorName,
  calculatorType,
  sections,
  disabled,
}: PdfExportButtonProps) {
  const { isAuthenticated, user } = useAuth();
  const isTlc = calculatorType === TLC_TYPE;

  // Email capture modal state
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [pendingAction, setPendingAction] = useState<"free" | "tlc-watermarked" | "tlc-clean" | null>(null);

  // TLC dialog state (shown after email is captured for TLC)
  const [tlcDialogOpen, setTlcDialogOpen] = useState(false);

  const exportPdf = trpc.credits.exportPdf.useMutation({
    onSuccess: (data) => {
      const filename = `${calculatorName.replace(/\s+/g, "-").toLowerCase()}-terbit.pdf`;
      downloadBase64Pdf(data.pdf, filename);
      if (data.watermarked) {
        toast.success("PDF downloaded with Terbit watermark.", {
          description: data.emailSent ? `A copy has been sent to ${emailInput || user?.email}.` : undefined,
          action: {
            label: "Remove Watermark — US$1",
            onClick: () => setTlcDialogOpen(true),
          },
        });
      } else {
        toast.success("Clean PDF downloaded!", {
          description: data.emailSent ? `A copy has been sent to ${emailInput || user?.email}.` : undefined,
        });
      }
      setTlcDialogOpen(false);
      setEmailModalOpen(false);
    },
    onError: (err) => {
      toast.error(err.message || "PDF export failed. Please try again.");
      setTlcDialogOpen(false);
      setEmailModalOpen(false);
    },
  });

  const storeTlcData = trpc.credits.storeTlcExportData.useMutation();

  const createTlcCheckout = trpc.credits.createTlcCleanExportCheckout.useMutation({
    onSuccess: (data) => {
      if (data.url) {
        toast.info("Redirecting to secure payment...");
        window.open(data.url, "_blank");
      }
      setEmailModalOpen(false);
    },
    onError: (err) => {
      toast.error(err.message || "Could not create payment session.");
    },
  });

  // Step 1: Click export → open email capture modal
  const handleExportClick = useCallback(() => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }
    // Pre-fill with user's email if available
    if (user?.email) setEmailInput(user.email);
    if (isTlc) {
      setPendingAction("tlc-watermarked"); // default; user picks in TLC dialog
      setEmailModalOpen(true);
    } else {
      setPendingAction("free");
      setEmailModalOpen(true);
    }
  }, [isAuthenticated, isTlc, user]);

  // Step 2: Confirm email → proceed with action
  const handleEmailConfirm = useCallback(async () => {
    const email = emailInput.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (pendingAction === "free") {
      exportPdf.mutate({
        calculatorName,
        calculatorType,
        sections,
        removeWatermark: false,
        recipientEmail: email,
      });
    } else if (pendingAction === "tlc-watermarked") {
      exportPdf.mutate({
        calculatorName,
        calculatorType,
        sections,
        removeWatermark: false,
        recipientEmail: email,
      });
    } else if (pendingAction === "tlc-clean") {
      const token = generateToken();
      try {
        await storeTlcData.mutateAsync({ token, calculatorName, sections });
        createTlcCheckout.mutate({ origin: window.location.origin, exportToken: token });
      } catch {
        toast.error("Could not initiate payment. Please try again.");
      }
    }
  }, [pendingAction, emailInput, calculatorName, calculatorType, sections]);

  // For TLC dialog: user picks watermarked or clean after email is confirmed
  const handleTlcWatermarked = useCallback(() => {
    setPendingAction("tlc-watermarked");
    setTlcDialogOpen(false);
    setEmailModalOpen(true);
  }, []);

  const handleTlcCleanPurchase = useCallback(() => {
    setPendingAction("tlc-clean");
    setTlcDialogOpen(false);
    setEmailModalOpen(true);
  }, []);

  const isPending = exportPdf.isPending || storeTlcData.isPending || createTlcCheckout.isPending;

  return (
    <>
      {/* Main export button */}
      <Button
        variant="outline"
        size="sm"
        className="gap-2 font-semibold"
        onClick={isTlc ? () => { if (!isAuthenticated) { window.location.href = getLoginUrl(); return; } setTlcDialogOpen(true); } : handleExportClick}
        disabled={disabled || isPending}
      >
        {isPending ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <FileDown className="w-4 h-4" />
        )}
        Export PDF
      </Button>

      {/* TLC format picker dialog */}
      {isTlc && (
        <Dialog open={tlcDialogOpen} onOpenChange={setTlcDialogOpen}>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2" style={{ fontFamily: "Poppins, sans-serif" }}>
                <FileDown className="w-5 h-5 text-primary" />
                Export TLC Report
              </DialogTitle>
              <DialogDescription>
                Choose your export format. The report will be emailed to you as a PDF.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 py-2">
              {/* Free — watermarked */}
              <button
                className="w-full rounded-xl border-2 border-border bg-card hover:border-primary/40 hover:bg-primary/5 p-4 text-left transition-all"
                onClick={handleTlcWatermarked}
                disabled={isPending}
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                    <Droplets className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-sm">Free — with Terbit watermark</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Emailed to you instantly. Terbit branding watermark included on all pages.
                    </p>
                    <span className="inline-block mt-2 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded-full">
                      Free
                    </span>
                  </div>
                </div>
              </button>

              {/* US$1 — clean */}
              <button
                className="w-full rounded-xl border-2 border-primary/30 bg-primary/5 hover:border-primary hover:bg-primary/10 p-4 text-left transition-all"
                onClick={handleTlcCleanPurchase}
                disabled={isPending}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-white"
                    style={{ background: "var(--terbit-gradient)" }}
                  >
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-foreground text-sm">Clean — no watermark</p>
                      <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CreditCard className="w-3 h-3" /> US$1.00
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Professional, watermark-free PDF — ideal for management reports and presentations.
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Secure payment via Stripe. One-time charge per export.
                    </p>
                  </div>
                </div>
              </button>
            </div>

            <DialogFooter>
              <Button variant="ghost" size="sm" onClick={() => setTlcDialogOpen(false)}>
                Cancel
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Email capture modal — shown before every export */}
      <Dialog open={emailModalOpen} onOpenChange={(open) => { if (!isPending) setEmailModalOpen(open); }}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2" style={{ fontFamily: "Poppins, sans-serif" }}>
              <Mail className="w-5 h-5 text-primary" />
              Where should we send your report?
            </DialogTitle>
            <DialogDescription>
              {pendingAction === "tlc-clean"
                ? "Enter your email address. After payment, your clean PDF will be emailed to you automatically."
                : "Enter your email address and we will send the PDF report directly to your inbox."}
            </DialogDescription>
          </DialogHeader>

          <div className="py-2 space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="export-email" className="text-sm font-semibold">
                Email address
              </Label>
              <Input
                id="export-email"
                type="email"
                placeholder="you@example.com"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") handleEmailConfirm(); }}
                autoFocus
                className="text-sm"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Your email is used only to deliver this report. Terbit may occasionally send you
              relevant updates — you can unsubscribe at any time.
            </p>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setEmailModalOpen(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleEmailConfirm}
              disabled={isPending || !emailInput.trim()}
              className="gap-2"
              style={{ background: "var(--terbit-gradient)", color: "white", border: "none" }}
            >
              {isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : pendingAction === "tlc-clean" ? (
                <CreditCard className="w-4 h-4" />
              ) : (
                <Mail className="w-4 h-4" />
              )}
              {isPending
                ? "Processing..."
                : pendingAction === "tlc-clean"
                ? "Proceed to Payment"
                : "Send & Download"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
