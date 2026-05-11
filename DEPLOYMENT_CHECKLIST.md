# Terbit Calculator - Deployment Checklist

## 📦 Pre-Deployment (Before Upload)

- [x] All SEO files deployed locally
- [x] Project built successfully
- [x] No TypeScript errors
- [x] Backup created
- [x] ZIP file created (2.3 MB)
- [x] Documentation complete

---

## 🚀 Deployment to Manus (Today)

### Step 1: Download & Prepare
- [ ] Download `terbit-calculator-seo-deployed.zip` from chat
- [ ] Save to your computer
- [ ] Verify file size is ~2.3 MB

### Step 2: Access Manus
- [ ] Log in to Manus dashboard
- [ ] Find terbit-calculator.com project
- [ ] Open Management UI (right panel)

### Step 3: Upload Files
- [ ] Click "Code" panel
- [ ] Click "Upload" button
- [ ] Select the ZIP file
- [ ] Wait for upload to complete (2-3 minutes)
- [ ] Verify all files uploaded

### Step 4: Build & Publish
- [ ] Wait for automatic build (5-10 minutes)
- [ ] Check build status (should be ✅ Success)
- [ ] Click "Publish" button
- [ ] Confirm deployment

### Step 5: Verify Deployment
- [ ] Visit https://terbit-calculator.com
- [ ] Check homepage loads
- [ ] Click on a calculator (e.g., Mortgage)
- [ ] Verify page displays correctly
- [ ] Open DevTools (F12) and check head section

---

## 🔍 Post-Deployment Verification (After Upload)

### Browser Checks
- [ ] Homepage loads without errors
- [ ] All calculators accessible
- [ ] Navigation works
- [ ] Search functionality works
- [ ] Footer displays correctly
- [ ] No console errors (F12)

### Meta Tags Verification (DevTools → Head)
- [ ] `<title>` tag present and unique
- [ ] `<meta name="description">` present
- [ ] `<meta property="og:title">` present
- [ ] `<meta property="og:description">` present
- [ ] `<meta property="og:image">` present
- [ ] `<meta name="twitter:card">` present
- [ ] `<link rel="canonical">` present

### Schema Markup Verification (DevTools → Head)
- [ ] `<script type="application/ld+json">` present
- [ ] Tool schema for calculator
- [ ] WebApplication schema for homepage
- [ ] Organization schema present
- [ ] BreadcrumbList schema present

### Sitemap Verification
- [ ] Visit https://terbit-calculator.com/sitemap.xml
- [ ] Should display XML with URLs
- [ ] Count URLs (should be 35+)
- [ ] Check all calculators listed
- [ ] Verify priorities set correctly

### Robots.txt Verification
- [ ] Visit https://terbit-calculator.com/robots.txt
- [ ] Should display text file
- [ ] Check sitemap location specified
- [ ] Verify crawler directives present

### Mobile Responsiveness
- [ ] Open on mobile device or use DevTools mobile view
- [ ] Check all pages display correctly
- [ ] Verify buttons are clickable
- [ ] Check text is readable
- [ ] Verify images scale properly

---

## 🔗 Google Search Console Setup (This Week)

### Initial Setup
- [ ] Go to https://search.google.com/search-console
- [ ] Add property for terbit-calculator.com
- [ ] Verify domain ownership
- [ ] Add sitemap URL: `https://terbit-calculator.com/sitemap.xml`
- [ ] Request indexing for homepage

### Monitoring
- [ ] Check Coverage report for indexing status
- [ ] Monitor for crawl errors
- [ ] Check Enhancements for schema issues
- [ ] Review Performance report for impressions
- [ ] Monitor URL Inspection for individual pages

---

## 📊 Schema Validation (This Week)

### Schema.org Validator
- [ ] Go to https://validator.schema.org/
- [ ] Test homepage: https://terbit-calculator.com
- [ ] Test calculator: https://terbit-calculator.com/financial/mortgage
- [ ] Verify no schema errors
- [ ] Check all schema types recognized

### Google Rich Results Test
- [ ] Go to https://search.google.com/test/rich-results
- [ ] Test homepage
- [ ] Test calculator page
- [ ] Verify no errors
- [ ] Check rich results eligible

### Mobile Friendly Test
- [ ] Go to https://search.google.com/test/mobile-friendly
- [ ] Test homepage
- [ ] Test calculator page
- [ ] Verify mobile friendly
- [ ] Check no usability issues

---

## ⚡ Performance Checks (This Week)

### PageSpeed Insights
- [ ] Go to https://pagespeed.web.dev/
- [ ] Test homepage
- [ ] Test calculator page
- [ ] Check mobile score (target: 80+)
- [ ] Check desktop score (target: 90+)
- [ ] Review recommendations

### Core Web Vitals
- [ ] LCP (Largest Contentful Paint): < 2.5s
- [ ] FID (First Input Delay): < 100ms
- [ ] CLS (Cumulative Layout Shift): < 0.1

---

## 🌍 International SEO Checks (This Week)

### Hreflang Tags
- [ ] Verify hreflang tags in head section
- [ ] Check for all 10 languages
- [ ] Verify x-default hreflang
- [ ] Test with hreflang validator

### Multi-Language Sitemap
- [ ] Visit https://terbit-calculator.com/sitemap-multilingual.xml
- [ ] Verify hreflang tags present
- [ ] Check language variants listed
- [ ] Verify correct domain structure

---

## 📈 Analytics Setup (This Month)

### Google Analytics 4
- [ ] Set up GA4 property
- [ ] Add tracking code to site
- [ ] Verify data collection
- [ ] Create custom dashboards
- [ ] Set up goals/conversions

### Search Console Monitoring
- [ ] Set up email alerts
- [ ] Monitor for indexing issues
- [ ] Track keyword rankings
- [ ] Monitor organic traffic
- [ ] Review user behavior

---

## 🎯 Success Metrics (Track Monthly)

### Traffic Metrics
- [ ] Organic traffic (baseline: ~500/month)
- [ ] Target: 2,000+/month (within 3 months)
- [ ] Indexed pages (target: 50+)
- [ ] Average position in search (target: 8-12)

### Engagement Metrics
- [ ] Average session duration
- [ ] Pages per session
- [ ] Bounce rate
- [ ] Return visitor rate

### Conversion Metrics
- [ ] Calculator usage rate
- [ ] Sharing rate
- [ ] PDF export rate
- [ ] Email captures (if applicable)

---

## 🔧 Troubleshooting Checklist

### If Pages Don't Load
- [ ] Check internet connection
- [ ] Clear browser cache (Ctrl+Shift+Del)
- [ ] Hard refresh (Ctrl+Shift+R)
- [ ] Try different browser
- [ ] Check Manus status page

### If Meta Tags Missing
- [ ] Verify seo-metadata.ts deployed
- [ ] Check DevTools head section
- [ ] Clear cache and refresh
- [ ] Check browser console for errors
- [ ] Verify build completed successfully

### If Sitemap Not Found
- [ ] Verify sitemap.xml in public/ folder
- [ ] Check robots.txt points to sitemap
- [ ] Verify file permissions
- [ ] Test URL directly: https://terbit-calculator.com/sitemap.xml
- [ ] Check server logs

### If Schema Not Recognized
- [ ] Validate at https://validator.schema.org/
- [ ] Check JSON-LD syntax
- [ ] Verify seo-schema.ts deployed
- [ ] Clear cache and refresh
- [ ] Check for JavaScript errors

---

## 📋 Final Sign-Off

### Deployment Complete
- [ ] All files uploaded to Manus
- [ ] Build successful
- [ ] Published to production
- [ ] Homepage accessible
- [ ] All calculators working
- [ ] Meta tags present
- [ ] Schema markup valid
- [ ] Sitemap accessible
- [ ] Robots.txt accessible

### Ready for SEO Monitoring
- [ ] Google Search Console set up
- [ ] Sitemap submitted
- [ ] Schema validated
- [ ] Analytics configured
- [ ] Monitoring alerts enabled

### Expected Timeline
- **Week 1:** Initial indexing
- **Week 2-4:** Keyword ranking
- **Month 2-3:** Traffic increase
- **Month 3+:** Sustained growth

---

## 📞 Support & Resources

**If you encounter issues:**
1. Check MANUS_UPLOAD_INSTRUCTIONS.md
2. Review SEO_IMPLEMENTATION_GUIDE.md
3. Consult PHASE_7_TESTING_VERIFICATION.md
4. Contact Manus support at https://help.manus.im

**Useful Links:**
- Google Search Console: https://search.google.com/search-console
- Schema Validator: https://validator.schema.org/
- Rich Results Test: https://search.google.com/test/rich-results
- PageSpeed Insights: https://pagespeed.web.dev/

---

**Status:** Ready for deployment  
**Date:** May 11, 2026  
**Next Step:** Upload ZIP file to Manus Management UI

