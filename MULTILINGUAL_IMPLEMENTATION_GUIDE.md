# Terbit Calculator - Multi-Language Implementation Guide
## Phase 5: Hreflang Tags & International SEO

**Last Updated:** May 11, 2026  
**Status:** Ready for Implementation  
**Estimated Time:** 4-6 hours  

---

## Overview

This guide provides step-by-step instructions to implement multi-language support for terbit-calculator.com with proper hreflang tags, language-specific domains, and international SEO optimization.

---

## Supported Languages

| Code | Language | Native Name | Domain | Priority |
|------|----------|------------|--------|----------|
| en | English | English | terbit-calculator.com | 1 |
| ms | Malay | Bahasa Melayu | ms.terbit-calculator.com | 2 |
| es | Spanish | Español | es.terbit-calculator.com | 3 |
| pt | Portuguese | Português | pt.terbit-calculator.com | 4 |
| ar | Arabic | العربية | ar.terbit-calculator.com | 5 |
| zh-Hans | Simplified Chinese | 简体中文 | zh-hans.terbit-calculator.com | 6 |
| zh-Hant | Traditional Chinese | 繁體中文 | zh-hant.terbit-calculator.com | 7 |
| ja | Japanese | 日本語 | ja.terbit-calculator.com | 8 |
| ko | Korean | 한국어 | ko.terbit-calculator.com | 9 |
| th | Thai | ไทย | th.terbit-calculator.com | 10 |

---

## Phase 5A: Language Configuration Setup

### Step 1: Create Language Config File

**File:** `client/src/lib/language-config.ts`

Copy the content from `LANGUAGE_CONFIG.ts` into this file. This provides:
- Language metadata and domain mappings
- Hreflang tag generation functions
- Language detection utilities
- Multi-language metadata

### Step 2: Create Language Context

**File:** `client/src/contexts/LanguageContext.tsx`

```typescript
import React, { createContext, useContext, useState, useEffect } from 'react';
import { getLanguageFromURL, getLanguageConfig } from '../lib/language-config';

interface LanguageContextType {
  currentLanguage: string;
  setLanguage: (code: string) => void;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isRTL, setIsRTL] = useState(false);

  useEffect(() => {
    const lang = getLanguageFromURL();
    setCurrentLanguage(lang);
    
    const config = getLanguageConfig(lang);
    setIsRTL(config?.direction === 'rtl');
    
    // Set HTML lang attribute
    document.documentElement.lang = lang;
    document.documentElement.dir = config?.direction || 'ltr';
  }, []);

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage: setCurrentLanguage, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
```

### Step 3: Update App.tsx

**File:** `client/src/App.tsx`

```typescript
import { LanguageProvider } from './contexts/LanguageContext';

export function App() {
  return (
    <LanguageProvider>
      {/* Rest of app */}
    </LanguageProvider>
  );
}
```

---

## Phase 5B: Hreflang Tag Implementation

### Step 1: Create Hreflang Component

**File:** `client/src/components/HreflangsHead.tsx`

```typescript
import React from 'react';
import { generateCompleteHreflangs } from '../lib/language-config';

interface HreflangsHeadProps {
  path: string;
}

export function HreflangsHead({ path }: HreflangsHeadProps) {
  return (
    <>
      {/* Hreflang tags will be injected here */}
      <link rel="alternate" hrefLang="en" href={`https://terbit-calculator.com${path}`} />
      <link rel="alternate" hrefLang="ms" href={`https://ms.terbit-calculator.com${path}`} />
      <link rel="alternate" hrefLang="es" href={`https://es.terbit-calculator.com${path}`} />
      <link rel="alternate" hrefLang="pt" href={`https://pt.terbit-calculator.com${path}`} />
      <link rel="alternate" hrefLang="ar" href={`https://ar.terbit-calculator.com${path}`} />
      <link rel="alternate" hrefLang="zh-Hans" href={`https://zh-hans.terbit-calculator.com${path}`} />
      <link rel="alternate" hrefLang="zh-Hant" href={`https://zh-hant.terbit-calculator.com${path}`} />
      <link rel="alternate" hrefLang="ja" href={`https://ja.terbit-calculator.com${path}`} />
      <link rel="alternate" hrefLang="ko" href={`https://ko.terbit-calculator.com${path}`} />
      <link rel="alternate" hrefLang="th" href={`https://th.terbit-calculator.com${path}`} />
      <link rel="alternate" hrefLang="x-default" href={`https://terbit-calculator.com${path}`} />
    </>
  );
}
```

### Step 2: Add Hreflangs to All Pages

**File:** `client/src/pages/Home.tsx`

```typescript
import { HreflangsHead } from '../components/HreflangsHead';

export function Home() {
  return (
    <>
      <SEOHead />
      <HreflangsHead path="/" />
      {/* Rest of component */}
    </>
  );
}
```

**File:** `client/src/pages/[category]/[CalculatorName].tsx`

```typescript
import { HreflangsHead } from '../../components/HreflangsHead';

export function MortgageCalculator() {
  return (
    <>
      <SEOHead calculatorId="mortgage" />
      <HreflangsHead path="/financial/mortgage" />
      {/* Rest of component */}
    </>
  );
}
```

---

## Phase 5C: Language Switcher Implementation

### Step 1: Create Language Switcher Component

**File:** `client/src/components/LanguageSwitcher.tsx`

```typescript
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { generateLanguageSwitcher, getLanguageConfig } from '../lib/language-config';

export function LanguageSwitcher() {
  const { currentLanguage } = useLanguage();
  const languages = generateLanguageSwitcher();

  return (
    <div className="language-switcher">
      <label htmlFor="language-select">Language:</label>
      <select
        id="language-select"
        value={currentLanguage}
        onChange={(e) => {
          const lang = e.target.value;
          const config = getLanguageConfig(lang);
          if (config) {
            window.location.href = config.domain + window.location.pathname;
          }
        }}
      >
        {languages.map(lang => (
          <option key={lang.code} value={lang.code}>
            {lang.nativeName}
          </option>
        ))}
      </select>
    </div>
  );
}
```

### Step 2: Add Language Switcher to Header

**File:** `client/src/components/Header.tsx`

```typescript
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header() {
  return (
    <header>
      {/* Existing header content */}
      <LanguageSwitcher />
    </header>
  );
}
```

---

## Phase 5D: Multi-Language Sitemap

### Step 1: Create Multi-Language Sitemap

**File:** `public/sitemap-multilingual.xml`

Copy the content from `MULTILINGUAL_SITEMAP.xml` into this file.

### Step 2: Update Robots.txt for Each Domain

**File:** `public/robots.txt` (English)

```
User-agent: *
Allow: /
Sitemap: https://terbit-calculator.com/sitemap.xml
Sitemap: https://terbit-calculator.com/sitemap-multilingual.xml
```

**File:** `public/robots-ms.txt` (Malay)

```
User-agent: *
Allow: /
Sitemap: https://ms.terbit-calculator.com/sitemap.xml
Sitemap: https://ms.terbit-calculator.com/sitemap-multilingual.xml
```

Repeat for all language variants.

---

## Phase 5E: Domain Configuration

### Step 1: Set Up Subdomains

Create subdomains for each language:

```
terbit-calculator.com          (English)
ms.terbit-calculator.com       (Malay)
es.terbit-calculator.com       (Spanish)
pt.terbit-calculator.com       (Portuguese)
ar.terbit-calculator.com       (Arabic)
zh-hans.terbit-calculator.com  (Simplified Chinese)
zh-hant.terbit-calculator.com  (Traditional Chinese)
ja.terbit-calculator.com       (Japanese)
ko.terbit-calculator.com       (Korean)
th.terbit-calculator.com       (Thai)
```

### Step 2: Configure DNS Records

For each subdomain, add an A record pointing to your server:

```
ms.terbit-calculator.com    A    [YOUR_SERVER_IP]
es.terbit-calculator.com    A    [YOUR_SERVER_IP]
pt.terbit-calculator.com    A    [YOUR_SERVER_IP]
ar.terbit-calculator.com    A    [YOUR_SERVER_IP]
zh-hans.terbit-calculator.com    A    [YOUR_SERVER_IP]
zh-hant.terbit-calculator.com    A    [YOUR_SERVER_IP]
ja.terbit-calculator.com    A    [YOUR_SERVER_IP]
ko.terbit-calculator.com    A    [YOUR_SERVER_IP]
th.terbit-calculator.com    A    [YOUR_SERVER_IP]
```

### Step 3: Configure SSL Certificates

Use a wildcard SSL certificate for all subdomains:

```
*.terbit-calculator.com
```

Or use Let's Encrypt with Certbot:

```bash
certbot certonly --webroot \
  -d terbit-calculator.com \
  -d www.terbit-calculator.com \
  -d ms.terbit-calculator.com \
  -d es.terbit-calculator.com \
  -d pt.terbit-calculator.com \
  -d ar.terbit-calculator.com \
  -d zh-hans.terbit-calculator.com \
  -d zh-hant.terbit-calculator.com \
  -d ja.terbit-calculator.com \
  -d ko.terbit-calculator.com \
  -d th.terbit-calculator.com
```

---

## Phase 5F: Server Configuration

### Step 1: Update Nginx Configuration

**File:** `/etc/nginx/sites-available/terbit-calculator-multilingual`

```nginx
# Main server block for English (terbit-calculator.com)
server {
  server_name terbit-calculator.com www.terbit-calculator.com;
  # ... existing configuration
}

# Language-specific server blocks
server {
  server_name ms.terbit-calculator.com;
  # ... same configuration as main
  # Add header: add_header Content-Language "ms";
}

server {
  server_name es.terbit-calculator.com;
  # ... same configuration as main
  # Add header: add_header Content-Language "es";
}

# Repeat for all language variants
```

### Step 2: Add Content-Language Headers

For each language variant, add the appropriate Content-Language header:

```nginx
add_header Content-Language "en";  # for English
add_header Content-Language "ms";  # for Malay
add_header Content-Language "es";  # for Spanish
# ... etc
```

---

## Phase 5G: Google Search Console Setup

### Step 1: Verify Each Domain

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add property for each language domain:
   - terbit-calculator.com
   - ms.terbit-calculator.com
   - es.terbit-calculator.com
   - (etc. for all 10 languages)

### Step 2: Submit Sitemaps

For each domain property:
1. Go to Sitemaps section
2. Submit:
   - `https://[domain]/sitemap.xml`
   - `https://[domain]/sitemap-multilingual.xml`

### Step 3: Set Hreflang Alerts

1. Go to Enhancements → International Targeting
2. Review hreflang implementation
3. Fix any errors reported

### Step 4: Monitor Indexing

1. Check Coverage report for each language
2. Monitor search performance by language
3. Track impressions and clicks per language

---

## Phase 5H: Testing & Validation

### Step 1: Validate Hreflang Tags

Use [Screaming Frog SEO Spider](https://www.screamingfrogseotoolbar.com/):
1. Crawl your site
2. Check Hreflang tab
3. Verify all language variants are present

### Step 2: Test Language Detection

1. Visit main domain (terbit-calculator.com)
2. Check if language switcher appears
3. Test switching between languages
4. Verify correct domain redirects

### Step 3: Check Sitemap Validation

1. Visit [XML Sitemap Validator](https://www.xml-sitemaps.com/validate-xml-sitemap.html)
2. Validate each sitemap:
   - https://terbit-calculator.com/sitemap.xml
   - https://terbit-calculator.com/sitemap-multilingual.xml

### Step 4: Test Mobile Responsiveness

1. Test each language domain on mobile
2. Verify RTL support for Arabic
3. Check text rendering for CJK languages (Chinese, Japanese, Korean)

---

## Phase 5I: Analytics & Monitoring

### Step 1: Set Up Google Analytics

1. Create separate views for each language
2. Set language as a custom dimension
3. Track traffic by language

### Step 2: Monitor Search Performance

Track these metrics for each language:
- Impressions by language
- Clicks by language
- Average position by language
- CTR by language

### Step 3: Set Up Alerts

Create alerts for:
- Indexing errors per language
- Hreflang errors
- Crawl errors per language

---

## Deployment Checklist

- [ ] Language config file created (`language-config.ts`)
- [ ] Language context implemented
- [ ] Hreflang component created
- [ ] Hreflangs added to all pages (35+)
- [ ] Language switcher component created
- [ ] Language switcher added to header
- [ ] Multi-language sitemap created
- [ ] Robots.txt updated for each domain
- [ ] Subdomains created and configured
- [ ] DNS records added for all subdomains
- [ ] SSL certificates installed for all domains
- [ ] Nginx configuration updated
- [ ] Content-Language headers added
- [ ] All domains verified in Google Search Console
- [ ] Sitemaps submitted to GSC
- [ ] Hreflang implementation validated
- [ ] Language detection tested
- [ ] Mobile responsiveness verified
- [ ] RTL support tested (Arabic)
- [ ] CJK rendering verified (Chinese, Japanese, Korean)
- [ ] Google Analytics configured
- [ ] Search performance monitoring set up

---

## Monitoring & Maintenance

### Weekly Tasks
- Monitor indexing status in GSC for each language
- Check for hreflang errors
- Review search performance by language

### Monthly Tasks
- Analyze traffic by language
- Update sitemaps if new calculators added
- Review language-specific search queries
- Monitor mobile usability by language

### Quarterly Tasks
- Conduct SEO audit for each language
- Review and update language-specific metadata
- Analyze competitor strategies per language
- Plan content expansion by language

---

## Performance Optimization

### For RTL Languages (Arabic)
- Test layout with RTL direction
- Verify all UI elements work in RTL
- Check text alignment and spacing
- Test form inputs and buttons

### For CJK Languages (Chinese, Japanese, Korean)
- Verify font rendering
- Test line breaking
- Check character spacing
- Verify search functionality

### For All Languages
- Optimize images for each language
- Test page load speed per language
- Minimize CSS/JS for each variant
- Enable compression for all domains

---

## Common Issues & Solutions

### Issue: Hreflang Tags Not Recognized
**Solution:** 
- Verify tags are in `<head>` section
- Check for typos in language codes
- Ensure URLs are absolute (not relative)
- Validate XML syntax

### Issue: Language Variants Not Indexed
**Solution:**
- Submit sitemap to GSC for each domain
- Check robots.txt allows crawling
- Verify Content-Language headers
- Check for noindex tags

### Issue: Duplicate Content Warnings
**Solution:**
- Add hreflang tags to all variants
- Set canonical URL correctly
- Use x-default hreflang
- Avoid self-referential canonicals

---

## Resources

- [Google Hreflang Guide](https://developers.google.com/search/docs/advanced/crawling/localized-versions)
- [International SEO Best Practices](https://moz.com/learn/seo/international-seo)
- [Hreflang Validator](https://www.aleyda.com/tools/hreflang-validator/)
- [Schema.org Language Support](https://schema.org/Language)

---

**Next Steps:**
1. Implement all changes from this guide
2. Test and validate hreflang implementation
3. Submit sitemaps to Google Search Console
4. Monitor indexing and search performance
5. Proceed with Phase 6: Internal Linking Strategy

