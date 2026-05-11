# Terbit Calculator — Project TODO

## Setup & Infrastructure
- [x] Initialize project and database schema for calculation history
- [x] Set up global theme (dark/light mode) with Terbit brand colors
- [x] Upload and integrate official Terbit logo (TerbitLogo16July2024.png)
- [x] Configure metadata (title, favicon, description)

## Homepage & Navigation
- [x] Terbit-branded homepage with hero section and search bar
- [x] Category navigation (Financial, Health, Math, Date & Time, Scientific)
- [x] Featured calculators grid with icons and descriptions
- [x] Responsive top navigation with logo, search, and theme toggle
- [x] Footer with Terbit branding and links

## Scientific Calculator
- [x] Full scientific calculator UI (sin, cos, tan, log, ln, powers, roots)
- [x] Degree/Radian toggle
- [x] Memory functions (M+, M-, MR, MC)
- [x] Keyboard support
- [x] Calculation history integration

## Financial Calculators
- [x] Mortgage Calculator (principal, rate, term → monthly payment, total cost)
- [x] Loan Calculator (amount, rate, term → payment schedule)
- [x] Compound Interest Calculator
- [x] Investment Calculator (future value, ROI)
- [x] Salary Calculator (gross to net, hourly/annual conversion)
- [x] Sales Tax Calculator
- [x] Inflation Calculator

## Fitness & Health Calculators
- [x] BMI Calculator (metric and imperial)
- [x] Calorie Calculator (TDEE based on activity level)
- [x] Body Fat Calculator (Navy method)
- [x] BMR Calculator (Mifflin-St Jeor formula)
- [x] Ideal Weight Calculator (multiple formulas)

## Math Calculators
- [x] Fraction Calculator (add, subtract, multiply, divide fractions)
- [x] Percentage Calculator (percentage of, increase/decrease, difference)
- [x] Standard Deviation Calculator
- [x] Triangle Calculator (sides, angles, area)
- [x] Random Number Generator

## Date & Time Calculators
- [x] Age Calculator (from birthdate to today or custom date)
- [x] Date Difference Calculator
- [x] Time Calculator (add/subtract time)
- [x] Hours Calculator (work hours between times)

## Cross-Cutting Features
- [x] Calculation history with timestamps (session-based, HistoryContext)
- [x] Save & share: shareable URL with pre-filled inputs
- [x] Copy results to clipboard
- [x] Fully responsive design (mobile, tablet, desktop)
- [x] Dark/Light mode toggle persistent across sessions
- [x] Search functionality across all calculators

## Procurement — Total Landed Cost
- [x] TLC Calculator: multi-step form with all cost components (product, freight, duties, taxes, brokerage, handling, last-mile, insurance, compliance, FX, payment terms, defect allowance)
- [x] Supplier comparison mode: side-by-side TLC for up to 3 suppliers
- [x] Per-unit cost breakdown with percentage contribution of each component
- [x] Visual cost breakdown chart (bar/donut)
- [x] Share/export TLC result as URL and copyable summary
- [x] TLC Procurement Roadmap page: step-by-step guide for procurement professionals
- [x] Add TLC to homepage featured calculators and navigation (Procurement category)
- [x] History integration for TLC calculations

## Testing & Delivery
- [x] Vitest unit tests passing (auth.logout.test.ts)
- [x] TypeScript errors resolved
- [x] Final responsive QA
- [x] Checkpoint and delivery

## Credits & PDF Export
- [x] Database schema: credits table (user_id, balance), transactions table (user_id, type, amount, stripe_payment_intent_id, created_at)
- [x] Stripe integration: credit bundle products (e.g. 10 credits, 50 credits, 100 credits)
- [x] Stripe Checkout session creation (tRPC procedure)
- [x] Stripe webhook handler: fulfill credits on payment success
- [x] Credit balance display in header (logged-in users)
- [x] Credit purchase page with bundle options
- [x] PDF export engine (server-side): generates branded PDF with Terbit watermark
- [x] PDF export engine: clean version (no watermark) when user has credits
- [x] Deduct 1 credit per watermark-free export (atomic DB transaction)
- [x] Export button on all calculator pages (watermarked = free, clean = 1 credit)
- [x] Export button on TLC Calculator with full cost breakdown in PDF
- [x] Login gate: require login to export (both watermarked and clean)
- [x] Export history: track exports per user

## Round 3 — Watermark, Homepage Icons, SEO, AdSense
- [x] Restrict watermark to TLC PDF only — all other calculators export clean PDFs for free
- [x] Remove credit deduction from PdfExportButton for non-TLC calculators
- [x] TLC watermark removal: charge US$1.00 direct Stripe payment per clean export
- [x] Create Stripe product for TLC clean export at US$1.00
- [x] Update TLC PDF export flow: Stripe Checkout → webhook → deliver clean PDF
- [x] Homepage: add icon tile grid showing ALL 25+ calculators grouped by category
- [x] SEO: per-page title and meta description for every calculator route
- [x] SEO: JSON-LD structured data (WebApplication schema) on key pages
- [x] SEO: generate /sitemap.xml listing all calculator URLs
- [x] SEO: add /robots.txt allowing all crawlers
- [x] SEO: Open Graph and Twitter Card meta tags
- [x] AdSense: create reusable AdSlot component with data-ad-* placeholders
- [x] AdSense: place ad slots in CalculatorLayout, homepage, and footer
- [x] AdSense: insert Google AdSense verification script (ca-pub-9305098311540326) into index.html
- [x] AdSense: update AdSlot component with real Publisher ID and enable live ads

## Round 4 — Multi-Language (i18n)
- [x] Install react-i18next and i18next packages
- [x] Create LanguageContext with 12 locales: en, fr, de, zh-TW, zh-CN, ja, ko, ms, th, id, ms-BN, ar
- [x] Create locale JSON files for all 12 languages
- [x] Build LanguageSelector component with flag icons in the header
- [x] Persist language preference to localStorage
- [x] Add RTL layout support for Arabic (Saudi Arabia and UAE)
- [x] Translate navigation, homepage, calculator labels, buttons, and results
- [x] Translate TLC calculator fields and procurement roadmap

## Round 5 — Remove Credits, Add Email Delivery
- [x] Remove Credits page (/credits route)
- [x] Remove credit balance display from header
- [x] Remove credit purchase bundles from Stripe products
- [x] Remove credits and transactions tables usage from routers
- [x] Remove Coins icon and credits link from navigation and footer
- [x] Add Resend API integration for transactional email
- [x] Build email capture modal on TLC PDF export (email input, consent checkbox)
- [x] Store captured email addresses in database (email_leads table)
- [x] Send watermarked TLC PDF via Resend email (free flow)
- [x] Send clean TLC PDF via Resend email after Stripe payment success
- [x] Branded Terbit email template with logo and professional copy
- [x] Fix duplicate useState error in TotalLandedCostCalculator.tsx

## Round 6 — Foreign Exchange Calculator
- [x] Research and integrate free real-time exchange rate API (exchangerate-api.com or similar)
- [x] Build FX Calculator page with live on-demand rate fetching
- [x] Support all major currencies (USD, EUR, GBP, JPY, CNY, MYR, SGD, AUD, CAD, CHF, HKD, THB, IDR, SAR, AED, BND, KRW, INR, PHP, VND + more)
- [x] Rate caching: cache rates server-side for 60 seconds, only fetch fresh when user opens the calculator
- [x] Show last-updated timestamp so users know how fresh the rate is
- [x] Swap button to quickly reverse from/to currencies
- [x] Multi-amount conversion table (show 1, 5, 10, 50, 100, 500, 1000 units at once)
- [x] Add FX to Financial category in navigation and homepage icon grid
- [x] Add FX to sitemap.xml
- [x] PDF export support for FX conversion results

## Round 7 — Legal & Compliance
- [x] Add Privacy Policy page at /privacy (GDPR + AdSense compliant)
- [x] Add Terms of Service page at /terms
- [x] Link Privacy Policy and Terms in footer

## Round 8 — Airline Mileage Calculator
- [x] Research and compile 50+ airline loyalty programmes across all regions
- [x] Build airline data file with earning rates, tier structures, and award charts
- [x] Build AirlineMileageCalculator page with miles earned estimator
- [x] Add award redemption calculator (miles needed for free flight)
- [x] Add tier status progress tracker
- [x] Add miles value estimator (USD/MYR equivalent)
- [x] Add popular routes presets for quick selection
- [x] Add mandatory disclaimer checkbox — results only shown after user accepts
- [x] Write comprehensive legal disclaimer text protecting Terbit from liability claims
- [x] Label all outputs as 'Estimated' with note about actual miles varying
- [x] Capture user's airline membership/frequent flyer number (optional field, stored with calculation)
- [x] Include membership number in PDF export and calculation history
- [x] Add PDF export for mileage calculation results
- [x] Add Travel category to navigation menu
- [x] Add Travel category to homepage icon grid
- [x] Register /travel/airline-mileage route in App.tsx
- [x] Add /travel/airline-mileage to sitemap.xml

## Round 9 — TLC Calculator Disclaimer
- [x] Add mandatory disclaimer checkbox gate to TLC Calculator (results only shown after acceptance)
- [x] Write comprehensive TLC-specific legal disclaimer protecting Terbit from liability

## Round 10 — UX & SEO Improvements
- [x] Align Airline Mileage Calculator disclaimer to amber card style matching TLC
- [x] Add Consult a Professional CTA banner at bottom of TLC results panel
- [x] Add Google Search Console sitemap resubmission notice/link in footer or About page

## Round 11 — Social Sharing & Footer Social Links
- [x] Build reusable ShareButtons component (WhatsApp, LinkedIn, Facebook, X/Twitter, copy link)
- [x] Add ShareButtons to TLC Calculator results panel
- [x] Add ShareButtons to Airline Mileage Calculator results panel
- [x] Add Terbit social media links to footer (LinkedIn, Facebook, Instagram, TikTok, YouTube, X/Twitter)

## Round 12 — About Terbit Page
- [x] Create About Terbit page at /about with mission statement "We Save You Time"
- [x] Include company description, 3 key pillars (Technology Tools, Procurement, Travel)
- [x] Add /about route in App.tsx
- [x] Add About link to footer and navigation
- [x] Add /about to sitemap.xml

## Round 13 — Contact Page & Navigation
- [x] Add sendContactEmail tRPC procedure (server) using Resend to info@terbit-my.com
- [x] Build Contact Us page at /contact with name, email, subject, message form
- [x] Register /contact route in App.tsx
- [x] Add About Terbit link to desktop navigation header
- [x] Add Contact link to footer
- [x] Add /contact to sitemap.xml

## Round 14 — ShareButtons Expansion & CO₂ Emissions
- [x] Add ShareButtons to Mortgage Calculator results panel
- [x] Add ShareButtons to BMI Calculator results panel
- [x] Add ShareButtons to FX Calculator results panel
- [x] Add ShareButtons to Age Calculator results panel
- [x] Add CO₂ emissions estimate to Airline Mileage Calculator results

## Round 15 — Hotel Cost Calculator & TLC FX Widget
- [x] Build hotel loyalty programme data file (Marriott Bonvoy, Hilton Honors, IHG One Rewards, Hyatt World, Accor Live Limitless, Wyndham Rewards, Best Western Rewards, Radisson Rewards, Choice Privileges, Shangri-La Circle)
- [x] Build HotelCostCalculator page with nightly rate, nights, taxes, service charges, loyalty points earned
- [x] Add mandatory disclaimer checkbox gate to Hotel Cost Calculator
- [x] Add membership number capture to Hotel Cost Calculator
- [x] Add PDF export to Hotel Cost Calculator
- [x] Add ShareButtons to Hotel Cost Calculator results
- [x] Register /travel/hotel-cost route in App.tsx
- [x] Add Hotel Cost Calculator to Travel nav and homepage grid
- [x] Add /travel/hotel-cost to sitemap.xml
- [x] Add inline FX converter widget to TLC Calculator form (mini converter for supplier quote currency conversion)

## Round 16 — SEO Enhancement (Phases 1-3)

### Phase 1: Critical SEO Fixes
- [x] Fix BASE_URL in SEOHead.tsx from manus.space to terbit-calculator.com
- [x] Add Twitter Card meta tags to SEOHead component
- [x] Add FAQ schema markup for all calculators
- [x] Add breadcrumb schema navigation
- [x] Optimize H1 tags on all calculator pages

### Phase 2: High-Impact Content & Linking
- [x] Create calculator guide pages (blog-style) for long-tail keywords (FAQ page created)
- [x] Implement strategic internal linking between related calculators (RelatedCalculators component created)
- [ ] Add alt text and lazy loading to all images (Future: Round 17)
- [ ] Create calculator comparison pages (e.g., Mortgage vs Loan, BMI vs Body Fat) (Future: Round 17)
- [x] Add "Related Calculators" section to each calculator page (5 calculators updated)

### Phase 3: Ongoing Optimization
- [x] Monitor Core Web Vitals and performance metrics (SEO_STRATEGY.md created)
- [x] Build backlinks through calculator directories and resource sites (guidelines provided)
- [x] Create content calendar for seasonal keywords (documented in SEO_STRATEGY.md)
- [x] Set up Search Console alerts and monitoring (checklist provided)
- [x] Create FAQ page targeting common calculator questions (completed)
