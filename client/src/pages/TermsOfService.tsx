import SEOHead from "../components/SEOHead";
import { Link } from "wouter";

export default function TermsOfService() {
  const lastUpdated = "2 May 2025";
  const contactEmail = "legal@terbit-my.com";
  const siteUrl = "https://terbit-calculator.com";
  const siteName = "Terbit Calculator";

  return (
    <>
      <SEOHead
        title="Terms of Service — Terbit Calculator"
        description="Read the Terbit Calculator Terms of Service to understand the rules and conditions for using our free online calculators."
        canonicalPath="/terms"
      />

      <div className="min-h-screen bg-background">
        {/* Header Banner */}
        <div className="bg-[var(--terbit-gradient)] py-12 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Terms of Service</h1>
            <p className="text-green-100 text-sm">Last updated: {lastUpdated}</p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-4 py-12 space-y-10">

          {/* Introduction */}
          <section>
            <p className="text-foreground/80 leading-relaxed">
              Welcome to <strong>{siteName}</strong>. By accessing or using our website at <a href={siteUrl} className="text-[var(--terbit-green)] hover:underline">{siteUrl}</a>, you agree to be bound by these Terms of Service. Please read them carefully before using our services. If you do not agree to these terms, please do not use our website.
            </p>
          </section>

          {/* 1. Use of Service */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">1. Use of Service</h2>
            <div className="space-y-3 text-foreground/80 leading-relaxed">
              <p>Terbit Calculator provides free online calculators for informational and educational purposes only. You may use our calculators for personal, non-commercial purposes subject to these Terms.</p>
              <p>You agree not to:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Use the service for any unlawful purpose or in violation of any regulations</li>
                <li>Attempt to gain unauthorised access to any part of our systems</li>
                <li>Scrape, crawl, or systematically extract data from our website without permission</li>
                <li>Reproduce, distribute, or commercially exploit our calculator tools without written consent</li>
                <li>Transmit any harmful, offensive, or disruptive content through our services</li>
              </ul>
            </div>
          </section>

          {/* 2. Accuracy of Calculations */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">2. Accuracy of Calculations</h2>
            <div className="space-y-3 text-foreground/80 leading-relaxed">
              <p>
                Our calculators are designed to provide <strong>general estimates and informational results only</strong>. While we strive for accuracy, the results produced by Terbit Calculator should not be relied upon as a substitute for professional financial, medical, legal, or other expert advice.
              </p>
              <p>
                In particular, financial calculators (mortgage, loan, investment, salary, FX rates) use standard formulas and publicly available data. Results may differ from actual figures due to factors such as changing interest rates, tax regulations, fees, and individual circumstances.
              </p>
              <p>
                Always consult a qualified professional before making financial, health, or procurement decisions based on our calculator results.
              </p>
            </div>
          </section>

          {/* 3. Payments */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">3. Payments and Refunds</h2>
            <div className="space-y-3 text-foreground/80 leading-relaxed">
              <p>
                Certain features, such as the watermark-free PDF export for the Total Landed Cost (TLC) Calculator, require a one-time payment of <strong>US$1.00</strong>. Payments are processed securely by <strong>Stripe</strong>.
              </p>
              <p>
                Due to the digital nature of the product (an instantly delivered PDF), <strong>all sales are final and non-refundable</strong> once the PDF has been delivered to your email address. If you experience a technical issue and did not receive your PDF, please contact us at <a href={`mailto:${contactEmail}`} className="text-[var(--terbit-green)] hover:underline">{contactEmail}</a> within 7 days and we will resolve the issue.
              </p>
            </div>
          </section>

          {/* 4. Intellectual Property */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">4. Intellectual Property</h2>
            <p className="text-foreground/80 leading-relaxed">
              All content on this website, including but not limited to the Terbit brand, logo, calculator designs, text, and code, is the intellectual property of Terbit and is protected by applicable copyright and trademark laws. You may not reproduce, modify, or distribute any content from this website without our prior written permission.
            </p>
          </section>

          {/* 5. Third-Party Services */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">5. Third-Party Services and Links</h2>
            <p className="text-foreground/80 leading-relaxed">
              Our website may contain links to third-party websites or services, including Google AdSense advertisements. We are not responsible for the content, privacy practices, or terms of any third-party sites. Clicking on advertisements or external links is at your own discretion and risk. We do not endorse any advertised products or services.
            </p>
          </section>

          {/* 6. Advertising */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">6. Advertising</h2>
            <p className="text-foreground/80 leading-relaxed">
              Terbit Calculator displays advertisements served by <strong>Google AdSense</strong>. These ads help us keep our calculators free for all users. We do not control the content of advertisements shown on our site. If you encounter an advertisement that you believe is inappropriate or misleading, please report it to us at <a href={`mailto:${contactEmail}`} className="text-[var(--terbit-green)] hover:underline">{contactEmail}</a>.
            </p>
          </section>

          {/* 7. Disclaimer of Warranties */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">7. Disclaimer of Warranties</h2>
            <p className="text-foreground/80 leading-relaxed">
              The service is provided on an <strong>"as is" and "as available"</strong> basis without any warranties of any kind, either express or implied. We do not warrant that the service will be uninterrupted, error-free, or free of viruses or other harmful components. We expressly disclaim all warranties, including implied warranties of merchantability, fitness for a particular purpose, and non-infringement.
            </p>
          </section>

          {/* 8. Limitation of Liability */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">8. Limitation of Liability</h2>
            <p className="text-foreground/80 leading-relaxed">
              To the fullest extent permitted by law, Terbit shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of, or inability to use, our calculators or services — including but not limited to financial losses, data loss, or business interruption — even if we have been advised of the possibility of such damages.
            </p>
          </section>

          {/* 9. Changes to Terms */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">9. Changes to These Terms</h2>
            <p className="text-foreground/80 leading-relaxed">
              We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to the website with an updated "Last updated" date. Your continued use of the website after any changes constitutes your acceptance of the new terms.
            </p>
          </section>

          {/* 10. Governing Law */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">10. Governing Law</h2>
            <p className="text-foreground/80 leading-relaxed">
              These Terms of Service shall be governed by and construed in accordance with the laws of Malaysia, without regard to its conflict of law provisions. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts of Malaysia.
            </p>
          </section>

          {/* 11. Contact */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">11. Contact Us</h2>
            <p className="text-foreground/80 leading-relaxed">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <div className="mt-4 p-4 bg-muted/40 rounded-lg border border-border text-foreground/80 space-y-1">
              <p><strong>Terbit</strong></p>
              <p>Website: <a href={siteUrl} className="text-[var(--terbit-green)] hover:underline">{siteUrl}</a></p>
              <p>Email: <a href={`mailto:${contactEmail}`} className="text-[var(--terbit-green)] hover:underline">{contactEmail}</a></p>
            </div>
          </section>

          {/* Navigation links */}
          <div className="pt-4 border-t border-border flex flex-wrap gap-4">
            <Link href="/privacy" className="inline-flex items-center gap-2 text-[var(--terbit-green)] hover:underline font-medium text-sm">
              Privacy Policy
            </Link>
            <Link href="/" className="inline-flex items-center gap-2 text-[var(--terbit-green)] hover:underline font-medium text-sm">
              ← Back to Terbit Calculator
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}
