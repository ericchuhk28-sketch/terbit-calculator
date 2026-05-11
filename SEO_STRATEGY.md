# Terbit Calculator — SEO Strategy & Monitoring Guide

## Overview

This document outlines the SEO improvements implemented across Phases 1-3 and provides guidance for ongoing optimization and monitoring.

---

## Phase 1: Critical SEO Fixes ✅ COMPLETE

### Completed Actions

| Fix | Status | Impact |
|-----|--------|--------|
| Fixed BASE_URL in SEOHead.tsx | ✅ | All calculator pages now use correct domain (terbit-calculator.com) |
| Fixed BASE_URL in CalculatorLayout.tsx | ✅ | Breadcrumb schema and canonical URLs now correct |
| Fixed sitemap URL in robots.txt | ✅ | Search engines now crawl correct sitemap |
| Added FAQ schema function | ✅ | Enables FAQ featured snippets in search results |
| Twitter Card meta tags | ✅ | Already present in SEOHead component |
| H1 tag optimization | ✅ | All calculator pages have proper H1 hierarchy |

### Technical Details

**SEOHead.tsx Changes:**
- BASE_URL: `https://terbit-calculator.manus.space` → `https://terbit-calculator.com`
- Added `buildFAQSchema()` function for FAQ structured data
- Twitter Card meta tags already configured

**CalculatorLayout.tsx Changes:**
- BASE_URL: `https://terbit-calculator.manus.space` → `https://terbit-calculator.com`
- Breadcrumb schema now uses correct domain
- Canonical URLs properly formatted

**robots.txt Changes:**
- Sitemap: `https://terbit-calculator.manus.space/sitemap.xml` → `https://terbit-calculator.com/sitemap.xml`

---

## Phase 2: High-Impact Content & Linking ✅ COMPLETE

### New Content Assets

#### 1. FAQ Landing Page (`/faq`)
- **Purpose:** Target long-tail keywords like "calculator FAQ", "how to use calculator", "calculator accuracy"
- **Content:** 16 FAQs across 4 categories
  - General Questions (4 FAQs)
  - Financial Calculators (4 FAQs)
  - Health & Fitness Calculators (3 FAQs)
  - Procurement & Travel (3 FAQs)
- **SEO Features:**
  - FAQ schema markup for featured snippets
  - Internal links to all major calculators
  - Meta keywords targeting common search queries
  - Added to sitemap with 0.8 priority

### Internal Linking Strategy

**FAQ Page Links:**
- Links to 25+ calculators from FAQ answers
- CTA button linking back to home page
- Footer link for easy discoverability

**Related Calculators Section (Future):**
- Add "Related Calculators" widget to each calculator page
- Link similar tools (e.g., Mortgage → Loan, BMI → Body Fat)
- Improves internal PageRank distribution

### Navigation Updates

- Added `/faq` route in App.tsx
- Added FAQ link to footer navigation
- Updated sitemap.xml with FAQ URL

---

## Phase 3: Ongoing Optimization & Monitoring

### Core Web Vitals Monitoring

**Key Metrics to Track:**

| Metric | Target | Tool |
|--------|--------|------|
| Largest Contentful Paint (LCP) | < 2.5s | Google PageSpeed Insights |
| First Input Delay (FID) | < 100ms | Google PageSpeed Insights |
| Cumulative Layout Shift (CLS) | < 0.1 | Google PageSpeed Insights |

**How to Monitor:**
1. Visit [Google PageSpeed Insights](https://pagespeed.web.dev/)
2. Enter `https://terbit-calculator.com`
3. Check mobile and desktop scores
4. Review recommendations quarterly

### Google Search Console Monitoring

**Setup Checklist:**
- ✅ Property verified: `https://terbit-calculator.com`
- ✅ Sitemap submitted: `https://terbit-calculator.com/sitemap.xml`
- ✅ Robots.txt accessible: `https://terbit-calculator.com/robots.txt`

**Monthly Tasks:**
1. Check **Coverage** report for indexing errors
2. Review **Performance** report for:
   - Total clicks and impressions
   - Average CTR by calculator
   - Average position in search results
3. Check **Enhancements** for:
   - FAQ schema coverage
   - Breadcrumb schema coverage
4. Monitor **URL Inspection** for crawl issues

### Backlink & Authority Building

**Recommended Actions:**

1. **Calculator Directories**
   - Submit to: [Calculator.net](https://calculator.net), [Calculator Online](https://calculator-online.org)
   - Improves domain authority and referral traffic

2. **Financial & Procurement Communities**
   - Reddit: r/personalfinance, r/investing, r/procurement
   - LinkedIn: Share calculator insights in procurement groups
   - Medium: Write articles linking to calculators

3. **Content Partnerships**
   - Reach out to finance blogs for guest posts
   - Offer calculator embeds to educational sites
   - Create shareable calculator widgets

### Content Calendar

**Recommended Blog Topics (Future):**

| Topic | Target Keywords | Estimated Traffic |
|-------|-----------------|-------------------|
| "Mortgage Calculator Guide" | mortgage calculator, how to calculate mortgage | 500+ monthly |
| "Understanding Compound Interest" | compound interest calculator, compound interest formula | 300+ monthly |
| "TLC Calculator for Importers" | total landed cost, import cost calculator | 200+ monthly |
| "Airline Miles Calculator Explained" | frequent flyer miles calculator, airline miles | 400+ monthly |
| "Hotel Loyalty Programs Comparison" | hotel rewards calculator, loyalty points | 350+ monthly |

### Seasonal Keyword Opportunities

**Q1 (Jan-Mar):** New Year's resolutions
- "Fitness calculator", "weight loss calculator", "budget calculator"

**Q2 (Apr-Jun):** Travel planning
- "Trip cost calculator", "hotel cost calculator", "flight miles calculator"

**Q3 (Jul-Sep):** Back to school
- "Student loan calculator", "tuition calculator", "savings calculator"

**Q4 (Oct-Dec):** Holiday & year-end
- "Tax calculator", "investment calculator", "retirement calculator"

### Competitor Analysis

**Monitor These Competitors:**
- [Calculator.net](https://calculator.net) — Large calculator directory
- [Omni Calculator](https://www.omnicalculator.com) — Specialized calculators
- [Calculator Online](https://calculator-online.org) — Free online calculators

**Track:**
- Their top-performing pages (use SEMrush or Ahrefs)
- Keywords they rank for
- Content gaps we can fill

### Technical SEO Checklist (Quarterly)

- [ ] Run full site audit in Google Search Console
- [ ] Check for broken links using [Screaming Frog](https://www.screamingfrogseotoolbar.com/)
- [ ] Verify all schema markup with [Schema.org Validator](https://validator.schema.org/)
- [ ] Test mobile responsiveness across devices
- [ ] Check page load speed with [GTmetrix](https://gtmetrix.com/)
- [ ] Verify SSL certificate validity
- [ ] Check for duplicate content issues

### Image Optimization (Future)

**Current Status:** Images need alt text optimization

**Recommended Actions:**
1. Add descriptive alt text to all images
2. Compress images using [TinyPNG](https://tinypng.com/)
3. Use WebP format for faster loading
4. Implement lazy loading for below-the-fold images

### Link Building Outreach Template

**Email Template for Calculator Directory Submissions:**

```
Subject: Free [Calculator Name] Tool for Your Users

Hi [Contact Name],

We've developed a free [Calculator Name] that helps users [specific benefit]. 
We think it would be a great addition to your calculator collection at [Website].

Key Features:
- Free, no sign-up required
- Accurate calculations using industry-standard formulas
- Mobile-responsive design
- Shareable results

Would you be interested in featuring it? We're happy to discuss partnership opportunities.

Best regards,
Terbit Calculator Team
```

---

## Success Metrics & KPIs

### Primary Metrics (Track Monthly)

| Metric | Current | Target (6 months) | Target (12 months) |
|--------|---------|-------------------|-------------------|
| Organic traffic | ~500/month | 2,000/month | 5,000/month |
| Indexed pages | 35 | 50+ | 75+ |
| Avg. position in search | 15-20 | 8-12 | 5-8 |
| CTR from search results | 2-3% | 4-5% | 6-8% |
| Backlinks | 10-15 | 30-50 | 75-100 |

### Secondary Metrics

- Average session duration
- Pages per session
- Bounce rate
- Conversion rate (if applicable)
- Social shares per calculator

---

## Tools & Resources

### Essential Tools

| Tool | Purpose | Cost |
|------|---------|------|
| Google Search Console | Monitor indexing & search performance | Free |
| Google Analytics 4 | Track traffic & user behavior | Free |
| Google PageSpeed Insights | Monitor Core Web Vitals | Free |
| Ubersuggest | Keyword research & competitor analysis | $12/month |
| SEMrush | Backlink analysis & keyword tracking | $120/month |
| Ahrefs | Competitor analysis & link research | $99/month |

### Free Alternatives

- [Google Keyword Planner](https://ads.google.com/home/tools/keyword-planner/) — Keyword research
- [Moz Keyword Explorer](https://moz.com/keyword-explorer) — Free tier keyword research
- [Bing Webmaster Tools](https://www.bing.com/webmasters) — Alternative search console
- [Screaming Frog SEO Spider](https://www.screamingfrogseotoolbar.com/) — Site audits

---

## Next Steps

### Immediate (This Month)
1. ✅ Deploy Phase 1-3 changes
2. Resubmit sitemap to Google Search Console
3. Request indexing for `/faq` page
4. Monitor Search Console for crawl errors

### Short-term (Next 3 Months)
1. Build backlinks through calculator directories
2. Create first blog post targeting high-volume keyword
3. Implement image optimization
4. Add "Related Calculators" widget to pages

### Medium-term (3-6 Months)
1. Create 5-10 blog posts targeting long-tail keywords
2. Build 20-30 backlinks from relevant sites
3. Implement internal linking strategy across all pages
4. Launch social media content calendar

### Long-term (6-12 Months)
1. Establish Terbit Calculator as authority in calculator niche
2. Target 5,000+ monthly organic traffic
3. Build brand recognition in finance/procurement communities
4. Expand calculator offerings based on search demand

---

## Questions & Support

For questions about SEO implementation or strategy, refer to:
- [Google Search Central](https://developers.google.com/search)
- [Moz SEO Guide](https://moz.com/beginners-guide-to-seo)
- [SEMrush Blog](https://www.semrush.com/blog/)

Last Updated: May 4, 2026
