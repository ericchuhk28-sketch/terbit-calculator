import { useEffect } from "react";

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalPath?: string;
  jsonLd?: object;
  ogType?: "website" | "article";
}

const BASE_URL = "https://terbit-calculator.com";
const LOGO_URL = `${BASE_URL}/manus-storage/TerbitLogo16July2024_7237176b.png`;
const DEFAULT_TITLE = "Terbit Calculator — Free Online Calculators";
const DEFAULT_DESC =
  "Free online calculators for finance, health, math, procurement, and more. Mortgage, BMI, compound interest, total landed cost, age calculator and 20+ tools.";

function setMeta(name: string, content: string, isProperty = false) {
  const attr = isProperty ? "property" : "name";
  let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setJsonLd(id: string, data: object) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.id = id;
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export default function SEOHead({
  title,
  description,
  keywords,
  canonicalPath = "/",
  jsonLd,
  ogType = "website",
}: SEOHeadProps) {
  const fullTitle = title ? `${title} | Terbit Calculator` : DEFAULT_TITLE;
  const desc = description || DEFAULT_DESC;
  const canonical = `${BASE_URL}${canonicalPath}`;

  useEffect(() => {
    // Basic meta
    document.title = fullTitle;
    setMeta("description", desc);
    if (keywords) setMeta("keywords", keywords);
    setMeta("robots", "index, follow");
    setMeta("author", "Terbit");

    // Canonical
    setLink("canonical", canonical);

    // Open Graph
    setMeta("og:type", ogType, true);
    setMeta("og:title", fullTitle, true);
    setMeta("og:description", desc, true);
    setMeta("og:url", canonical, true);
    setMeta("og:image", LOGO_URL, true);
    setMeta("og:site_name", "Terbit Calculator", true);
    setMeta("og:locale", "en_US", true);

    // Twitter Card
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", fullTitle);
    setMeta("twitter:description", desc);
    setMeta("twitter:image", LOGO_URL);

    // JSON-LD
    if (jsonLd) {
      setJsonLd("page-jsonld", jsonLd);
    }
  }, [fullTitle, desc, keywords, canonical, ogType, jsonLd]);

  return null;
}

// ── Pre-built JSON-LD schemas ─────────────────────────────────────────────

export function buildCalculatorSchema(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    provider: {
      "@type": "Organization",
      name: "Terbit",
      url: BASE_URL,
      logo: LOGO_URL,
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Terbit",
    url: BASE_URL,
    logo: LOGO_URL,
    description:
      "Terbit provides free, accurate online calculators for finance, health, math, procurement, and more.",
    sameAs: ["https://www.terbit-my.com"],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Terbit Calculator",
    url: BASE_URL,
    description: DEFAULT_DESC,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE_URL}/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(faq => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
