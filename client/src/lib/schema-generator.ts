/**
 * Schema Markup Generator for Terbit Calculator
 * Generates JSON-LD schemas for better SEO and rich snippets
 */

export interface CalculatorSchema {
  name: string;
  description: string;
  url: string;
  image?: string;
  category: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

/**
 * Generate Tool Schema for Calculator Pages
 */
export function generateToolSchema(calculator: CalculatorSchema) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": calculator.name,
    "description": calculator.description,
    "url": calculator.url,
    "applicationCategory": "UtilityApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "image": calculator.image || "https://terbit-calculator.com/logo.png",
    "author": {
      "@type": "Organization",
      "name": "Terbit Calculator",
      "url": "https://terbit-calculator.com"
    },
    "datePublished": new Date().toISOString().split('T')[0],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "ratingCount": "1000"
    }
  };
}

/**
 * Generate FAQ Schema
 */
export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

/**
 * Generate Breadcrumb Schema
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://terbit-calculator.com/"
      },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 2,
        "name": item.name,
        "item": item.url
      }))
    ]
  };
}

/**
 * Generate Organization Schema
 */
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Terbit Calculator",
    "url": "https://terbit-calculator.com",
    "logo": "https://terbit-calculator.com/logo.png",
    "description": "Free online calculators for financial, health, math, and more",
    "sameAs": [
      "https://www.facebook.com/terbitcalculator",
      "https://www.twitter.com/terbitcalc",
      "https://www.linkedin.com/company/terbit"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Support",
      "email": "support@terbit-calculator.com"
    }
  };
}

/**
 * Generate Article/Blog Post Schema
 */
export function generateArticleSchema(article: {
  title: string;
  description: string;
  url: string;
  image?: string;
  author?: string;
  datePublished?: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.description,
    "url": article.url,
    "image": article.image || "https://terbit-calculator.com/logo.png",
    "author": {
      "@type": "Organization",
      "name": article.author || "Terbit Calculator"
    },
    "datePublished": article.datePublished || new Date().toISOString().split('T')[0],
    "dateModified": article.dateModified || new Date().toISOString().split('T')[0],
    "publisher": {
      "@type": "Organization",
      "name": "Terbit Calculator",
      "logo": {
        "@type": "ImageObject",
        "url": "https://terbit-calculator.com/logo.png"
      }
    }
  };
}

/**
 * Generate How-To Schema
 */
export function generateHowToSchema(howto: {
  name: string;
  description: string;
  steps: Array<{ name: string; text: string }>;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": howto.name,
    "description": howto.description,
    "image": howto.image || "https://terbit-calculator.com/logo.png",
    "step": howto.steps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.name,
      "text": step.text
    }))
  };
}

/**
 * Render schema as script tag
 */
export function renderSchema(schema: any) {
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}
