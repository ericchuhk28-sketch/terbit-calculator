import { useState, useMemo } from "react";
import { Hotel, AlertTriangle, CheckCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import SEOHead from "@/components/SEOHead";
import CalculatorLayout from "@/components/CalculatorLayout";
import PdfExportButton, { PdfSection } from "@/components/PdfExportButton";
import ShareButtons from "@/components/ShareButtons";
import { useHistory } from "@/contexts/HistoryContext";
import { HOTEL_CHAINS, REGIONS, PROPERTY_CATEGORIES, TIER_OPTIONS, type HotelChain } from "@/data/hotelData";

const DISCLAIMER_POINTS = [
  {
    heading: "Estimates Only",
    body: "All cost calculations, points estimates, tier qualification projections, and redemption values provided by this calculator are ESTIMATES ONLY. They are based on publicly available information and standard formula approximations. They do not represent a guarantee of any kind.",
  },
  {
    heading: "No Guarantee of Accuracy",
    body: "Actual hotel costs, taxes, service charges, points earned, and redemption requirements may differ materially from the estimates shown. Results depend on factors including but not limited to: specific rate types, promotional offers, seasonal pricing, property-level fees, resort fees, and individual programme policy changes.",
  },
  {
    heading: "Not Financial or Travel Advice",
    body: "The information provided by this calculator does not constitute financial advice, travel advice, or any professional recommendation. You should not make booking or financial decisions based solely on the results of this calculator.",
  },
  {
    heading: "Programme Changes",
    body: "Hotel loyalty programmes frequently change their earning rates, redemption charts, tier requirements, and programme terms without notice. Terbit does not guarantee that the programme data used in this calculator is current or accurate at the time of your calculation.",
  },
  {
    heading: "Taxes & Fees",
    body: "Tax rates and service charges shown are typical estimates only. Actual taxes and fees vary by country, city, property, and booking channel. Always check the final price at checkout before confirming your booking.",
  },
  {
    heading: "Limitation of Liability",
    body: "Terbit, its directors, employees, agents, and affiliates shall not be liable for any loss, damage, cost, or expense arising directly or indirectly from your reliance on the estimates provided by this calculator. Your use of this calculator is entirely at your own risk.",
  },
  {
    heading: "Membership Number Privacy",
    body: "Your hotel loyalty membership number entered in this calculator is stored locally in your browser session only. It is not transmitted to any third party, not stored on our servers, and is used solely to personalise your PDF report.",
  },
];

interface HotelResult {
  chain: HotelChain;
  membershipNumber: string;
  nights: number;
  nightlyRate: number;
  tier: string;
  propertyCategory: string;
  baseRoomCost: number;
  taxAmount: number;
  serviceChargeAmount: number;
  totalCost: number;
  pointsEarned: number;
  pointsValueUSD: number;
  pointsValueMYR: number;
  effectiveCostAfterPoints: number;
  pointsForFreeNight: number;
  nightsUntilFreeNight: number;
  currentTierName: string;
  nextTierName: string;
  nightsToNextTier: number;
}

export default function HotelCostCalculator() {
  const { addEntry } = useHistory();

  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  const [selectedRegion, setSelectedRegion] = useState("All Regions");
  const [selectedChainId, setSelectedChainId] = useState("");
  const [membershipNumber, setMembershipNumber] = useState("");
  const [nights, setNights] = useState("3");
  const [nightlyRate, setNightlyRate] = useState("150");
  const [tier, setTier] = useState("base");
  const [propertyCategory, setPropertyCategory] = useState("midscale");
  const [currentNightsBalance, setCurrentNightsBalance] = useState("0");

  const [result, setResult] = useState<HotelResult | null>(null);

  const filteredChains = useMemo(() => {
    if (selectedRegion === "All Regions") return HOTEL_CHAINS;
    return HOTEL_CHAINS.filter((c) => c.region === selectedRegion);
  }, [selectedRegion]);

  const selectedChain = useMemo(
    () => HOTEL_CHAINS.find((c) => c.id === selectedChainId) || null,
    [selectedChainId]
  );

  const handleCalculate = () => {
    if (!selectedChain) return;
    const numNights = parseFloat(nights) || 1;
    const rate = parseFloat(nightlyRate) || 0;
    const existingNights = parseFloat(currentNightsBalance) || 0;

    const baseRoomCost = numNights * rate;
    const taxAmount = (baseRoomCost * selectedChain.taxRate) / 100;
    const serviceChargeAmount = (baseRoomCost * selectedChain.serviceCharge) / 100;
    const totalCost = baseRoomCost + taxAmount + serviceChargeAmount;

    const multiplier = selectedChain.tierMultipliers[tier as keyof typeof selectedChain.tierMultipliers] ?? 1;
    const pointsEarned = Math.round(baseRoomCost * selectedChain.pointsPerDollar * multiplier);
    const pointsValueUSD = (pointsEarned * selectedChain.pointCentsValue) / 100;
    const pointsValueMYR = pointsValueUSD * 4.7;
    const effectiveCostAfterPoints = Math.max(0, totalCost - pointsValueUSD);

    const pointsForFreeNight = selectedChain.redemptionPointsPerNight[propertyCategory as keyof typeof selectedChain.redemptionPointsPerNight];
    const nightsUntilFreeNight = pointsForFreeNight > 0 ? Math.ceil(pointsForFreeNight / (selectedChain.pointsPerDollar * multiplier * rate)) : 0;

    // Tier progress
    const totalNightsAfter = existingNights + numNights;
    let currentTierIndex = 0;
    for (let i = selectedChain.tiers.length - 1; i >= 0; i--) {
      if (totalNightsAfter >= selectedChain.tiers[i].nightsRequired) {
        currentTierIndex = i;
        break;
      }
    }
    const currentTier = selectedChain.tiers[currentTierIndex];
    const nextTier = selectedChain.tiers[currentTierIndex + 1] || null;
    const nightsToNextTier = nextTier ? Math.max(0, nextTier.nightsRequired - totalNightsAfter) : 0;

    const calcResult: HotelResult = {
      chain: selectedChain,
      membershipNumber,
      nights: numNights,
      nightlyRate: rate,
      tier,
      propertyCategory,
      baseRoomCost,
      taxAmount,
      serviceChargeAmount,
      totalCost,
      pointsEarned,
      pointsValueUSD,
      pointsValueMYR,
      effectiveCostAfterPoints,
      pointsForFreeNight,
      nightsUntilFreeNight,
      currentTierName: currentTier.name,
      nextTierName: nextTier?.name || "Top Tier Reached",
      nightsToNextTier,
    };
    setResult(calcResult);

    addEntry({
      calculatorType: "travel",
      calculatorName: "Hotel Cost Calculator",
      inputs: { chain: selectedChain.brand, programme: selectedChain.programme, nights: numNights, nightlyRate: rate, tier, ...(membershipNumber ? { membershipNumber } : {}) },
      result: { totalCost: Math.round(totalCost * 100) / 100, pointsEarned, currentTier: currentTier.name },
    });
  };

  const handleReset = () => {
    setResult(null);
    setSelectedChainId("");
    setMembershipNumber("");
    setNights("3");
    setNightlyRate("150");
    setTier("base");
    setPropertyCategory("midscale");
    setCurrentNightsBalance("0");
  };

  const pdfSections: PdfSection[] = useMemo(() => {
    if (!result) return [];
    return [
      {
        title: "Stay & Programme Details",
        rows: [
          { label: "Hotel Brand", value: `${result.chain.flag} ${result.chain.brand}` },
          { label: "Loyalty Programme", value: result.chain.programme },
          ...(result.membershipNumber ? [{ label: "Membership Number", value: result.membershipNumber }] : []),
          { label: "Membership Tier", value: TIER_OPTIONS.find(t => t.value === result.tier)?.label || result.tier },
          { label: "Number of Nights", value: `${result.nights} nights` },
          { label: "Nightly Rate", value: `$${result.nightlyRate.toFixed(2)} USD` },
          { label: "Property Category", value: PROPERTY_CATEGORIES.find(p => p.value === result.propertyCategory)?.label || result.propertyCategory },
        ],
      },
      {
        title: "Estimated Cost Breakdown",
        rows: [
          { label: "Base Room Cost", value: `$${result.baseRoomCost.toFixed(2)}` },
          { label: `Tax (${result.chain.taxRate}%)`, value: `$${result.taxAmount.toFixed(2)}` },
          { label: `Service Charge (${result.chain.serviceCharge}%)`, value: `$${result.serviceChargeAmount.toFixed(2)}` },
          { label: "Total Cost", value: `$${result.totalCost.toFixed(2)}` },
        ],
      },
      {
        title: "Estimated Points & Value",
        rows: [
          { label: "Points Earned (This Stay)", value: `~${result.pointsEarned.toLocaleString()} pts` },
          { label: "Points Value (USD)", value: `~$${result.pointsValueUSD.toFixed(2)}` },
          { label: "Points Value (MYR)", value: `~RM${result.pointsValueMYR.toFixed(2)}` },
          { label: "Effective Cost After Points", value: `~$${result.effectiveCostAfterPoints.toFixed(2)}` },
          { label: "Points for Free Night", value: `~${result.pointsForFreeNight.toLocaleString()} pts` },
          { label: "Nights Until Free Night", value: result.nightsUntilFreeNight > 0 ? `~${result.nightsUntilFreeNight} nights at this rate` : "Already redeemable" },
          { label: "Current Tier", value: result.currentTierName },
          { label: result.nightsToNextTier > 0 ? `Nights to ${result.nextTierName}` : "Tier Status", value: result.nightsToNextTier > 0 ? `~${result.nightsToNextTier} more nights` : "Top Tier Reached" },
        ],
      },
      {
        title: "Disclaimer",
        rows: [
          { label: "Notice", value: "All figures are ESTIMATES ONLY. Actual costs, taxes, and points may vary. Always verify with your hotel before booking." },
        ],
      },
    ];
  }, [result]);

  return (
    <>
      <SEOHead
        title="Hotel Cost Calculator — Terbit Calculator"
        description="Calculate total hotel stay costs including taxes, service charges, and loyalty points earned for Marriott Bonvoy, Hilton Honors, IHG, Hyatt, Accor, and more."
        canonicalPath="/travel/hotel-cost"
      />
      <CalculatorLayout
        title="Hotel Cost Calculator"
        description="Calculate total stay cost, taxes, loyalty points earned, and tier progress for 14 major hotel programmes worldwide"
        icon={<Hotel className="w-6 h-6" />}
        canonicalPath="/travel/hotel-cost"
      >
        <div className="space-y-6">

          {/* Disclaimer Gate */}
          {showDisclaimer && (
            <Card className="border-amber-300 dark:border-amber-700 bg-amber-50/60 dark:bg-amber-950/30">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-amber-800 dark:text-amber-300 text-base">
                  <AlertTriangle className="w-5 h-5 shrink-0" />
                  Important Disclaimer — Please Read Before Proceeding
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="max-h-64 overflow-y-auto space-y-3 pr-1">
                  {DISCLAIMER_POINTS.map((point, i) => (
                    <div key={i} className="text-sm">
                      <p className="font-semibold text-amber-900 dark:text-amber-200">{i + 1}. {point.heading}</p>
                      <p className="text-amber-800 dark:text-amber-300 mt-0.5 leading-relaxed">{point.body}</p>
                    </div>
                  ))}
                </div>
                <Separator className="bg-amber-200 dark:bg-amber-700" />
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="hotel-disclaimer"
                    checked={disclaimerAccepted}
                    onCheckedChange={(v) => setDisclaimerAccepted(!!v)}
                    className="mt-0.5 border-amber-500"
                  />
                  <label htmlFor="hotel-disclaimer" className="text-sm text-amber-900 dark:text-amber-200 cursor-pointer leading-relaxed">
                    I have read and understood the disclaimer above. I acknowledge that all results are estimates only and agree to use this calculator at my own risk. I will verify all costs and points directly with my hotel before making any booking decision.
                  </label>
                </div>
                <Button
                  onClick={() => setShowDisclaimer(false)}
                  disabled={!disclaimerAccepted}
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold disabled:opacity-40"
                >
                  {disclaimerAccepted ? "Proceed to Calculator →" : "Please accept the disclaimer to continue"}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Calculator Form */}
          {!showDisclaimer && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Hotel className="w-4 h-4 text-primary" />
                    Hotel & Programme Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Filter by Region</Label>
                      <Select value={selectedRegion} onValueChange={(v) => { setSelectedRegion(v); setSelectedChainId(""); }}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {REGIONS.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Hotel Programme <span className="text-destructive">*</span></Label>
                      <Select value={selectedChainId} onValueChange={setSelectedChainId}>
                        <SelectTrigger><SelectValue placeholder="Select hotel programme..." /></SelectTrigger>
                        <SelectContent>
                          {filteredChains.map(c => (
                            <SelectItem key={c.id} value={c.id}>
                              {c.flag} {c.brand} — {c.programme}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {selectedChain && (
                    <div className="space-y-2">
                      <Label>Membership / Loyalty Number <span className="text-muted-foreground text-xs">(optional)</span></Label>
                      <Input
                        value={membershipNumber}
                        onChange={e => setMembershipNumber(e.target.value)}
                        placeholder={`e.g. Your ${selectedChain.programme} number`}
                      />
                      <p className="text-xs text-muted-foreground">Stored locally in your browser only — used to personalise your PDF report.</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Membership Tier</Label>
                      <Select value={tier} onValueChange={setTier}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {TIER_OPTIONS.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Property Category</Label>
                      <Select value={propertyCategory} onValueChange={setPropertyCategory}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {PROPERTY_CATEGORIES.map(p => <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Stay Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Number of Nights</Label>
                      <Input type="number" min="1" value={nights} onChange={e => setNights(e.target.value)} placeholder="3" />
                    </div>
                    <div className="space-y-2">
                      <Label>Nightly Rate (USD)</Label>
                      <Input type="number" min="0" value={nightlyRate} onChange={e => setNightlyRate(e.target.value)} placeholder="150" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Current Nights Balance (for tier tracking)</Label>
                    <Input type="number" min="0" value={currentNightsBalance} onChange={e => setCurrentNightsBalance(e.target.value)} placeholder="0" />
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-3">
                <Button
                  onClick={handleCalculate}
                  disabled={!selectedChainId}
                  className="flex-1 bg-gradient-to-r from-primary to-green-600 hover:from-primary/90 hover:to-green-700 text-white font-semibold"
                >
                  Calculate Hotel Cost
                </Button>
                <Button variant="outline" onClick={handleReset} className="gap-2">
                  <RotateCcw className="w-4 h-4" /> Reset
                </Button>
              </div>

              {/* Results */}
              {result && (
                <Card className="border-primary/30">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-base">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        Estimated Results
                      </span>
                      <Badge variant="secondary" className="text-xs">Estimates Only</Badge>
                    </CardTitle>
                    <p className="text-xs text-muted-foreground">
                      {result.chain.flag} {result.chain.brand} — {result.chain.programme}
                      {result.membershipNumber && <span className="ml-2 font-medium">· #{result.membershipNumber}</span>}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-5">

                    {/* Cost Breakdown */}
                    <div>
                      <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wide">Cost Breakdown</h3>
                      <div className="space-y-2">
                        {[
                          { label: "Base Room Cost", value: `$${result.baseRoomCost.toFixed(2)}`, sub: `${result.nights} nights × $${result.nightlyRate.toFixed(2)}` },
                          { label: `Tax (${result.chain.taxRate}%)`, value: `$${result.taxAmount.toFixed(2)}`, sub: "Estimated" },
                          { label: `Service Charge (${result.chain.serviceCharge}%)`, value: `$${result.serviceChargeAmount.toFixed(2)}`, sub: "Estimated" },
                        ].map(row => (
                          <div key={row.label} className="flex justify-between items-center py-1.5 border-b border-border/50 last:border-0">
                            <div>
                              <p className="text-sm font-medium">{row.label}</p>
                              <p className="text-xs text-muted-foreground">{row.sub}</p>
                            </div>
                            <span className="text-sm font-semibold">{row.value}</span>
                          </div>
                        ))}
                        <div className="flex justify-between items-center py-2 bg-primary/10 rounded-lg px-3 mt-2">
                          <span className="font-bold text-primary">Total Estimated Cost</span>
                          <span className="font-extrabold text-primary text-lg">~${result.totalCost.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Points & Value */}
                    <div>
                      <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wide">Points & Redemption Value</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { label: "Points Earned", value: `~${result.pointsEarned.toLocaleString()}`, sub: "This stay" },
                          { label: "Points Value (USD)", value: `~$${result.pointsValueUSD.toFixed(2)}`, sub: `@ ${result.chain.pointCentsValue}¢/pt` },
                          { label: "Points Value (MYR)", value: `~RM${result.pointsValueMYR.toFixed(2)}`, sub: "Approx." },
                          { label: "Effective Cost", value: `~$${result.effectiveCostAfterPoints.toFixed(2)}`, sub: "After points value" },
                        ].map(item => (
                          <div key={item.label} className="p-3 bg-background rounded-lg border border-border text-center">
                            <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                            <p className="font-bold text-primary">{item.value}</p>
                            <p className="text-xs text-muted-foreground">{item.sub}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    {/* Free Night & Tier Progress */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-50/40 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-xl">
                        <p className="text-xs text-blue-600 dark:text-blue-400 mb-1 font-medium uppercase tracking-wide">Free Night Award</p>
                        <p className="text-2xl font-extrabold text-blue-700 dark:text-blue-300">~{result.pointsForFreeNight.toLocaleString()} pts</p>
                        <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">needed for a free {PROPERTY_CATEGORIES.find(p => p.value === result.propertyCategory)?.label.split(" ")[0]} night</p>
                        {result.nightsUntilFreeNight > 0 && (
                          <p className="text-xs text-muted-foreground mt-1">≈ {result.nightsUntilFreeNight} more nights at this rate</p>
                        )}
                      </div>
                      <div className="p-4 bg-purple-50/40 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-xl">
                        <p className="text-xs text-purple-600 dark:text-purple-400 mb-1 font-medium uppercase tracking-wide">Tier Status</p>
                        <p className="text-lg font-extrabold text-purple-700 dark:text-purple-300">{result.currentTierName}</p>
                        {result.nightsToNextTier > 0 ? (
                          <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">~{result.nightsToNextTier} more nights to <strong>{result.nextTierName}</strong></p>
                        ) : (
                          <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">🏆 Top tier achieved!</p>
                        )}
                      </div>
                    </div>

                    <Separator />

                    {/* Programme Info */}
                    <div className="p-3 bg-background rounded-lg border border-border text-sm">
                      <p className="text-xs text-muted-foreground mb-1">Points Expiry Policy</p>
                      <p className="font-medium">{result.chain.pointsExpiry}</p>
                    </div>

                    {/* Final Disclaimer */}
                    <div className="flex items-start gap-2 p-3 bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg text-xs text-amber-700 dark:text-amber-400">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        <strong>Estimated results only.</strong> Actual costs, taxes, service charges, and points may vary based on property, rate type, and programme rules. Always verify with your hotel before booking.
                      </span>
                    </div>

                    {/* PDF Export */}
                    <PdfExportButton
                      sections={pdfSections}
                      calculatorName="Hotel Cost Calculator"
                      calculatorType="hotel-cost"
                    />
                  </CardContent>
                </Card>
              )}

              {/* Share */}
              {result && (
                <ShareButtons
                  title="Check out my hotel cost estimate on Terbit — a free travel calculator!"
                  url="https://terbit-calculator.com/travel/hotel-cost"
                />
              )}

              <button
                onClick={() => setShowDisclaimer(true)}
                className="text-xs text-muted-foreground hover:text-primary underline block text-center w-full"
              >
                View full disclaimer
              </button>
            </>
          )}
        </div>
      </CalculatorLayout>
    </>
  );
}
