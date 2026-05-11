# Terbit Calculator - Phase 7: Testing & Verification Guide
## Comprehensive SEO Validation & Quality Assurance

**Last Updated:** May 11, 2026  
**Status:** Ready for Implementation  
**Estimated Time:** 6-8 hours  

---

## Overview

This guide provides step-by-step procedures to test, validate, and verify all SEO implementations for terbit-calculator.com.

---

## Phase 7A: Schema Markup Validation

### Step 1: Validate JSON-LD Schema

**Tool:** [Schema.org Validator](https://validator.schema.org/)

For each calculator page:
1. Visit the validator
2. Enter calculator URL (e.g., `https://terbit-calculator.com/financial/mortgage`)
3. Check for errors and warnings
4. Verify these schemas are present:
   - ✅ Tool schema
   - ✅ BreadcrumbList schema
   - ✅ Organization schema
   - ✅ WebSite schema

**Expected Results:**
- No errors
- All schemas recognized
- Proper nesting and properties

### Step 2: Test Rich Snippets

**Tool:** [Google Rich Results Test](https://search.google.com/test/rich-results)

For each calculator page:
1. Enter URL
2. Wait for results
3. Verify rich snippets are detected:
   - ✅ Breadcrumb snippets
   - ✅ Tool/Calculator snippets
   - ✅ FAQ snippets (if applicable)

**Expected Results:**
- "Rich results found" message
- All relevant snippets detected
- No errors or warnings

### Step 3: Validate FAQ Schema

**Tool:** [Google Rich Results Test](https://search.google.com/test/rich-results)

For FAQ page:
1. Enter `https://terbit-calculator.com/faq`
2. Verify FAQ schema is detected
3. Check all Q&A pairs are recognized

**Expected Results:**
- FAQ rich results detected
- All questions and answers shown
- Proper formatting

---

## Phase 7B: Meta Tags & Metadata Validation

### Step 1: Check Meta Tags

**Tool:** Browser DevTools or [Meta Tags Checker](https://www.seobility.net/en/seocheck/)

For each calculator page:
1. Open page in browser
2. Right-click → Inspect → Head section
3. Verify these meta tags exist:
   - ✅ `<title>` (50-60 characters)
   - ✅ `<meta name="description">` (155-160 characters)
   - ✅ `<meta name="keywords">`
   - ✅ `<meta property="og:title">`
   - ✅ `<meta property="og:description">`
   - ✅ `<meta property="og:image">`
   - ✅ `<meta name="twitter:card">`
   - ✅ `<link rel="canonical">`

**Expected Results:**
- All meta tags present
- No duplicate meta tags
- Proper character counts
- Valid URLs

### Step 2: Validate Open Graph Tags

**Tool:** [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)

For each calculator page:
1. Enter URL
2. Check Open Graph information
3. Verify image displays correctly
4. Check title and description

**Expected Results:**
- Image displays without errors
- Title and description shown correctly
- No warnings about missing tags

### Step 3: Validate Twitter Cards

**Tool:** [Twitter Card Validator](https://cards-dev.twitter.com/validator)

For each calculator page:
1. Enter URL
2. Verify Twitter Card is recognized
3. Check card type (summary_large_image recommended)
4. Verify image and text

**Expected Results:**
- Card validated successfully
- Correct card type
- Image and text display properly

---

## Phase 7C: Hreflang & Multi-Language Validation

### Step 1: Validate Hreflang Tags

**Tool:** [Hreflang Validator](https://www.aleyda.com/tools/hreflang-validator/)

For each language domain:
1. Enter URL
2. Check hreflang implementation
3. Verify all language variants are present
4. Check for errors

**Expected Results:**
- All language variants detected
- x-default hreflang present
- No broken links
- Proper language codes

### Step 2: Test Language Detection

**Manual Testing:**

For each language domain:
1. Visit main domain (terbit-calculator.com)
2. Check browser language preference
3. Verify correct language is detected
4. Test language switcher
5. Verify redirect to correct domain

**Expected Results:**
- Correct language detected
- Language switcher works
- Proper domain redirect
- Content in correct language

### Step 3: Validate Multi-Language Sitemap

**Tool:** [XML Sitemap Validator](https://www.xml-sitemaps.com/validate-xml-sitemap.html)

For each language domain:
1. Validate `https://[domain]/sitemap.xml`
2. Check for errors
3. Verify all URLs are present
4. Check xhtml:link tags

**Expected Results:**
- Valid XML syntax
- All URLs accessible
- Hreflang tags present
- No broken links

---

## Phase 7D: Sitemap & Robots.txt Validation

### Step 1: Validate Sitemap XML

**Tool:** [XML Sitemap Validator](https://www.xml-sitemaps.com/validate-xml-sitemap.html)

For main sitemap:
1. Validate `https://terbit-calculator.com/sitemap.xml`
2. Check for XML errors
3. Verify all calculator URLs
4. Check priority and changefreq values

**Expected Results:**
- Valid XML
- All 35+ URLs present
- Proper priority distribution
- No duplicate URLs

### Step 2: Validate Robots.txt

**Tool:** [Robots.txt Tester](https://www.seobility.net/en/seocheck/robots-txt-tester/)

For main domain:
1. Check `https://terbit-calculator.com/robots.txt`
2. Verify syntax is correct
3. Test specific paths:
   - `/` - should be allowed
   - `/financial/mortgage` - should be allowed
   - `/admin/` - should be disallowed
   - `/api/` - should be disallowed
4. Check sitemap location

**Expected Results:**
- Valid syntax
- Public pages allowed
- Private pages blocked
- Sitemap declared

### Step 3: Check Robots.txt Compliance

**Manual Testing:**

1. Verify bad bots are blocked:
   - AhrefsBot
   - SemrushBot
   - DotBot
2. Verify crawl delay is set
3. Check request rate limits

---

## Phase 7E: Mobile Usability & Performance

### Step 1: Mobile-Friendly Test

**Tool:** [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)

For each calculator page:
1. Enter URL
2. Check mobile-friendly status
3. Review issues and suggestions
4. Verify touch elements are properly sized

**Expected Results:**
- "Page is mobile-friendly" message
- No usability issues
- Proper font sizes
- Touch-friendly buttons

### Step 2: Page Speed Analysis

**Tool:** [Google PageSpeed Insights](https://pagespeed.web.dev/)

For each calculator page:
1. Enter URL
2. Check Core Web Vitals:
   - ✅ LCP (Largest Contentful Paint) < 2.5s
   - ✅ FID (First Input Delay) < 100ms
   - ✅ CLS (Cumulative Layout Shift) < 0.1
3. Review performance suggestions
4. Check mobile and desktop scores

**Expected Results:**
- Mobile score > 80
- Desktop score > 90
- All Core Web Vitals green
- No critical issues

### Step 3: Mobile Rendering Test

**Manual Testing:**

For each calculator page:
1. Open on mobile device (or use DevTools)
2. Verify layout is responsive
3. Check text readability
4. Test calculator functionality
5. Verify forms are usable

**Expected Results:**
- Proper responsive layout
- Readable text without zooming
- Functional calculator
- Usable forms and inputs

---

## Phase 7F: Accessibility Testing

### Step 1: WCAG Compliance Check

**Tool:** [WAVE Web Accessibility Evaluation Tool](https://wave.webaim.org/)

For each calculator page:
1. Enter URL
2. Check for accessibility errors
3. Review warnings
4. Check contrast ratios

**Expected Results:**
- No errors
- Minimal warnings
- Proper color contrast
- Semantic HTML

### Step 2: Keyboard Navigation

**Manual Testing:**

For each calculator page:
1. Use Tab key to navigate
2. Verify all interactive elements are reachable
3. Check focus indicators are visible
4. Test form submission with keyboard
5. Verify calculator works with keyboard

**Expected Results:**
- All elements keyboard accessible
- Clear focus indicators
- Logical tab order
- Functional with keyboard only

### Step 3: Screen Reader Testing

**Tool:** [NVDA Screen Reader](https://www.nvaccess.org/) or [JAWS](https://www.freedomscientific.com/products/software/jaws/)

For each calculator page:
1. Enable screen reader
2. Navigate through page
3. Verify all content is announced
4. Check form labels are read correctly
5. Test calculator instructions

**Expected Results:**
- All content announced
- Proper labels and descriptions
- Logical reading order
- Functional with screen reader

---

## Phase 7G: Link Validation

### Step 1: Check Internal Links

**Tool:** [Screaming Frog SEO Spider](https://www.screamingfrogseotoolbar.com/)

For entire site:
1. Crawl terbit-calculator.com
2. Check for broken links (404s)
3. Verify internal link structure
4. Check link anchor text

**Expected Results:**
- No broken internal links
- All calculators linked
- Descriptive anchor text
- Proper link distribution

### Step 2: Validate External Links

**Manual Testing:**

For each calculator page:
1. Check external links (if any)
2. Verify links are working
3. Check link relevance
4. Verify links open in new tab (if appropriate)

**Expected Results:**
- All external links working
- Relevant resources
- Proper link behavior

### Step 3: Check Canonical Links

**Manual Testing:**

For each calculator page:
1. Check canonical URL tag
2. Verify it points to correct URL
3. Check for self-referential canonicals
4. Verify no conflicting canonicals

**Expected Results:**
- Canonical tag present
- Points to correct URL
- No conflicts
- Proper implementation

---

## Phase 7H: Google Search Console Verification

### Step 1: Verify Domain Ownership

For each language domain:
1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add property
3. Verify ownership using:
   - HTML file upload
   - DNS record
   - Google Analytics
   - Google Tag Manager

**Expected Results:**
- Domain verified
- Property accessible
- No verification errors

### Step 2: Submit Sitemaps

For each language domain:
1. Go to Sitemaps section
2. Submit:
   - `https://[domain]/sitemap.xml`
   - `https://[domain]/sitemap-multilingual.xml`
3. Wait for processing
4. Check status

**Expected Results:**
- Sitemaps submitted
- Processing status shown
- URLs indexed

### Step 3: Monitor Coverage

For each language domain:
1. Go to Coverage report
2. Check indexing status:
   - ✅ Valid pages
   - ⚠️ Excluded pages
   - ❌ Error pages
3. Review any issues
4. Fix errors if present

**Expected Results:**
- Most pages indexed
- Minimal excluded pages
- No critical errors
- Proper indexing rate

### Step 4: Check Hreflang Alerts

For main domain:
1. Go to Enhancements → International Targeting
2. Check hreflang implementation
3. Review any errors
4. Fix issues if present

**Expected Results:**
- No hreflang errors
- All language variants recognized
- x-default hreflang present
- Proper implementation

---

## Phase 7I: Competitor Analysis

### Step 1: Analyze Top Competitors

**Tool:** [SEMrush](https://www.semrush.com/) or [Ahrefs](https://ahrefs.com/)

For top 5 competitors:
1. Analyze their SEO strategy
2. Check their schema markup
3. Review their internal linking
4. Check their backlink profile
5. Analyze their content strategy

**Expected Results:**
- Identify best practices
- Find opportunities
- Benchmark performance

### Step 2: Compare Keyword Rankings

**Tool:** [Google Search Console](https://search.google.com/search-console)

For terbit-calculator.com:
1. Check keyword rankings
2. Compare with competitors
3. Identify ranking opportunities
4. Monitor position changes

**Expected Results:**
- Baseline keyword rankings
- Competitive positioning
- Opportunities identified

---

## Phase 7J: Content Quality Check

### Step 1: Verify Calculator Accuracy

**Manual Testing:**

For each calculator:
1. Test with known values
2. Verify calculations are correct
3. Check edge cases
4. Verify error handling
5. Test with various inputs

**Expected Results:**
- All calculations accurate
- Proper error messages
- Handles edge cases
- User-friendly interface

### Step 2: Check Content Quality

**Manual Review:**

For each calculator page:
1. Review description quality
2. Check for typos/grammar
3. Verify information accuracy
4. Check for outdated content
5. Verify proper formatting

**Expected Results:**
- High-quality content
- No spelling/grammar errors
- Accurate information
- Proper formatting

### Step 3: Verify Metadata Accuracy

**Manual Review:**

For each calculator:
1. Check title accuracy
2. Verify description matches content
3. Check keywords are relevant
4. Verify image is appropriate
5. Check Open Graph tags

**Expected Results:**
- Accurate titles
- Relevant descriptions
- Appropriate keywords
- Proper images

---

## Testing Checklist

### Schema Markup
- [ ] JSON-LD schema validated
- [ ] Rich snippets detected
- [ ] FAQ schema working
- [ ] No schema errors

### Meta Tags
- [ ] Title tags optimized
- [ ] Meta descriptions present
- [ ] Keywords relevant
- [ ] Open Graph tags correct
- [ ] Twitter cards valid
- [ ] Canonical tags present

### Hreflang & Multi-Language
- [ ] Hreflang tags validated
- [ ] All language variants present
- [ ] x-default hreflang set
- [ ] Language detection working
- [ ] Multi-language sitemap valid

### Sitemap & Robots.txt
- [ ] Sitemap XML valid
- [ ] All URLs in sitemap
- [ ] Robots.txt syntax correct
- [ ] Bad bots blocked
- [ ] Crawl parameters set

### Mobile & Performance
- [ ] Mobile-friendly status confirmed
- [ ] Core Web Vitals passing
- [ ] Page speed optimized
- [ ] Mobile rendering correct
- [ ] Touch elements sized properly

### Accessibility
- [ ] WCAG compliance verified
- [ ] Keyboard navigation working
- [ ] Screen reader compatible
- [ ] Color contrast adequate
- [ ] Semantic HTML used

### Links
- [ ] No broken internal links
- [ ] External links working
- [ ] Canonical links correct
- [ ] Internal linking strategy implemented
- [ ] Related calculators linked

### Google Search Console
- [ ] Domain verified
- [ ] Sitemaps submitted
- [ ] Coverage report reviewed
- [ ] Hreflang alerts checked
- [ ] No critical errors

### Content Quality
- [ ] Calculator accuracy verified
- [ ] Content quality checked
- [ ] Metadata accuracy confirmed
- [ ] No spelling/grammar errors
- [ ] Information up-to-date

---

## Common Issues & Solutions

### Issue: Schema Markup Not Recognized
**Solution:**
- Verify JSON-LD syntax is valid
- Check schema is in `<head>` section
- Ensure all required properties are present
- Test with Schema.org Validator

### Issue: Rich Snippets Not Appearing
**Solution:**
- Verify schema markup is correct
- Wait 24-48 hours for Google to re-index
- Submit URL to Google Search Console
- Check for schema errors

### Issue: Hreflang Errors
**Solution:**
- Verify all language codes are correct
- Check URLs are absolute
- Ensure x-default hreflang is present
- Validate with hreflang validator

### Issue: Mobile Usability Issues
**Solution:**
- Check viewport meta tag
- Verify font sizes are readable
- Ensure buttons are touch-friendly
- Test on actual mobile devices

### Issue: Page Speed Issues
**Solution:**
- Enable gzip compression
- Optimize images
- Minify CSS/JavaScript
- Implement browser caching
- Use CDN for static assets

---

## Monitoring & Ongoing Validation

### Weekly Tasks
- Monitor Google Search Console for errors
- Check Core Web Vitals
- Review search performance
- Check for new indexing issues

### Monthly Tasks
- Run full site crawl with Screaming Frog
- Validate schema markup
- Check mobile usability
- Review keyword rankings

### Quarterly Tasks
- Conduct full SEO audit
- Analyze competitor strategies
- Review content quality
- Plan optimization improvements

---

## Resources

- [Google Search Central](https://developers.google.com/search)
- [Schema.org Documentation](https://schema.org/)
- [WAVE Accessibility Tool](https://wave.webaim.org/)
- [Screaming Frog SEO Spider](https://www.screamingfrogseotoolbar.com/)
- [SEMrush SEO Toolkit](https://www.semrush.com/)
- [Ahrefs SEO Tools](https://ahrefs.com/)

---

**Next Steps:**
1. Execute all tests from this guide
2. Document results
3. Fix any issues found
4. Proceed with Phase 8: Deployment & Final Package

