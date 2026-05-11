import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Search, FileText, TrendingUp, Truck, CheckCircle2,
  AlertTriangle, BarChart3, RefreshCw, Package, Globe,
  DollarSign, Shield, ArrowRight, MapPin, ChevronRight,
  Lightbulb, BookOpen, Calculator
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────
interface RoadmapStep {
  phase: number;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
  description: string;
  actions: string[];
  tlcRelevance?: string;
  tip?: string;
}

// ── Roadmap Data ───────────────────────────────────────────────────────────
const ROADMAP_STEPS: RoadmapStep[] = [
  {
    phase: 1,
    title: "Needs Identification",
    subtitle: "Define what you need to buy",
    icon: <Search className="w-6 h-6" />,
    color: "oklch(0.46 0.16 142)",
    description:
      "Every procurement journey begins with a clear, documented understanding of what the organisation needs. This phase establishes the specification, quantity, quality standards, and timeline that will guide all subsequent decisions.",
    actions: [
      "Define product specifications, quality standards, and required certifications",
      "Estimate quantity requirements and desired delivery schedule",
      "Identify any regulatory or compliance requirements for the destination market",
      "Obtain internal budget approval and establish target unit cost",
    ],
    tip: "The more precisely you define your requirements upfront, the more accurate your Total Landed Cost estimates will be at every subsequent stage.",
  },
  {
    phase: 2,
    title: "Market Research & Supplier Identification",
    subtitle: "Find and shortlist potential suppliers",
    icon: <Globe className="w-6 h-6" />,
    color: "oklch(0.50 0.16 142)",
    description:
      "With requirements defined, the next step is identifying suppliers who can meet them. This involves researching both local and international markets, evaluating supplier capabilities, and building a shortlist of credible candidates.",
    actions: [
      "Research domestic and international supplier markets",
      "Evaluate supplier certifications, production capacity, and track record",
      "Assess geopolitical and supply chain risk by country of origin",
      "Build a shortlist of 3–5 qualified suppliers for further evaluation",
    ],
    tlcRelevance:
      "Geographic location directly drives freight cost, transit time, customs duty rates, and currency risk — all major components of Total Landed Cost. A supplier in a nearby country may carry a higher unit price but a significantly lower TLC.",
    tip: "Always evaluate suppliers from multiple geographies before shortlisting. The lowest unit price rarely equals the lowest landed cost.",
  },
  {
    phase: 3,
    title: "Request for Quotation (RFQ)",
    subtitle: "Obtain comparable quotes from suppliers",
    icon: <FileText className="w-6 h-6" />,
    color: "oklch(0.54 0.15 142)",
    description:
      "An RFQ is a formal document sent to shortlisted suppliers requesting a detailed price quote based on your specifications. Standardising the RFQ format ensures you receive comparable responses that can be evaluated on equal terms.",
    actions: [
      "Issue a standardised RFQ document to all shortlisted suppliers",
      "Specify Incoterms (FOB, CIF, DDP, etc.) to define cost and risk transfer points",
      "Request itemised pricing: unit price, packaging, minimum order quantity (MOQ)",
      "Ask suppliers to declare country of origin and HS tariff codes",
      "Set a firm deadline for quote submission",
    ],
    tlcRelevance:
      "The Incoterm agreed in the RFQ determines which cost components fall on the buyer versus the supplier. For example, under FOB the buyer bears all freight and insurance costs, while under DDP the supplier covers all costs to the destination — dramatically changing the TLC calculation.",
    tip: "Always request quotes on the same Incoterm basis so comparisons are meaningful. FOB origin is a common standard for TLC analysis.",
  },
  {
    phase: 4,
    title: "Total Landed Cost Analysis",
    subtitle: "Calculate and compare the true cost of each supplier",
    icon: <Calculator className="w-6 h-6" />,
    color: "oklch(0.58 0.15 130)",
    description:
      "This is the most critical analytical step in the procurement process. Rather than comparing unit prices alone, TLC analysis adds all costs incurred from the supplier's facility to your warehouse — giving a true, like-for-like comparison across all suppliers regardless of geography.",
    actions: [
      "For each supplier, calculate: freight, insurance, customs duty, VAT/GST, brokerage, port handling, last-mile delivery",
      "Apply the correct customs duty rate using the product's HS code and destination country",
      "Account for currency exchange costs and payment terms (advance payment, LC, open account)",
      "Include a defect allowance based on supplier quality history",
      "Rank suppliers by Total Landed Cost Per Unit, not unit price",
    ],
    tlcRelevance:
      "This step IS the TLC calculation. Use the Terbit TLC Calculator to model each supplier's full cost profile side-by-side. The supplier comparison feature lets you evaluate up to three suppliers simultaneously with a visual cost breakdown.",
    tip: "A 5% difference in unit price can easily be reversed by a 3% duty rate difference or a higher freight cost. Always run the numbers before making a sourcing decision.",
  },
  {
    phase: 5,
    title: "Supplier Evaluation & Due Diligence",
    subtitle: "Verify capability, quality, and compliance",
    icon: <Shield className="w-6 h-6" />,
    color: "oklch(0.46 0.16 142)",
    description:
      "Before committing to a supplier, conduct thorough due diligence to verify that their capabilities, quality systems, and ethical standards meet your requirements. This protects against supply disruptions, quality failures, and reputational risk.",
    actions: [
      "Request and review quality management certifications (ISO 9001, etc.)",
      "Conduct factory audits — in person or via third-party audit firms",
      "Verify financial stability and production capacity",
      "Check references from existing customers",
      "Assess ESG (Environmental, Social, Governance) compliance",
      "Confirm export licensing and regulatory compliance in the origin country",
    ],
    tip: "A supplier with a slightly higher TLC but a strong quality track record often delivers better total value than a cheaper supplier with high defect rates.",
  },
  {
    phase: 6,
    title: "Negotiation",
    subtitle: "Secure the best terms across all cost dimensions",
    icon: <TrendingUp className="w-6 h-6" />,
    color: "oklch(0.50 0.16 142)",
    description:
      "Negotiation in procurement extends well beyond unit price. Armed with a detailed TLC analysis, buyers can negotiate on multiple levers simultaneously — including payment terms, Incoterms, packaging, minimum order quantities, and quality guarantees.",
    actions: [
      "Use TLC data to demonstrate the full cost impact of each negotiation lever",
      "Negotiate Incoterms to shift freight and insurance responsibility where advantageous",
      "Discuss volume discounts and long-term pricing agreements",
      "Negotiate payment terms to reduce financing costs (net 60/90 vs. advance payment)",
      "Agree on quality acceptance criteria, inspection rights, and defect remedies",
      "Document all agreed terms in a formal term sheet before contract drafting",
    ],
    tlcRelevance:
      "Every negotiation outcome directly changes the TLC. A shift from 30% advance payment to open account terms, for example, reduces your payment terms cost. Re-run the TLC Calculator after each negotiation round to quantify the impact.",
    tip: "Never negotiate on unit price alone. A supplier who reduces unit price by 2% but removes free-on-board freight may actually increase your TLC.",
  },
  {
    phase: 7,
    title: "Purchase Order & Contract",
    subtitle: "Formalise the agreement",
    icon: <FileText className="w-6 h-6" />,
    color: "oklch(0.54 0.15 142)",
    description:
      "Once terms are agreed, they must be formalised in a legally binding contract and purchase order. This documentation protects both parties and establishes the exact obligations, delivery schedule, and remedies for non-performance.",
    actions: [
      "Issue a formal Purchase Order referencing agreed unit price, quantity, and Incoterms",
      "Ensure the contract covers: delivery schedule, quality specifications, inspection rights",
      "Include force majeure, dispute resolution, and governing law clauses",
      "Specify packaging, labelling, and documentation requirements",
      "Confirm import/export documentation requirements (commercial invoice, packing list, COO, etc.)",
    ],
    tip: "Ensure the contract explicitly states the Incoterm and point of delivery. Ambiguity here is a common source of unexpected landed cost increases.",
  },
  {
    phase: 8,
    title: "Logistics & Shipment Management",
    subtitle: "Manage the physical movement of goods",
    icon: <Truck className="w-6 h-6" />,
    color: "oklch(0.58 0.15 130)",
    description:
      "With the order placed, the focus shifts to managing the physical supply chain — from production monitoring through to customs clearance and final delivery. Proactive logistics management prevents delays and unexpected cost overruns.",
    actions: [
      "Confirm production schedule and pre-shipment inspection date with supplier",
      "Book freight with your freight forwarder and confirm booking details",
      "Arrange cargo insurance for the shipment",
      "Prepare and verify all export and import documentation",
      "Track shipment in transit and manage any delays proactively",
      "Coordinate customs clearance with your broker at the destination port",
    ],
    tlcRelevance:
      "Actual freight costs, port handling charges, and storage fees incurred during this phase should be recorded and compared against your TLC estimate. Variance tracking improves the accuracy of future TLC calculations.",
  },
  {
    phase: 9,
    title: "Goods Receipt & Quality Inspection",
    subtitle: "Verify delivery against purchase order",
    icon: <CheckCircle2 className="w-6 h-6" />,
    color: "oklch(0.46 0.16 142)",
    description:
      "Upon arrival, goods must be inspected against the purchase order specifications before acceptance. This is the final quality gate before the goods enter your inventory and the supplier is paid in full.",
    actions: [
      "Conduct a quantity count against the purchase order",
      "Perform quality inspection per agreed acceptance criteria",
      "Document any shortages, damages, or quality non-conformances",
      "Issue a Goods Receipt Note (GRN) and update inventory records",
      "Initiate claims or supplier corrective action requests for any issues found",
    ],
    tip: "Actual defect rates observed here should feed back into your defect allowance assumptions in future TLC calculations for this supplier.",
  },
  {
    phase: 10,
    title: "Invoice Verification & Payment",
    subtitle: "Reconcile costs and release payment",
    icon: <DollarSign className="w-6 h-6" />,
    color: "oklch(0.50 0.16 142)",
    description:
      "Before releasing payment, all supplier invoices and third-party cost invoices (freight, brokerage, duties) should be verified against the purchase order and TLC estimate. This is also the point at which actual landed cost is finalised.",
    actions: [
      "Match supplier invoice against purchase order price and quantity",
      "Verify freight, brokerage, duty, and VAT invoices against estimates",
      "Calculate actual Total Landed Cost and compare to the original TLC estimate",
      "Approve and release payment per agreed terms",
      "Record actual costs in your procurement system for future reference",
    ],
    tlcRelevance:
      "Comparing actual TLC to estimated TLC reveals where your cost model was accurate and where it needs refinement. Over time, this feedback loop makes your TLC estimates increasingly precise.",
  },
  {
    phase: 11,
    title: "Supplier Performance Review",
    subtitle: "Evaluate and improve the supplier relationship",
    icon: <BarChart3 className="w-6 h-6" />,
    color: "oklch(0.54 0.15 142)",
    description:
      "Ongoing supplier performance management ensures that the value promised during negotiation is consistently delivered. Regular reviews build stronger supplier relationships and identify opportunities for continuous improvement.",
    actions: [
      "Score supplier on: on-time delivery, quality conformance, documentation accuracy, responsiveness",
      "Review actual TLC versus estimated TLC for each order",
      "Identify root causes of any cost overruns or quality issues",
      "Share performance feedback with the supplier and agree improvement actions",
      "Update your supplier scorecard and adjust future sourcing decisions accordingly",
    ],
    tip: "Track TLC variance over multiple orders. A supplier whose actual TLC consistently exceeds estimates is a hidden cost risk that may justify switching sources.",
  },
  {
    phase: 12,
    title: "Continuous Improvement & Optimisation",
    subtitle: "Refine your procurement strategy over time",
    icon: <RefreshCw className="w-6 h-6" />,
    color: "oklch(0.58 0.15 130)",
    description:
      "World-class procurement is a continuous improvement discipline. Each procurement cycle generates data that can be used to refine cost models, strengthen supplier relationships, reduce risk, and improve the accuracy of future TLC calculations.",
    actions: [
      "Update TLC cost assumptions based on actual data from completed orders",
      "Review freight rate benchmarks and renegotiate logistics contracts annually",
      "Monitor changes in customs duty rates, trade agreements, and tariff classifications",
      "Explore opportunities for supply chain consolidation, nearshoring, or dual-sourcing",
      "Invest in procurement technology to automate TLC calculations and supplier data",
    ],
    tlcRelevance:
      "As trade agreements evolve (e.g., preferential duty rates under FTAs), the TLC for existing suppliers can change significantly. Regular TLC reviews ensure your sourcing decisions remain optimal.",
  },
];

// ── Step Card ──────────────────────────────────────────────────────────────
function StepCard({ step, isLast }: { step: RoadmapStep; isLast: boolean }) {
  return (
    <div className="relative flex gap-5 md:gap-8">
      {/* Timeline connector */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shadow-lg flex-shrink-0 z-10"
          style={{ background: `linear-gradient(135deg, ${step.color}, oklch(0.60 0.15 130))` }}
        >
          {step.icon}
        </div>
        {!isLast && (
          <div className="w-0.5 flex-1 mt-2" style={{ background: "var(--border)", minHeight: "2rem" }} />
        )}
      </div>

      {/* Content */}
      <div className={`pb-10 flex-1 ${isLast ? "" : ""}`}>
        <div className="flex items-center gap-3 mb-1">
          <span
            className="text-xs font-bold px-2.5 py-0.5 rounded-full text-white"
            style={{ background: step.color }}
          >
            Phase {step.phase}
          </span>
        </div>
        <h3 className="text-xl font-bold text-foreground mb-1" style={{ fontFamily: "Poppins, sans-serif" }}>
          {step.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 font-medium">{step.subtitle}</p>
        <p className="text-foreground/80 text-sm leading-relaxed mb-4">{step.description}</p>

        {/* Actions */}
        <div className="rounded-xl border border-border bg-card p-4 mb-3">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Key Actions</p>
          <ul className="space-y-2">
            {step.actions.map((action, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/80">
                <ChevronRight className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                {action}
              </li>
            ))}
          </ul>
        </div>

        {/* TLC Relevance */}
        {step.tlcRelevance && (
          <div
            className="rounded-xl p-4 mb-3 border border-primary/20"
            style={{ background: "var(--terbit-gradient-soft)" }}
          >
            <div className="flex items-start gap-2.5">
              <Calculator className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">TLC Connection</p>
                <p className="text-sm text-foreground/80">{step.tlcRelevance}</p>
              </div>
            </div>
          </div>
        )}

        {/* Tip */}
        {step.tip && (
          <div className="rounded-xl p-4 border border-yellow-200 dark:border-yellow-900/40" style={{ background: "oklch(0.97 0.06 112 / 0.3)" }}>
            <div className="flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-foreground/80"><strong className="text-foreground">Pro tip:</strong> {step.tip}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function ProcurementRoadmap() {
  return (
    <Layout>
      <div className="container py-8 md:py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/procurement/tlc" className="hover:text-primary transition-colors">TLC Calculator</Link>
          <span>/</span>
          <span className="text-foreground font-medium">Procurement Roadmap</span>
        </div>

        {/* Hero */}
        <div className="rounded-2xl overflow-hidden mb-10">
          <div className="px-8 py-10 md:py-14 text-white relative" style={{ background: "var(--terbit-gradient-hero)" }}>
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="terbit-badge-yellow text-xs px-3 py-1 rounded-full font-bold">Procurement Guide</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black mb-4 leading-tight" style={{ fontFamily: "Poppins, sans-serif" }}>
                The Procurement Roadmap
              </h1>
              <p className="text-white/85 text-lg leading-relaxed mb-6">
                A complete, step-by-step guide to professional procurement — from needs identification through to continuous improvement — with Total Landed Cost integrated at every stage.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/procurement/tlc">
                  <Button className="gap-2 bg-white text-primary hover:bg-white/90 font-semibold">
                    <Calculator className="w-4 h-4" />
                    Open TLC Calculator
                  </Button>
                </Link>
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <MapPin className="w-4 h-4" />
                  12 phases · End-to-end guide
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { icon: <Search className="w-5 h-5" />, label: "Sourcing", desc: "Identify needs and find the right suppliers", phases: "1–2" },
            { icon: <BarChart3 className="w-5 h-5" />, label: "Analysis", desc: "RFQ, TLC calculation, and supplier evaluation", phases: "3–5" },
            { icon: <FileText className="w-5 h-5" />, label: "Contracting", desc: "Negotiate, formalise, and place the order", phases: "6–7" },
            { icon: <RefreshCw className="w-5 h-5" />, label: "Execution", desc: "Logistics, receipt, payment, and improvement", phases: "8–12" },
          ].map((card, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-5 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white mb-3" style={{ background: "var(--terbit-gradient)" }}>
                {card.icon}
              </div>
              <p className="font-bold text-foreground mb-1" style={{ fontFamily: "Poppins, sans-serif" }}>{card.label}</p>
              <p className="text-xs text-muted-foreground mb-2">{card.desc}</p>
              <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">Phases {card.phases}</span>
            </div>
          ))}
        </div>

        {/* Why TLC Banner */}
        <div className="rounded-2xl p-6 mb-10 border border-primary/20" style={{ background: "var(--terbit-gradient-soft)" }}>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0" style={{ background: "var(--terbit-gradient)" }}>
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-foreground mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
                Why Total Landed Cost is Central to This Roadmap
              </h2>
              <p className="text-sm text-foreground/80 leading-relaxed">
                Traditional procurement focuses on unit price as the primary decision metric. However, in global sourcing, the unit price represents only a fraction of the true cost of acquiring goods. Customs duties, freight, insurance, brokerage fees, warehousing, last-mile delivery, and risk provisions can add 20–60% or more to the unit price depending on the product category and origin country. This roadmap integrates TLC thinking at every phase — from supplier selection through to performance review — so that every procurement decision is made on the basis of true economic value rather than headline price.
              </p>
            </div>
          </div>
        </div>

        {/* Roadmap Steps */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
            The 12-Phase Procurement Roadmap
          </h2>
          <p className="text-muted-foreground mb-8">Follow these phases in sequence for a structured, professional procurement process.</p>

          <div className="space-y-0">
            {ROADMAP_STEPS.map((step, i) => (
              <StepCard key={step.phase} step={step} isLast={i === ROADMAP_STEPS.length - 1} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-2xl overflow-hidden">
          <div className="px-8 py-10 text-white text-center" style={{ background: "var(--terbit-gradient)" }}>
            <BookOpen className="w-10 h-10 mx-auto mb-4 opacity-80" />
            <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "Poppins, sans-serif" }}>
              Ready to Calculate Your Total Landed Cost?
            </h2>
            <p className="text-white/80 mb-6 max-w-xl mx-auto">
              Use the Terbit TLC Calculator to model your full procurement cost — single supplier or side-by-side comparison of up to three suppliers.
            </p>
            <Link href="/procurement/tlc">
              <Button className="gap-2 bg-white text-primary hover:bg-white/90 font-semibold px-8">
                <Calculator className="w-4 h-4" />
                Open TLC Calculator
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
