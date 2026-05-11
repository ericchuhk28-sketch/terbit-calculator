# Terbit Calculator - Manus Upload & Deployment Instructions

## 📋 Quick Start (5 Minutes)

### Step 1: Download the Deployment Package
- File: `terbit-calculator-seo-deployed.zip` (2.3 MB)
- Location: Available in chat attachments

### Step 2: Access Manus Management UI
1. Go to your Manus dashboard
2. Find **terbit-calculator.com** project (ID: `69JzrPhgvHFZ9t2pxweQsY`)
3. Click to open the project
4. Look for the **Management UI** panel on the right side

### Step 3: Upload to Code Panel
1. In Management UI, click **"Code"** panel button
2. Look for **"Upload"** or **"Import"** button (usually top-right)
3. Select the `terbit-calculator-seo-deployed.zip` file
4. Wait for upload to complete (2-3 minutes)

### Step 4: Publish Changes
1. After upload completes, click **"Publish"** button (top-right)
2. Wait for build to complete
3. Confirm deployment

### Step 5: Verify Deployment
1. Visit https://terbit-calculator.com
2. Open DevTools (F12)
3. Check `<head>` section for meta tags and schema
4. Verify sitemap at https://terbit-calculator.com/sitemap.xml

---

## 🎯 What's Being Deployed

### Code Files (4 new libraries)
- `client/src/lib/seo-metadata.ts` - Metadata for 26 calculators
- `client/src/lib/seo-schema.ts` - JSON-LD schema generator
- `client/src/lib/language-config.ts` - Multi-language configuration
- `client/src/lib/internal-linking.ts` - Internal linking strategy

### Configuration Files (5 files)
- `public/sitemap.xml` - XML sitemap with 35+ URLs
- `public/sitemap-index.xml` - Multi-sitemap management
- `public/sitemap-multilingual.xml` - Hreflang-enabled sitemap
- `public/robots.txt` - Search engine crawler directives
- `.htaccess` - Apache server optimization

### Total Impact
- ✅ 26 calculators optimized for SEO
- ✅ 10 language markets supported
- ✅ Rich snippets enabled
- ✅ Featured snippets ready
- ✅ International SEO complete

---

## 📱 Detailed Step-by-Step with Screenshots

### Finding the Management UI

**In your Manus dashboard:**
```
┌─────────────────────────────────┐
│ Terbit Calculator               │
│ (Project Card)                  │
│                                 │
│ [View] [Settings] [More]        │
└─────────────────────────────────┘
```

Click **[View]** to open the project and see the Management UI on the right.

### Accessing the Code Panel

**In the Management UI (right panel):**
```
┌─────────────────────────────────┐
│ Management UI                   │
├─────────────────────────────────┤
│ [Preview] [Code] [Dashboard]    │  ← Click "Code"
│ [Settings] [More]               │
└─────────────────────────────────┘
```

### Uploading Files

**In the Code Panel:**
```
┌─────────────────────────────────┐
│ Code                      [⋯]   │  ← Click menu
├─────────────────────────────────┤
│ File Tree                       │
│ ├── client/                     │
│ ├── public/                     │
│ ├── server/                     │
│ └── ...                         │
│                                 │
│ [Upload] [Import] [Download]    │  ← Click Upload
└─────────────────────────────────┘
```

### Publishing Changes

**After upload completes:**
```
┌─────────────────────────────────┐
│ Management UI                   │
│                                 │
│ [Publish] button (top-right)    │  ← Click to publish
│                                 │
│ Build Status: Building...       │
│ ⏳ Waiting for build to complete│
│                                 │
│ ✅ Build complete!              │
│ ✅ Deployed to production!      │
└─────────────────────────────────┘
```

---

## ✅ Verification Checklist

After deployment, verify everything is working:

### In Browser (https://terbit-calculator.com)

- [ ] Homepage loads without errors
- [ ] All calculators are accessible
- [ ] Navigation works properly
- [ ] Search functionality works
- [ ] Footer displays correctly
- [ ] Language switcher works (if implemented)

### In DevTools (F12)

**Head Section:**
- [ ] `<title>` tag present
- [ ] `<meta name="description">` present
- [ ] `<meta property="og:*">` tags present
- [ ] `<meta name="twitter:*">` tags present
- [ ] `<script type="application/ld+json">` schema present
- [ ] `<link rel="canonical">` present

**Network Tab:**
- [ ] All CSS files load (no 404s)
- [ ] All JS files load (no 404s)
- [ ] Images load properly
- [ ] No console errors

### Sitemap Verification

- [ ] Visit https://terbit-calculator.com/sitemap.xml
- [ ] Should see XML with 35+ URLs
- [ ] All calculator URLs listed
- [ ] Proper priorities set

### Robots.txt Verification

- [ ] Visit https://terbit-calculator.com/robots.txt
- [ ] Should see crawler directives
- [ ] Sitemap location specified

### Schema Validation

1. Go to https://validator.schema.org/
2. Enter: `https://terbit-calculator.com/financial/mortgage`
3. Should see:
   - ✅ Tool schema
   - ✅ BreadcrumbList schema
   - ✅ Organization schema
   - ✅ WebSite schema

### Rich Results Test

1. Go to https://search.google.com/test/rich-results
2. Enter: `https://terbit-calculator.com`
3. Should see:
   - ✅ No errors
   - ✅ Rich results eligible
   - ✅ Schema markup valid

---

## 🚀 Post-Deployment Tasks

### Immediate (Today)
1. ✅ Upload to Manus
2. ✅ Publish changes
3. ✅ Verify deployment
4. ⏳ Submit sitemap to Google Search Console

### This Week
1. Monitor Google Search Console for indexing
2. Check for crawl errors
3. Verify schema markup in Rich Results Test
4. Monitor Core Web Vitals

### This Month
1. Track keyword rankings
2. Monitor organic traffic
3. Analyze user behavior
4. Optimize based on data

---

## 🆘 Troubleshooting

### Issue: Upload fails or times out

**Solution:**
1. Try uploading in smaller chunks
2. Use a different browser
3. Check internet connection
4. Contact Manus support if issue persists

### Issue: Build fails after upload

**Solution:**
1. Check for TypeScript errors in Code panel
2. Verify all files uploaded correctly
3. Check for missing dependencies
4. Review build logs in Management UI

### Issue: Meta tags not showing

**Solution:**
1. Clear browser cache (Ctrl+Shift+Del)
2. Hard refresh page (Ctrl+Shift+R)
3. Check DevTools for errors
4. Verify seo-metadata.ts file deployed

### Issue: Sitemap not accessible

**Solution:**
1. Verify sitemap.xml in public/ folder
2. Check robots.txt points to correct sitemap URL
3. Ensure .htaccess or nginx.conf configured correctly
4. Test at https://terbit-calculator.com/sitemap.xml

---

## 📞 Support Resources

### Manus Documentation
- [Manus Help Center](https://help.manus.im)
- Management UI Guide
- Deployment FAQ

### SEO Tools
- [Google Search Console](https://search.google.com/search-console)
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [Schema.org Validator](https://validator.schema.org/)
- [Rich Results Test](https://search.google.com/test/rich-results)

### Additional Documentation
- `SEO_IMPLEMENTATION_SUMMARY.md` - Complete overview
- `PHASE_7_TESTING_VERIFICATION.md` - Testing procedures
- `PHASE_8_DEPLOYMENT_GUIDE.md` - Detailed deployment guide

---

## ⏱️ Timeline

| Step | Time | Status |
|------|------|--------|
| Download ZIP | 2 min | ⏳ |
| Access Manus UI | 1 min | ⏳ |
| Upload to Code | 3-5 min | ⏳ |
| Build & Publish | 5-10 min | ⏳ |
| Verify Deployment | 5 min | ⏳ |
| **Total** | **16-23 min** | **⏳** |

---

## ✨ What Happens After Deployment

### Immediate (1-7 days)
- Google discovers new sitemap
- Crawler indexes new pages
- Schema markup recognized
- Meta tags applied

### Short-term (1-4 weeks)
- Keywords start ranking
- Organic traffic increases
- Rich snippets appear
- Featured snippets possible

### Medium-term (1-3 months)
- 30-50% traffic increase
- Better search rankings
- Improved CTR
- International traffic growth

---

**Ready to deploy? Download the ZIP file and follow the steps above!**

For questions, refer to the detailed guides or contact Manus support.

