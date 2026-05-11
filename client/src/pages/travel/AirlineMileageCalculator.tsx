import { useState } from "react";
import { Plane, AlertTriangle, CheckCircle, Info, RotateCcw } from "lucide-react";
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
import { ALL_AIRLINES, REGIONS, FARE_CLASSES, HAUL_TYPES, POPULAR_ROUTES, type AirlineData } from "@/data/airlineData";
import { useHistory } from "@/contexts/HistoryContext";
import PdfExportButton, { PdfSection } from "@/components/PdfExportButton";
import ShareButtons from "@/components/ShareButtons";
import { useMemo } from "react";

const AIRLINE_DISCLAIMER_POINTS = [
  {
    heading: "Estimates Only",
    body: "All mileage calculations, points estimates, award redemption figures, tier qualification projections, and miles valuations provided by this calculator are ESTIMATES ONLY. They are based on publicly available information and standard formula approximations. They do not represent a guarantee of any kind.",
  },
  {
    heading: "No Guarantee of Accuracy",
    body: "Actual miles earned, points awarded, tier qualification requirements, and award availability may differ materially from the estimates shown. Results depend on factors including but not limited to: specific booking class codes (not just cabin class), fare conditions, promotional multipliers, partner airline rules, codeshare agreements, routing rules, and individual airline policy changes.",
  },
  {
    heading: "Not Financial or Travel Advice",
    body: "The information provided by this calculator does not constitute financial advice, travel advice, or any professional recommendation. You should not make booking, financial, or travel decisions based solely on the results of this calculator.",
  },
  {
    heading: "Airline Programme Changes",
    body: "Airline loyalty programmes frequently change their earning rates, award charts, tier requirements, and programme terms without notice. Terbit does not guarantee that the programme data used in this calculator is current or accurate at the time of your calculation.",
  },
  {
    heading: "Limitation of Liability",
    body: "Terbit, its directors, employees, agents, and affiliates shall not be liable for any loss, damage, cost, or expense (including but not limited to financial loss, missed tier qualification, or incorrect award redemption) arising directly or indirectly from your reliance on the estimates provided by this calculator. Your use of this calculator is entirely at your own risk.",
  },
  {
    heading: "Verify With Your Airline",
    body: "Always verify your actual miles balance, earning rates, award availability, and tier status directly with your airline's official website, mobile app, or customer service before making any booking or redemption decision.",
  },
  {
    heading: "Membership Number Privacy",
    body: "Your frequent flyer membership number entered in this calculator is stored locally in your browser session only. It is not transmitted to any third party, not stored on our servers, and is used solely to personalise your PDF report.",
  },
];

interface CalculationResult {
  airline: AirlineData;
  membershipNumber: string;
  fareClass: string;
  haulType: string;
  flightDistance: number;
  estimatedMilesEarned: number;
  estimatedMilesForAward: number;
  currentBalance: number;
  milesNeededForNextTier: number;
  nextTierName: string;
  currentTierName: string;
  milesValueUSD: number;
  milesValueMYR: number;
  co2KgPerPassenger: number;
  co2Equivalent: string;
}

export default function AirlineMileageCalculator() {
  const { addEntry } = useHistory();

  // Disclaimer gate
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  // Form state
  const [selectedRegion, setSelectedRegion] = useState("All Regions");
  const [selectedAirlineIata, setSelectedAirlineIata] = useState("");
  const [membershipNumber, setMembershipNumber] = useState("");
  const [fareClass, setFareClass] = useState("economy");
  const [haulType, setHaulType] = useState("mediumHaul");
  const [flightDistance, setFlightDistance] = useState("3000");
  const [currentMilesBalance, setCurrentMilesBalance] = useState("0");
  const [selectedRoute, setSelectedRoute] = useState("");

  // Results
  const [result, setResult] = useState<CalculationResult | null>(null);

  const filteredAirlines = useMemo(() => {
    if (selectedRegion === "All Regions") return ALL_AIRLINES;
    return ALL_AIRLINES.filter((a) => a.region === selectedRegion);
  }, [selectedRegion]);

  const selectedAirline = useMemo(
    () => ALL_AIRLINES.find((a) => a.iata === selectedAirlineIata) || null,
    [selectedAirlineIata]
  );

  const handleRoutePreset = (routeLabel: string) => {
    const route = POPULAR_ROUTES.find((r) => r.label === routeLabel);
    if (route) {
      setSelectedRoute(routeLabel);
      setFlightDistance(route.distance.toString());
      setHaulType(route.haul);
    }
  };

  const handleCalculate = () => {
    if (!selectedAirline) return;
    const distance = parseFloat(flightDistance) || 0;
    const balance = parseFloat(currentMilesBalance) || 0;
    const earningRate = selectedAirline.earningRates[fareClass as keyof typeof selectedAirline.earningRates] / 100;
    const estimatedMilesEarned = Math.round(distance * earningRate);
    const estimatedMilesForAward = selectedAirline.awardMiles[haulType as keyof typeof selectedAirline.awardMiles];
    const totalMilesAfterFlight = balance + estimatedMilesEarned;

    // Find current tier
    let currentTierIndex = 0;
    for (let i = selectedAirline.tiers.length - 1; i >= 0; i--) {
      if (totalMilesAfterFlight >= selectedAirline.tiers[i].milesRequired) {
        currentTierIndex = i;
        break;
      }
    }
    const currentTier = selectedAirline.tiers[currentTierIndex];
    const nextTier = selectedAirline.tiers[currentTierIndex + 1] || null;
    const milesNeededForNextTier = nextTier ? Math.max(0, nextTier.milesRequired - totalMilesAfterFlight) : 0;

    const milesValueUSD = (totalMilesAfterFlight * selectedAirline.mileCentsValue) / 100;
    const milesValueMYR = milesValueUSD * 4.7;

    // CO2 estimate per ICAO methodology (kg CO2 per passenger per km)
    const co2FactorByClass: Record<string, number> = { economy: 0.115, premiumEconomy: 0.195, business: 0.345, first: 0.575 };
    const co2Factor = co2FactorByClass[fareClass] ?? 0.115;
    const co2KgPerPassenger = Math.round(distance * co2Factor);
    let co2Equivalent = "";
    if (co2KgPerPassenger < 50) co2Equivalent = `≈ driving ${Math.round(co2KgPerPassenger * 4.7)} km by car`;
    else if (co2KgPerPassenger < 500) co2Equivalent = `≈ ${Math.round(co2KgPerPassenger / 21)} days of average household electricity`;
    else co2Equivalent = `≈ ${(co2KgPerPassenger / 1000).toFixed(1)} tonnes CO₂ — plant ~${Math.round(co2KgPerPassenger / 21)} trees to offset`;

    const calcResult: CalculationResult = {
      airline: selectedAirline,
      membershipNumber,
      fareClass,
      haulType,
      flightDistance: distance,
      estimatedMilesEarned,
      estimatedMilesForAward,
      currentBalance: balance,
      milesNeededForNextTier,
      nextTierName: nextTier?.name || "Top Tier Reached",
      currentTierName: currentTier.name,
      milesValueUSD,
      milesValueMYR,
      co2KgPerPassenger,
      co2Equivalent,
    };
    setResult(calcResult);

    addEntry({
      calculatorType: "travel",
      calculatorName: "Airline Mileage Calculator",
      inputs: { airline: selectedAirline.airline, programme: selectedAirline.programme, fareClass, haulType, flightDistance: distance, ...(membershipNumber ? { membershipNumber } : {}) },
      result: { estimatedMilesEarned, currentTier: currentTier.name, milesValueUSD: Math.round(milesValueUSD * 100) / 100 },
    });
  };

  const handleReset = () => {
    setResult(null);
    setSelectedAirlineIata("");
    setMembershipNumber("");
    setFareClass("economy");
    setHaulType("mediumHaul");
    setFlightDistance("3000");
    setCurrentMilesBalance("0");
    setSelectedRoute("");
  };

  const pdfSections: PdfSection[] = useMemo(() => {
    if (!result) return [];
    const sections: PdfSection[] = [
      {
        title: "Flight & Programme Details",
        rows: [
          { label: "Airline", value: `${result.airline.flag} ${result.airline.airline}` },
          { label: "Loyalty Programme", value: result.airline.programme },
          ...(result.membershipNumber ? [{ label: "Membership Number", value: result.membershipNumber }] : []),
          { label: "Fare Class", value: FARE_CLASSES.find(f => f.value === result.fareClass)?.label || result.fareClass },
          { label: "Flight Type", value: HAUL_TYPES.find(h => h.value === result.haulType)?.label || result.haulType },
          { label: "Flight Distance", value: `${result.flightDistance.toLocaleString()} km` },
          { label: "Current Miles Balance", value: `${result.currentBalance.toLocaleString()} miles` },
        ],
      },
      {
        title: "Estimated Results (Estimates Only)",
        rows: [
          { label: "Est. Miles Earned (This Flight)", value: `~${result.estimatedMilesEarned.toLocaleString()} miles` },
          { label: "Balance After Flight", value: `~${(result.currentBalance + result.estimatedMilesEarned).toLocaleString()} miles` },
          { label: "Current Tier", value: result.currentTierName },
          { label: result.milesNeededForNextTier > 0 ? `Miles to ${result.nextTierName}` : "Tier Status", value: result.milesNeededForNextTier > 0 ? `~${result.milesNeededForNextTier.toLocaleString()} miles` : "Top Tier Reached" },
          { label: `Award Redemption (${HAUL_TYPES.find(h => h.value === result.haulType)?.label})`, value: `~${result.estimatedMilesForAward.toLocaleString()} miles needed` },
          { label: "Est. Miles Value (USD)", value: `~$${result.milesValueUSD.toFixed(2)}` },
          { label: "Est. Miles Value (MYR)", value: `~RM${result.milesValueMYR.toFixed(2)}` },
          { label: "Miles Expiry Policy", value: result.airline.milesExpiry },
        ],
      },
      {
        title: "Disclaimer",
        rows: [
          { label: "Notice", value: "All figures are ESTIMATES ONLY. Actual miles may vary based on booking class, promotions, and partner rules. Always verify with your airline before making any booking or redemption decision." },
        ],
      },
    ];
    return sections;
  }, [result]);

  return (
    <>
      <SEOHead
        title="Airline Mileage Calculator — Terbit Calculator"
        description="Estimate airline miles earned, award redemption requirements, and tier progress for 50+ airlines worldwide including AirAsia, Malaysia Airlines, Emirates, British Airways, Delta, and more."
        canonicalPath="/travel/airline-mileage"
      />
      <CalculatorLayout
        title="Airline Mileage Calculator"
        description="Estimate miles earned, award redemption, and tier progress for 50+ airlines worldwide"
        icon={<Plane className="w-6 h-6" />}
        canonicalPath="/travel/airline-mileage"
      >
        {/* ── Disclaimer Gate ── */}
        {showDisclaimer && (
          <div className="max-w-3xl mx-auto mb-8">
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
                    <p className="text-sm text-muted-foreground">Please read carefully before using the Airline Mileage Calculator</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6 max-h-80 overflow-y-auto pr-2 text-sm text-foreground/80 border border-border rounded-lg p-4 bg-secondary/30">
                  {AIRLINE_DISCLAIMER_POINTS.map((point, idx) => (
                    <div key={idx}>
                      <p className="font-semibold text-foreground mb-1">{idx + 1}. {point.heading}</p>
                      <p className="leading-relaxed">{point.body}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 mb-5">
                  <Checkbox
                    id="disclaimer-accept"
                    checked={disclaimerAccepted}
                    onCheckedChange={(checked) => setDisclaimerAccepted(checked === true)}
                    className="mt-0.5 border-amber-500 data-[state=checked]:bg-amber-600 data-[state=checked]:border-amber-600"
                  />
                  <label htmlFor="disclaimer-accept" className="text-sm font-medium text-foreground cursor-pointer leading-relaxed">
                    I have read and understood the disclaimer above. I acknowledge that all results are estimates only, and I accept full responsibility for any decisions made based on the figures provided by this calculator. I agree that Terbit shall not be held liable for any loss or damage arising from my use of this calculator.
                  </label>
                </div>

                <Button
                  className="w-full gap-2"
                  size="lg"
                  disabled={!disclaimerAccepted}
                  onClick={() => setShowDisclaimer(false)}
                  style={disclaimerAccepted ? { background: "var(--terbit-gradient)" } : {}}
                >
                  <CheckCircle className="w-4 h-4" />
                  {disclaimerAccepted ? "Disclaimer Accepted — Proceed to Calculator" : "Please Accept the Disclaimer to Continue"}
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ── Calculator Form (shown after disclaimer accepted) ── */}
        {!showDisclaimer && (
          <div className="space-y-6">
            {/* Disclaimer reminder banner */}
            <div className="flex items-center gap-2 p-3 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg text-xs text-amber-700 dark:text-amber-400">
              <Info className="w-4 h-4 shrink-0" />
              <span>All results are <strong>estimates only</strong>. Actual miles may vary based on booking class, promotions, and partner rules. Always verify with your airline.</span>
            </div>

            {/* Popular Routes */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Quick Route Presets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_ROUTES.map((route) => (
                    <button
                      key={route.label}
                      onClick={() => handleRoutePreset(route.label)}
                      className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                        selectedRoute === route.label
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background border-border hover:border-primary hover:text-primary"
                      }`}
                    >
                      {route.label}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Main Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Flight & Programme Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Region + Airline */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Filter by Region</Label>
                    <Select value={selectedRegion} onValueChange={(v) => { setSelectedRegion(v); setSelectedAirlineIata(""); }}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Regions" />
                      </SelectTrigger>
                      <SelectContent>
                        {REGIONS.map((r) => (
                          <SelectItem key={r} value={r}>{r}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Airline & Loyalty Programme <span className="text-destructive">*</span></Label>
                    <Select value={selectedAirlineIata} onValueChange={setSelectedAirlineIata}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select airline..." />
                      </SelectTrigger>
                      <SelectContent className="max-h-64">
                        {filteredAirlines.map((a) => (
                          <SelectItem key={a.iata} value={a.iata}>
                            {a.flag} {a.airline} — {a.programme}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Membership Number */}
                {selectedAirline && (
                  <div className="space-y-2">
                    <Label htmlFor="membership">
                      Frequent Flyer / Membership Number
                      <span className="text-muted-foreground text-xs ml-2">(Optional — for PDF personalisation only)</span>
                    </Label>
                    <Input
                      id="membership"
                      placeholder={`e.g. ${selectedAirline.membershipFormat.example}`}
                      value={membershipNumber}
                      onChange={(e) => setMembershipNumber(e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">
                      Your membership number is stored locally in your browser only and is not shared with any third party.
                    </p>
                  </div>
                )}

                {/* Fare Class + Haul Type */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Fare Class</Label>
                    <Select value={fareClass} onValueChange={setFareClass}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {FARE_CLASSES.map((f) => (
                          <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Flight Duration</Label>
                    <Select value={haulType} onValueChange={setHaulType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {HAUL_TYPES.map((h) => (
                          <SelectItem key={h.value} value={h.value}>{h.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Distance + Balance */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="distance">Flight Distance (km)</Label>
                    <Input
                      id="distance"
                      type="number"
                      min="0"
                      value={flightDistance}
                      onChange={(e) => setFlightDistance(e.target.value)}
                      placeholder="e.g. 3000"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="balance">Current Miles Balance</Label>
                    <Input
                      id="balance"
                      type="number"
                      min="0"
                      value={currentMilesBalance}
                      onChange={(e) => setCurrentMilesBalance(e.target.value)}
                      placeholder="e.g. 25000"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleCalculate}
                  disabled={!selectedAirlineIata}
                  className="w-full"
                  size="lg"
                >
                  <Plane className="w-4 h-4 mr-2" />
                  Calculate Estimated Miles
                </Button>
              </CardContent>
            </Card>

            {/* ── Results Panel ── */}
            {result && (
              <Card className="border-primary/30 bg-primary/5">
                <CardHeader>
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-primary" />
                      Estimated Results
                      <Badge variant="outline" className="text-xs font-normal">Estimates Only</Badge>
                    </CardTitle>
                    <div className="flex gap-2">
                      {result && (
                        <PdfExportButton
                          calculatorName="Airline Mileage Calculator"
                          calculatorType="travel"
                          sections={pdfSections}
                        />
                      )}
                      <Button variant="outline" size="sm" onClick={handleReset}>
                        <RotateCcw className="w-4 h-4 mr-1" /> Reset
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5">
                  {/* Airline Header */}
                  <div className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border">
                    <span className="text-3xl">{result.airline.flag}</span>
                    <div>
                      <p className="font-bold text-foreground">{result.airline.airline}</p>
                      <p className="text-sm text-muted-foreground">{result.airline.programme}</p>
                      {result.membershipNumber && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Membership: <span className="font-mono font-medium text-foreground">{result.membershipNumber}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Key Metrics Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="p-3 bg-background rounded-lg border border-border text-center">
                      <p className="text-xs text-muted-foreground mb-1">Est. Miles Earned</p>
                      <p className="text-xl font-bold text-primary">~{result.estimatedMilesEarned.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">miles</p>
                    </div>
                    <div className="p-3 bg-background rounded-lg border border-border text-center">
                      <p className="text-xs text-muted-foreground mb-1">Balance After Flight</p>
                      <p className="text-xl font-bold text-foreground">~{(result.currentBalance + result.estimatedMilesEarned).toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">miles</p>
                    </div>
                    <div className="p-3 bg-background rounded-lg border border-border text-center">
                      <p className="text-xs text-muted-foreground mb-1">Award Redemption</p>
                      <p className="text-xl font-bold text-foreground">~{result.estimatedMilesForAward.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">miles needed</p>
                    </div>
                    <div className="p-3 bg-background rounded-lg border border-border text-center">
                      <p className="text-xs text-muted-foreground mb-1">Miles Value</p>
                      <p className="text-xl font-bold text-foreground">~${result.milesValueUSD.toFixed(0)}</p>
                      <p className="text-xs text-muted-foreground">≈ RM{result.milesValueMYR.toFixed(0)}</p>
                    </div>
                  </div>

                  <Separator />

                  {/* Tier Progress */}
                  <div>
                    <h3 className="font-semibold text-sm mb-3">Tier Status Progress</h3>
                    <div className="space-y-2">
                      {result.airline.tiers.map((tier, idx) => {
                        const totalAfter = result.currentBalance + result.estimatedMilesEarned;
                        const isCurrentTier = tier.name === result.currentTierName;
                        const isAchieved = totalAfter >= tier.milesRequired;
                        const nextTier = result.airline.tiers[idx + 1];
                        const progress = nextTier
                          ? Math.min(100, ((totalAfter - tier.milesRequired) / (nextTier.milesRequired - tier.milesRequired)) * 100)
                          : 100;

                        return (
                          <div key={tier.name} className={`p-3 rounded-lg border ${isCurrentTier ? "border-primary bg-primary/10" : isAchieved ? "border-green-500/30 bg-green-50/20 dark:bg-green-950/20" : "border-border bg-background"}`}>
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: tier.color }} />
                                <span className={`text-sm font-medium ${isCurrentTier ? "text-primary" : ""}`}>
                                  {tier.name}
                                  {isCurrentTier && <Badge className="ml-2 text-xs py-0" variant="default">Current</Badge>}
                                </span>
                              </div>
                              <span className="text-xs text-muted-foreground">{tier.milesRequired.toLocaleString()} miles</span>
                            </div>
                            {isCurrentTier && nextTier && (
                              <div className="mt-2">
                                <div className="w-full bg-muted rounded-full h-1.5">
                                  <div className="bg-primary h-1.5 rounded-full transition-all" style={{ width: `${progress}%` }} />
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                  ~{result.milesNeededForNextTier.toLocaleString()} more miles to <strong>{result.nextTierName}</strong>
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <Separator />

                  {/* Programme Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="p-3 bg-background rounded-lg border border-border">
                      <p className="text-xs text-muted-foreground mb-1">Miles Expiry Policy</p>
                      <p className="font-medium">{result.airline.milesExpiry}</p>
                    </div>
                    <div className="p-3 bg-background rounded-lg border border-border">
                      <p className="text-xs text-muted-foreground mb-1">Approx. Miles Value</p>
                      <p className="font-medium">~{result.airline.mileCentsValue}¢ USD per mile</p>
                    </div>
                  </div>

                  <Separator />

                  {/* CO2 Emissions Estimate */}
                  <div className="p-4 bg-green-50/40 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">🌱</span>
                      <h3 className="font-semibold text-sm text-green-800 dark:text-green-300">Estimated CO₂ Emissions</h3>
                    </div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-2xl font-extrabold text-green-700 dark:text-green-400">{result.co2KgPerPassenger.toLocaleString()} kg</span>
                      <span className="text-sm text-green-600 dark:text-green-500">CO₂ per passenger</span>
                    </div>
                    <p className="text-xs text-green-700 dark:text-green-400 mb-2">{result.co2Equivalent}</p>
                    <p className="text-xs text-muted-foreground">Based on ICAO methodology. Actual emissions vary by aircraft type, load factor, and routing. For informational purposes only.</p>
                  </div>

                  {/* Final Disclaimer */}
                  <div className="flex items-start gap-2 p-3 bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg text-xs text-amber-700 dark:text-amber-400">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      <strong>Estimated results only.</strong> Actual miles may vary based on booking class, promotions, and partner rules. Always verify with your airline before making any booking or redemption decision.
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Share Results */}
            {result && (
              <ShareButtons
                title="Check out my airline mileage estimate on Terbit — a free travel calculator!"
                url="https://terbit-calculator.com/travel/airline-mileage"
              />
            )}

            {/* Re-show disclaimer link */}
            <button
              onClick={() => setShowDisclaimer(true)}
              className="text-xs text-muted-foreground hover:text-primary underline block text-center w-full"
            >
              View full disclaimer
            </button>
          </div>
        )}
      </CalculatorLayout>
    </>
  );
}
