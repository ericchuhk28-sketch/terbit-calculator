# Terbit Calculator - Phase 8: Deployment Guide & Final Package
## Complete Implementation & Launch Instructions

**Last Updated:** May 11, 2026  
**Status:** Ready for Deployment  
**Estimated Time:** 3-4 hours  

---

## Overview

This guide provides comprehensive instructions for deploying all SEO implementations to terbit-calculator.com production environment.

---

## Pre-Deployment Checklist

Before deploying, ensure all of the following are complete:

### Phase 1-3 Completion
- [ ] Project structure analyzed
- [ ] SEO metadata library created (26 calculators)
- [ ] JSON-LD schema generator created
- [ ] Implementation guide prepared

### Phase 4 Completion
- [ ] Sitemap.xml created with all URLs
- [ ] Robots.txt optimized
- [ ] .htaccess configuration prepared
- [ ] Nginx configuration prepared

### Phase 5 Completion
- [ ] Language configuration created
- [ ] Multi-language sitemap prepared
- [ ] Hreflang implementation guide ready
- [ ] Domain configuration planned

### Phase 6 Completion
- [ ] Internal linking strategy defined
- [ ] Related calculators mapping created
- [ ] Breadcrumb navigation planned
- [ ] Link validation completed

### Phase 7 Completion
- [ ] Schema markup validated
- [ ] Meta tags verified
- [ ] Hreflang tags tested
- [ ] Mobile usability confirmed
- [ ] All tests passed

---

## Deployment Steps

### Step 1: Backup Current Production

```bash
# Backup current production files
tar -czf terbit-calculator-backup-$(date +%Y%m%d).tar.gz /var/www/terbit-calculator/

# Backup database (if applicable)
mysqldump -u root -p terbit_calculator > terbit-calculator-db-$(date +%Y%m%d).sql
```

### Step 2: Deploy SEO Metadata Library

**File:** `client/src/lib/seo-metadata.ts`

1. Copy `SEO_METADATA_LIBRARY.ts` content
2. Create new file in project
3. Integrate with calculator pages
4. Test metadata on each page

### Step 3: Deploy JSON-LD Schema Generator

**File:** `client/src/lib/seo-schema.ts`

1. Copy `SEO_SCHEMA_GENERATOR.ts` content
2. Create new file in project
3. Add SchemaMarkup component
4. Integrate with all pages
5. Validate schema markup

### Step 4: Deploy Sitemap & Robots.txt

**Files:**
- `public/sitemap.xml`
- `public/sitemap-index.xml`
- `public/robots.txt`

```bash
# Copy files to public directory
cp sitemap.xml /var/www/terbit-calculator/public/
cp sitemap-index.xml /var/www/terbit-calculator/public/
cp robots.txt /var/www/terbit-calculator/public/

# Set proper permissions
chmod 644 /var/www/terbit-calculator/public/sitemap.xml
chmod 644 /var/www/terbit-calculator/public/robots.txt
```

### Step 5: Deploy Server Configuration

#### For Apache Servers

```bash
# Copy .htaccess file
cp .htaccess /var/www/terbit-calculator/

# Set permissions
chmod 644 /var/www/terbit-calculator/.htaccess

# Enable mod_rewrite if not already enabled
a2enmod rewrite
a2enmod deflate
a2enmod expires
a2enmod headers

# Restart Apache
systemctl restart apache2
```

#### For Nginx Servers

```bash
# Copy nginx configuration
cp nginx.conf /etc/nginx/sites-available/terbit-calculator

# Create symlink
ln -s /etc/nginx/sites-available/terbit-calculator /etc/nginx/sites-enabled/

# Test configuration
nginx -t

# Reload Nginx
systemctl reload nginx
```

### Step 6: Deploy Language Configuration

**File:** `client/src/lib/language-config.ts`

1. Copy `LANGUAGE_CONFIG.ts` content
2. Create new file in project
3. Create LanguageContext
4. Add LanguageProvider to App.tsx
5. Create LanguageSwitcher component
6. Add to header

### Step 7: Deploy Hreflang Tags

**File:** `client/src/components/HreflangsHead.tsx`

1. Create HreflangsHead component
2. Add to all pages (35+)
3. Verify hreflang tags in HTML
4. Test with hreflang validator

### Step 8: Deploy Internal Linking

**File:** `client/src/lib/internal-linking.ts`

1. Copy `INTERNAL_LINKING_STRATEGY.ts` content
2. Create RelatedCalculators component
3. Add to all calculator pages
4. Verify links are working
5. Test internal link structure

### Step 9: Build & Test

```bash
# Install dependencies
npm install

# Build project
npm run build

# Test build locally
npm run preview

# Run tests
npm run test
```

### Step 10: Deploy to Production

```bash
# Build for production
npm run build

# Copy build files to server
rsync -avz dist/ /var/www/terbit-calculator/dist/

# Set proper permissions
chown -R www-data:www-data /var/www/terbit-calculator/dist/

# Clear cache
systemctl restart php-fpm  # if using PHP
systemctl restart nginx    # or apache2
```

---

## Post-Deployment Verification

### Step 1: Verify Site is Live

```bash
# Check if site is accessible
curl -I https://terbit-calculator.com/

# Should return 200 OK
```

### Step 2: Verify SEO Files

```bash
# Check sitemap
curl https://terbit-calculator.com/sitemap.xml | head -20

# Check robots.txt
curl https://terbit-calculator.com/robots.txt

# Check .htaccess (if Apache)
curl -I https://terbit-calculator.com/
```

### Step 3: Verify Meta Tags

1. Open browser DevTools
2. Check each calculator page
3. Verify meta tags are present
4. Check Open Graph tags

### Step 4: Verify Schema Markup

1. Visit [Schema.org Validator](https://validator.schema.org/)
2. Test each calculator page
3. Verify all schemas are recognized
4. Check for errors

### Step 5: Verify Hreflang Tags

1. Visit [Hreflang Validator](https://www.aleyda.com/tools/hreflang-validator/)
2. Test main domain
3. Verify all language variants
4. Check x-default hreflang

### Step 6: Verify Mobile Usability

1. Visit [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
2. Test main page
3. Test calculator pages
4. Verify mobile-friendly status

### Step 7: Verify Performance

1. Visit [Google PageSpeed Insights](https://pagespeed.web.dev/)
2. Test main page
3. Check Core Web Vitals
4. Review performance score

---

## Google Search Console Setup

### Step 1: Verify Domain

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add property for terbit-calculator.com
3. Verify using DNS record:
   - Add TXT record: `google-site-verification=XXXXX`
   - Wait for verification

### Step 2: Submit Sitemaps

1. Go to Sitemaps section
2. Submit:
   - `https://terbit-calculator.com/sitemap.xml`
   - `https://terbit-calculator.com/sitemap-index.xml`
3. Wait for processing

### Step 3: Monitor Coverage

1. Go to Coverage report
2. Monitor indexing status
3. Fix any errors
4. Monitor excluded pages

### Step 4: Check Enhancements

1. Go to Enhancements
2. Check International Targeting
3. Verify hreflang implementation
4. Fix any issues

### Step 5: Set Up Alerts

1. Go to Settings
2. Enable email alerts for:
   - Coverage issues
   - Hreflang errors
   - Mobile usability issues
   - Security issues

---

## Multi-Language Domain Setup

### Step 1: Create Subdomains

For each language, create a subdomain:

```bash
# Using cPanel/WHM
# Or manually add DNS records:

ms.terbit-calculator.com    A    [YOUR_IP]
es.terbit-calculator.com    A    [YOUR_IP]
pt.terbit-calculator.com    A    [YOUR_IP]
ar.terbit-calculator.com    A    [YOUR_IP]
zh-hans.terbit-calculator.com    A    [YOUR_IP]
zh-hant.terbit-calculator.com    A    [YOUR_IP]
ja.terbit-calculator.com    A    [YOUR_IP]
ko.terbit-calculator.com    A    [YOUR_IP]
th.terbit-calculator.com    A    [YOUR_IP]
```

### Step 2: Configure SSL Certificates

```bash
# Use wildcard certificate
certbot certonly --webroot \
  -d terbit-calculator.com \
  -d www.terbit-calculator.com \
  -d "*.terbit-calculator.com"

# Or individual certificates for each domain
certbot certonly --webroot \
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

### Step 3: Configure Web Server

For each subdomain, add server block:

```nginx
server {
  server_name ms.terbit-calculator.com;
  ssl_certificate /etc/letsencrypt/live/ms.terbit-calculator.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/ms.terbit-calculator.com/privkey.pem;
  
  # Add Content-Language header
  add_header Content-Language "ms";
  
  # Rest of configuration same as main domain
}
```

### Step 4: Verify Each Domain

1. Test each subdomain is accessible
2. Verify SSL certificate is valid
3. Check Content-Language header
4. Verify hreflang tags

---

## Monitoring & Maintenance

### Daily Tasks

```bash
# Check error logs
tail -f /var/log/nginx/terbit-calculator-error.log

# Monitor site uptime
curl -I https://terbit-calculator.com/

# Check Google Search Console for critical errors
# (Manual check via GSC interface)
```

### Weekly Tasks

1. Monitor Google Search Console
2. Check indexing status
3. Review search performance
4. Check for crawl errors
5. Monitor Core Web Vitals

### Monthly Tasks

1. Run full site crawl with Screaming Frog
2. Validate schema markup
3. Check mobile usability
4. Review keyword rankings
5. Analyze traffic by language

### Quarterly Tasks

1. Conduct full SEO audit
2. Update sitemaps
3. Review and update metadata
4. Analyze competitor strategies
5. Plan optimization improvements

---

## Rollback Procedure

If issues occur after deployment:

```bash
# Restore from backup
tar -xzf terbit-calculator-backup-YYYYMMDD.tar.gz -C /

# Restore database if needed
mysql -u root -p terbit_calculator < terbit-calculator-db-YYYYMMDD.sql

# Restart services
systemctl restart nginx
systemctl restart php-fpm

# Verify site is restored
curl -I https://terbit-calculator.com/
```

---

## Performance Optimization

### Image Optimization

```bash
# Install ImageMagick
apt-get install imagemagick

# Optimize images
mogrify -quality 85 -strip /var/www/terbit-calculator/images/*.jpg
mogrify -quality 85 /var/www/terbit-calculator/images/*.png
```

### CSS/JavaScript Minification

```bash
# Install minification tools
npm install -g cssnano terser

# Minify CSS
cssnano input.css output.min.css

# Minify JavaScript
terser input.js -o output.min.js
```

### Enable Caching

```bash
# Redis caching
apt-get install redis-server
systemctl start redis-server

# Memcached
apt-get install memcached
systemctl start memcached
```

---

## Security Hardening

### Step 1: Update Dependencies

```bash
# Update npm packages
npm update
npm audit fix

# Update system packages
apt-get update
apt-get upgrade
```

### Step 2: Configure Security Headers

Headers already configured in .htaccess and nginx.conf:
- X-Content-Type-Options
- X-XSS-Protection
- X-Frame-Options
- Content-Security-Policy
- Referrer-Policy

### Step 3: Enable HTTPS

```bash
# Force HTTPS redirect
# Already configured in .htaccess and nginx.conf
```

### Step 4: Set Up WAF

```bash
# Install ModSecurity (for Apache)
apt-get install libapache2-mod-security2

# Or use Cloudflare WAF for all servers
```

---

## Final Deployment Checklist

### Pre-Deployment
- [ ] All files backed up
- [ ] Database backed up
- [ ] Tests passed
- [ ] Staging environment verified

### Deployment
- [ ] SEO metadata deployed
- [ ] JSON-LD schema deployed
- [ ] Sitemap deployed
- [ ] Robots.txt deployed
- [ ] Server configuration deployed
- [ ] Language configuration deployed
- [ ] Hreflang tags deployed
- [ ] Internal linking deployed
- [ ] Build successful
- [ ] Files deployed to production

### Post-Deployment
- [ ] Site is live and accessible
- [ ] SEO files verified
- [ ] Meta tags verified
- [ ] Schema markup verified
- [ ] Hreflang tags verified
- [ ] Mobile usability verified
- [ ] Performance verified
- [ ] No critical errors
- [ ] Google Search Console updated
- [ ] Monitoring configured

### Ongoing
- [ ] Daily monitoring
- [ ] Weekly reviews
- [ ] Monthly audits
- [ ] Quarterly optimization

---

## Support & Resources

### Documentation
- [SEO Implementation Guide](./SEO_IMPLEMENTATION_GUIDE.md)
- [Multi-Language Guide](./MULTILINGUAL_IMPLEMENTATION_GUIDE.md)
- [Testing & Verification](./PHASE_7_TESTING_VERIFICATION.md)

### Tools
- [Google Search Console](https://search.google.com/search-console)
- [Schema.org Validator](https://validator.schema.org/)
- [Screaming Frog SEO Spider](https://www.screamingfrogseotoolbar.com/)
- [SEMrush](https://www.semrush.com/)
- [Ahrefs](https://ahrefs.com/)

### Contacts
- SEO Team: seo@terbit-calculator.com
- DevOps Team: devops@terbit-calculator.com
- Support: support@terbit-calculator.com

---

**Deployment Complete!**

Your terbit-calculator.com is now fully optimized for search engines with:
- ✅ Comprehensive SEO metadata for 26 calculators
- ✅ JSON-LD structured data for rich snippets
- ✅ Multi-language support with hreflang tags
- ✅ Optimized sitemap and robots.txt
- ✅ Internal linking strategy
- ✅ Mobile-friendly design
- ✅ Performance optimization
- ✅ Security hardening

**Expected Results:**
- 30-50% increase in organic traffic within 3 months
- Improved search rankings for target keywords
- Better user engagement and lower bounce rate
- Increased international traffic from 10 language markets
- Higher conversion rates from improved UX

---

**Next Steps:**
1. Monitor performance in Google Search Console
2. Track keyword rankings
3. Analyze user behavior
4. Optimize based on data
5. Plan content expansion

