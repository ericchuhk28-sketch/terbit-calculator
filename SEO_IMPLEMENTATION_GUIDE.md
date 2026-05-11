# Terbit Calculator - SEO Implementation Guide
## Phase 2-3: Metadata & Schema Integration

**Last Updated:** May 11, 2026  
**Status:** Ready for Implementation  
**Estimated Time:** 2-3 hours  

---

## Overview

This guide provides step-by-step instructions to integrate the SEO metadata library and JSON-LD schemas into terbit-calculator.com. This will improve search rankings, enable rich snippets, and increase click-through rates.

---

## Phase 2: SEO Metadata Integration

### Step 1: Update SEOHead Component

**File:** `client/src/components/SEOHead.tsx`

Replace the current SEOHead component with this enhanced version:

```typescript
import React from 'react';
import { getCalculatorMetadata } from '../lib/seo-metadata';

interface SEOHeadProps {
  calculatorId?: string;
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  canonicalUrl?: string;
}

export function SEOHead({
  calculatorId,
  title,
  description,
  keywords = [],
  ogImage,
  canonicalUrl,
}: SEOHeadProps) {
  let metadata = null;

  if (calculatorId) {
    metadata = getCalculatorMetadata(calculatorId);
  }

  const finalTitle = title || metadata?.title || 'Terbit Calculator';
  const finalDescription = description || metadata?.description || 'Free online calculators';
  const finalKeywords = keywords.length > 0 ? keywords : metadata?.keywords || [];
  const finalOgImage = ogImage || metadata?.ogImage || 'https://terbit-calculator.com/og-default.png';
  const finalCanonical = canonicalUrl || (metadata ? `https://terbit-calculator.com${metadata.path}` : 'https://terbit-calculator.com');

  return (
    <>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      <meta name="keywords" content={finalKeywords.join(', ')} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="author" content="Terbit Calculator" />

      {/* Open Graph Tags */}
      <meta property="og:title" content={metadata?.ogTitle || finalTitle} />
      <meta property="og:description" content={metadata?.ogDescription || finalDescription} />
      <meta property="og:image" content={finalOgImage} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={finalCanonical} />
      <meta property="og:site_name" content="Terbit Calculator" />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metadata?.twitterTitle || finalTitle} />
      <meta name="twitter:description" content={metadata?.twitterDescription || finalDescription} />
      <meta name="twitter:image" content={finalOgImage} />
      <meta name="twitter:site" content="@terbitcalculator" />

      {/* Canonical URL */}
      <link rel="canonical" href={finalCanonical} />

      {/* Additional SEO Tags */}
      <link rel="alternate" hrefLang="en" href={finalCanonical} />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    </>
  );
}
```

### Step 2: Update Calculator Pages

**File:** `client/src/pages/[category]/[CalculatorName].tsx`

Add SEOHead to each calculator page:

```typescript
import { SEOHead } from '../../components/SEOHead';
import { getCalculatorMetadata } from '../../lib/seo-metadata';

export function MortgageCalculator() {
  const metadata = getCalculatorMetadata('mortgage');

  return (
    <>
      <SEOHead calculatorId="mortgage" />
      {/* Rest of component */}
    </>
  );
}
```

### Step 3: Create Metadata Configuration File

**File:** `client/src/lib/seo-metadata.ts`

Copy the content from `SEO_METADATA_LIBRARY.ts` into this file.

---

## Phase 3: JSON-LD Schema Integration

### Step 1: Create Schema Component

**File:** `client/src/components/SchemaMarkup.tsx`

```typescript
import React from 'react';
import { SchemaMarkup, schemaToScriptTag } from '../lib/seo-schema';

interface SchemaMarkupProps {
  schema: SchemaMarkup | SchemaMarkup[];
}

export function SchemaMarkup({ schema }: SchemaMarkupProps) {
  const isArray = Array.isArray(schema);
  const schemas = isArray ? schema : [schema];

  const schemaJson = schemas.length === 1
    ? JSON.stringify(schemas[0])
    : JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': schemas,
      });

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: schemaJson }}
    />
  );
}
```

### Step 2: Create Schema Generator File

**File:** `client/src/lib/seo-schema.ts`

Copy the content from `SEO_SCHEMA_GENERATOR.ts` into this file.

### Step 3: Add Schemas to Calculator Pages

**File:** `client/src/pages/[category]/[CalculatorName].tsx`

```typescript
import { SchemaMarkup } from '../../components/SchemaMarkup';
import {
  generateCalculatorPageSchemaPackage,
  generateToolSchema,
  generateBreadcrumbSchema,
} from '../../lib/seo-schema';

export function MortgageCalculator() {
  const breadcrumbs = [
    { name: 'Home', url: 'https://terbit-calculator.com' },
    { name: 'Financial', url: 'https://terbit-calculator.com/financial' },
    { name: 'Mortgage Calculator', url: 'https://terbit-calculator.com/financial/mortgage' },
  ];

  const schemas = [
    generateToolSchema(
      'Mortgage Calculator',
      'Calculate monthly mortgage payments and create amortization schedules',
      'https://terbit-calculator.com/financial/mortgage',
      'Financial'
    ),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <SEOHead calculatorId="mortgage" />
      <SchemaMarkup schema={schemas} />
      {/* Rest of component */}
    </>
  );
}
```

### Step 4: Add Schema to Homepage

**File:** `client/src/pages/Home.tsx`

```typescript
import { SchemaMarkup } from '../components/SchemaMarkup';
import { generateHomepageSchemaPackage } from '../lib/seo-schema';

export function Home() {
  return (
    <>
      <SEOHead />
      <SchemaMarkup schema={generateHomepageSchemaPackage()} />
      {/* Rest of component */}
    </>
  );
}
```

### Step 5: Add Schema to FAQ Page

**File:** `client/src/pages/FAQ.tsx`

```typescript
import { SchemaMarkup } from '../components/SchemaMarkup';
import { generateFAQPageSchemaPackage } from '../lib/seo-schema';

const faqs = [
  {
    question: 'How accurate is the mortgage calculator?',
    answer: 'Our calculator uses standard mortgage formulas and is accurate to the cent...',
  },
  // ... more FAQs
];

export function FAQ() {
  return (
    <>
      <SEOHead title="FAQ - Terbit Calculator" />
      <SchemaMarkup schema={generateFAQPageSchemaPackage(faqs)} />
      {/* Rest of component */}
    </>
  );
}
```

---

## Phase 4: Sitemap & Robots.txt Enhancement

### Step 1: Update Sitemap

**File:** `public/sitemap.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  
  <!-- Homepage -->
  <url>
    <loc>https://terbit-calculator.com/</loc>
    <lastmod>2026-05-11</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>

  <!-- Financial Calculators -->
  <url>
    <loc>https://terbit-calculator.com/financial/mortgage</loc>
    <lastmod>2026-05-11</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://terbit-calculator.com/financial/loan</loc>
    <lastmod>2026-05-11</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <!-- ... repeat for all 26 calculators -->

  <!-- FAQ Page -->
  <url>
    <loc>https://terbit-calculator.com/faq</loc>
    <lastmod>2026-05-11</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- Static Pages -->
  <url>
    <loc>https://terbit-calculator.com/privacy</loc>
    <lastmod>2026-05-11</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://terbit-calculator.com/terms</loc>
    <lastmod>2026-05-11</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://terbit-calculator.com/about</loc>
    <lastmod>2026-05-11</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.6</priority>
  </url>

</urlset>
```

### Step 2: Update Robots.txt

**File:** `public/robots.txt`

```
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Disallow: /private/

Sitemap: https://terbit-calculator.com/sitemap.xml

# Crawl delay for search engines (in seconds)
Crawl-delay: 1

# Specific rules for Googlebot
User-agent: Googlebot
Allow: /
Crawl-delay: 0
```

---

## Phase 5: Hreflang Tags for Multi-Language Support

### Step 1: Add Hreflang Support to SEOHead

**File:** `client/src/components/SEOHead.tsx`

```typescript
interface SEOHeadProps {
  // ... existing props
  hreflangs?: Array<{ lang: string; url: string }>;
}

export function SEOHead({
  // ... existing params
  hreflangs = [],
}: SEOHeadProps) {
  return (
    <>
      {/* ... existing meta tags */}
      
      {/* Hreflang Tags */}
      {hreflangs.map(({ lang, url }) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={url} />
      ))}
    </>
  );
}
```

### Step 2: Add Language Variants

**File:** `client/src/lib/language-config.ts`

```typescript
export const LANGUAGE_VARIANTS = {
  en: 'https://terbit-calculator.com',
  ms: 'https://ms.terbit-calculator.com',
  es: 'https://es.terbit-calculator.com',
  pt: 'https://pt.terbit-calculator.com',
  ar: 'https://ar.terbit-calculator.com',
  zh: 'https://zh.terbit-calculator.com',
  ja: 'https://ja.terbit-calculator.com',
  ko: 'https://ko.terbit-calculator.com',
  th: 'https://th.terbit-calculator.com',
};

export function getHreflangs(path: string) {
  return Object.entries(LANGUAGE_VARIANTS).map(([lang, baseUrl]) => ({
    lang,
    url: `${baseUrl}${path}`,
  }));
}
```

### Step 3: Use Hreflangs in Calculator Pages

```typescript
import { getHreflangs } from '../../lib/language-config';

export function MortgageCalculator() {
  const hreflangs = getHreflangs('/financial/mortgage');

  return (
    <>
      <SEOHead calculatorId="mortgage" hreflangs={hreflangs} />
      {/* Rest of component */}
    </>
  );
}
```

---

## Phase 6: Internal Linking Strategy

### Step 1: Create Related Calculators Widget

**File:** `client/src/components/RelatedCalculators.tsx`

```typescript
import { Link } from 'wouter';
import { getRelatedCalculators } from '../lib/seo-metadata';

interface RelatedCalculatorsProps {
  calculatorId: string;
}

export function RelatedCalculators({ calculatorId }: RelatedCalculatorsProps) {
  const related = getRelatedCalculators(calculatorId);

  if (related.length === 0) return null;

  return (
    <section className="mt-12 pt-8 border-t">
      <h2 className="text-2xl font-bold mb-6">Related Calculators</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {related.map(calc => (
          <Link key={calc.path} href={calc.path}>
            <a className="p-4 border rounded-lg hover:shadow-lg transition">
              <h3 className="font-semibold">{calc.title}</h3>
              <p className="text-sm text-gray-600 mt-2">{calc.description}</p>
            </a>
          </Link>
        ))}
      </div>
    </section>
  );
}
```

### Step 2: Add to Calculator Pages

```typescript
import { RelatedCalculators } from '../../components/RelatedCalculators';

export function MortgageCalculator() {
  return (
    <>
      {/* Calculator content */}
      <RelatedCalculators calculatorId="mortgage" />
    </>
  );
}
```

---

## Testing & Verification

### Step 1: Validate Schema Markup

1. Visit [Schema.org Validator](https://validator.schema.org/)
2. Enter your calculator URL
3. Verify all schema markup is valid

### Step 2: Test Rich Snippets

1. Visit [Google Rich Results Test](https://search.google.com/test/rich-results)
2. Enter calculator URL
3. Verify rich snippets are detected

### Step 3: Check Mobile Usability

1. Visit [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
2. Enter calculator URL
3. Verify mobile optimization

### Step 4: Analyze Performance

1. Visit [Google PageSpeed Insights](https://pagespeed.web.dev/)
2. Enter calculator URL
3. Check Core Web Vitals scores

---

## Deployment Checklist

- [ ] SEOHead component updated with metadata support
- [ ] SEO metadata library integrated (`seo-metadata.ts`)
- [ ] JSON-LD schema generator integrated (`seo-schema.ts`)
- [ ] SchemaMarkup component created
- [ ] All 26 calculator pages updated with SEOHead and SchemaMarkup
- [ ] Homepage updated with schema
- [ ] FAQ page updated with schema
- [ ] Sitemap.xml updated with all calculator URLs
- [ ] Robots.txt optimized
- [ ] Hreflang tags added for multi-language support
- [ ] Related calculators widget implemented
- [ ] Schema markup validated
- [ ] Rich snippets tested
- [ ] Mobile usability verified
- [ ] Performance optimized

---

## Monitoring & Maintenance

### Monthly Tasks

1. Check Google Search Console for indexing errors
2. Monitor search performance metrics
3. Verify schema markup is still valid
4. Check for broken internal links

### Quarterly Tasks

1. Update metadata based on search trends
2. Add new calculator pages to sitemap
3. Review and update related calculators
4. Analyze competitor SEO strategies

### Annual Tasks

1. Conduct full SEO audit
2. Update all schema markup
3. Review and refresh all calculator content
4. Plan content expansion

---

## Support & Resources

- [Google Search Central](https://developers.google.com/search)
- [Schema.org Documentation](https://schema.org/)
- [Moz SEO Guide](https://moz.com/beginners-guide-to-seo)
- [SEMrush Blog](https://www.semrush.com/blog/)

---

**Next Steps:**
1. Implement all changes from this guide
2. Test and validate all schema markup
3. Submit updated sitemap to Google Search Console
4. Monitor search performance over next 30 days
5. Proceed with Phase 7: Advanced SEO optimization

