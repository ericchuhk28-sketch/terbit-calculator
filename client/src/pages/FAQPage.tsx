import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Layout from "@/components/Layout";
import SEOHead, { buildFAQSchema } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { AdHorizontal } from "@/components/AdSlot";
import { Link } from "wouter";

const FAQ_SECTIONS = [
  {
    category: "General Questions",
    faqs: [
      {
        question: "What is Terbit Calculator?",
        answer: "Terbit Calculator is a free online platform offering 25+ accurate calculators for finance, health, math, procurement, and travel. All calculators are free to use with no sign-up required."
      },
      {
        question: "Do I need to create an account to use the calculators?",
        answer: "No, all calculators on Terbit are completely free and require no account creation or login."
      },
      {
        question: "Are the calculator results accurate?",
        answer: "Yes, all calculators use industry-standard formulas and real-time data (where applicable). However, results are estimates and should not be used as sole basis for financial or health decisions. Always consult professionals for important decisions."
      },
      {
        question: "Can I use Terbit Calculator on mobile devices?",
        answer: "Yes, Terbit Calculator is fully responsive and works on all devices including smartphones, tablets, and desktops."
      }
    ]
  },
  {
    category: "Financial Calculators",
    faqs: [
      {
        question: "How accurate is the Mortgage Calculator?",
        answer: "The Mortgage Calculator uses the standard amortization formula and provides accurate monthly payment estimates. However, actual payments may vary based on lender fees, insurance, taxes, and other factors not included in the calculation."
      },
      {
        question: "What does the Compound Interest Calculator show?",
        answer: "It calculates how your investment grows over time with compound interest. You can adjust the principal, annual rate, time period, and compounding frequency to see different scenarios."
      },
      {
        question: "How do I use the Foreign Exchange Calculator?",
        answer: "Enter an amount in the source currency, select the target currency, and the calculator will show the live exchange rate and converted amount. Rates are updated regularly from real-time sources."
      },
      {
        question: "Is the Salary Calculator suitable for all countries?",
        answer: "The Salary Calculator provides general gross-to-net calculations. Tax rates vary significantly by country and region. For accurate tax calculations, consult your local tax authority or a tax professional."
      }
    ]
  },
  {
    category: "Health & Fitness Calculators",
    faqs: [
      {
        question: "How is BMI calculated?",
        answer: "BMI (Body Mass Index) is calculated as weight (kg) divided by height (m) squared. The calculator supports both metric and imperial units."
      },
      {
        question: "What does the Calorie Calculator estimate?",
        answer: "It calculates your Total Daily Energy Expenditure (TDEE) based on your age, gender, height, weight, and activity level. This helps determine how many calories you need daily."
      },
      {
        question: "Is the Body Fat Calculator accurate?",
        answer: "The Body Fat Calculator uses the Navy method, which is reasonably accurate for most people. However, it's an estimate and may vary based on individual factors. DEXA scans provide more precise measurements."
      }
    ]
  },
  {
    category: "Procurement & Travel",
    faqs: [
      {
        question: "What is the Total Landed Cost (TLC) Calculator?",
        answer: "The TLC Calculator helps procurement professionals calculate the true cost of importing goods, including product cost, freight, duties, taxes, insurance, and other charges from origin to destination."
      },
      {
        question: "How does the Airline Mileage Calculator work?",
        answer: "It estimates how many frequent flyer miles you'll earn on a flight based on the airline, distance, and your membership tier. It also shows award redemption costs and tier progress."
      },
      {
        question: "What does the Hotel Cost Calculator include?",
        answer: "It calculates total hotel stay costs including room rate, taxes, service charges, and estimates loyalty points earned. It covers 14 major hotel loyalty programmes worldwide."
      }
    ]
  }
];

const FAQ_SCHEMA_DATA = FAQ_SECTIONS.flatMap(section =>
  section.faqs.map(faq => ({
    question: faq.question,
    answer: faq.answer
  }))
);

export default function FAQPage() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <Layout>
      <SEOHead
        title="Frequently Asked Questions — Terbit Calculator"
        description="Common questions about Terbit Calculator, how to use our calculators, accuracy, and features. Get answers about financial, health, math, and procurement tools."
        keywords="calculator FAQ, how to use calculator, calculator accuracy, online calculator questions, financial calculator help, health calculator help"
        canonicalPath="/faq"
        jsonLd={buildFAQSchema(FAQ_SCHEMA_DATA)}
      />

      <div className="container py-12 md:py-16">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
            Frequently Asked Questions
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find answers to common questions about Terbit Calculator, how to use our tools, and what to expect from the results.
          </p>
        </div>

        {/* Ad */}
        <div className="mb-12">
          <AdHorizontal className="mx-auto" />
        </div>

        {/* FAQ Sections */}
        <div className="max-w-3xl mx-auto space-y-8">
          {FAQ_SECTIONS.map((section, sectionIdx) => (
            <div key={sectionIdx}>
              <h2 className="text-2xl font-bold mb-4 text-foreground">{section.category}</h2>
              <div className="space-y-3">
                {section.faqs.map((faq, faqIdx) => {
                  const globalIdx = FAQ_SECTIONS.slice(0, sectionIdx).reduce((sum, s) => sum + s.faqs.length, 0) + faqIdx;
                  const isExpanded = expandedIndex === globalIdx;

                  return (
                    <div key={faqIdx} className="border border-border rounded-lg overflow-hidden">
                      <button
                        onClick={() => setExpandedIndex(isExpanded ? null : globalIdx)}
                        className="w-full px-6 py-4 flex items-center justify-between hover:bg-accent/50 transition-colors text-left"
                      >
                        <span className="font-semibold text-foreground">{faq.question}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-muted-foreground transition-transform flex-shrink-0 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isExpanded && (
                        <div className="px-6 py-4 bg-secondary/30 border-t border-border">
                          <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 p-8 bg-accent/10 rounded-xl border border-border text-center">
          <h3 className="text-xl font-bold mb-3">Ready to calculate?</h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Explore our collection of free calculators for finance, health, math, procurement, and travel.
          </p>
          <Link href="/">
            <Button size="lg">Browse All Calculators</Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
