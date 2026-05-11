import Layout from "./Layout";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import PdfExportButton, { PdfSection } from "./PdfExportButton";
import SEOHead, { buildCalculatorSchema, buildBreadcrumbSchema } from "./SEOHead";
import { AdHorizontal } from "./AdSlot";

const BASE_URL = "https://terbit-calculator.com";

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface CalculatorLayoutProps {
  children: React.ReactNode;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  icon?: React.ReactNode;
  // SEO
  seoKeywords?: string;
  canonicalPath?: string;
  // PDF export props — when provided, the Export PDF button appears in the header
  pdfSections?: PdfSection[];
  calculatorType?: string;
}

export default function CalculatorLayout({
  children,
  title,
  description,
  breadcrumbs,
  icon,
  seoKeywords,
  canonicalPath = "/",
  pdfSections,
  calculatorType,
}: CalculatorLayoutProps) {
  const pageTitle = `${title} — Free Online Calculator`;
  const pageDesc = description
    ? `${description} Free, fast, and accurate. No sign-up required.`
    : `Use the free ${title} online. Fast, accurate results instantly.`;

  // Build JSON-LD schemas
  const calculatorSchema = buildCalculatorSchema(
    title,
    pageDesc,
    `${BASE_URL}${canonicalPath}`
  );

  const breadcrumbItems = [
    { name: "Home", url: BASE_URL },
    ...(breadcrumbs || []).map((b) => ({
      name: b.label,
      url: b.path ? `${BASE_URL}${b.path}` : `${BASE_URL}${canonicalPath}`,
    })),
    { name: title, url: `${BASE_URL}${canonicalPath}` },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems);

  const combinedJsonLd = {
    "@context": "https://schema.org",
    "@graph": [calculatorSchema, breadcrumbSchema],
  };

  return (
    <Layout>
      <SEOHead
        title={pageTitle}
        description={pageDesc}
        keywords={seoKeywords}
        canonicalPath={canonicalPath}
        jsonLd={combinedJsonLd}
      />

      {/* Top ad — horizontal leaderboard below nav */}
      <div className="container pt-4">
        <AdHorizontal className="mx-auto max-w-3xl" />
      </div>

      <div className="container py-6 md:py-10">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5" />
                {crumb.path ? (
                  <Link href={crumb.path} className="hover:text-foreground transition-colors">{crumb.label}</Link>
                ) : (
                  <span className="text-foreground font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              {icon && (
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0" style={{ background: "var(--terbit-gradient)" }}>
                  {icon}
                </div>
              )}
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>{title}</h1>
                {description && (
                  <p className="text-muted-foreground text-sm mt-1 max-w-2xl">{description}</p>
                )}
              </div>
            </div>
            {/* PDF Export button — only shown when pdfSections are provided */}
            {pdfSections && pdfSections.length > 0 && calculatorType && (
              <div className="flex-shrink-0">
                <PdfExportButton
                  calculatorName={title}
                  calculatorType={calculatorType}
                  sections={pdfSections}
                />
              </div>
            )}
          </div>
        </div>

        {children}

        {/* Bottom ad — between results and footer */}
        <div className="mt-10">
          <AdHorizontal />
        </div>
      </div>
    </Layout>
  );
}
