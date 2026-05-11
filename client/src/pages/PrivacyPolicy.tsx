import SEOHead from "../components/SEOHead";
import { Link } from "wouter";

export default function PrivacyPolicy() {
  const lastUpdated = "2 May 2025";
  const contactEmail = "privacy@terbit-my.com";
  const siteUrl = "https://terbit-calculator.com";
  const siteName = "Terbit Calculator";

  return (
    <>
      <SEOHead
        title="Privacy Policy — Terbit Calculator"
        description="Read the Terbit Calculator Privacy Policy to understand how we collect, use, and protect your personal information when you use our free online calculators."
        canonicalPath="/privacy"
      />

      <div className="min-h-screen bg-background">
        {/* Header Banner */}
        <div className="bg-[var(--terbit-gradient)] py-12 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Privacy Policy</h1>
            <p className="text-green-100 text-sm">Last updated: {lastUpdated}</p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-4 py-12 space-y-10">

          {/* Introduction */}
          <section>
            <p className="text-foreground/80 leading-relaxed">
              Welcome to <strong>{siteName}</strong> ("{siteUrl}"). We are committed to protecting your privacy. This Privacy Policy explains what information we collect, how we use it, and your rights regarding your data. By using our website, you agree to the practices described in this policy.
            </p>
          </section>

          {/* 1. Information We Collect */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">1. Information We Collect</h2>
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <div>
                <h3 className="font-semibold text-foreground mb-1">a) Information You Provide</h3>
                <p>When you use our PDF export feature, you may voluntarily provide your email address to receive your calculation report. We use this solely to deliver the requested document.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">b) Automatically Collected Information</h3>
                <p>When you visit our website, we may automatically collect certain technical information, including your IP address, browser type, operating system, referring URLs, pages visited, and the date and time of your visit. This data is collected through cookies and similar tracking technologies.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">c) Payment Information</h3>
                <p>When you make a payment (e.g., for a watermark-free PDF export), your payment is processed securely by <strong>Stripe</strong>. We do not store your credit card number, CVV, or full payment details on our servers. We only retain a transaction reference ID for record-keeping purposes.</p>
              </div>
            </div>
          </section>

          {/* 2. Cookies and Advertising */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">2. Cookies and Advertising</h2>
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>
                We use <strong>Google AdSense</strong> to display advertisements on our website. Google AdSense uses cookies to serve ads based on your prior visits to our website and other websites on the internet. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to our site and/or other sites on the internet.
              </p>
              <p>
                You may opt out of personalised advertising by visiting{" "}
                <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-[var(--terbit-green)] hover:underline font-medium">
                  Google Ads Settings
                </a>. Alternatively, you can opt out of a third-party vendor's use of cookies for personalised advertising by visiting{" "}
                <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-[var(--terbit-green)] hover:underline font-medium">
                  www.aboutads.info
                </a>.
              </p>
              <p>We also use essential cookies to remember your language preference and dark/light mode setting. These cookies do not track you across other websites.</p>
            </div>
          </section>

          {/* 3. How We Use Your Information */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">3. How We Use Your Information</h2>
            <div className="text-foreground/80 leading-relaxed space-y-2">
              <p>We use the information we collect to:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Deliver PDF reports to your email address when requested</li>
                <li>Process payments securely via Stripe</li>
                <li>Improve the functionality and performance of our calculators</li>
                <li>Analyse site traffic and usage patterns to enhance user experience</li>
                <li>Display relevant advertisements through Google AdSense</li>
                <li>Comply with legal obligations</li>
              </ul>
              <p className="mt-3">We do <strong>not</strong> sell, rent, or trade your personal information to third parties for their marketing purposes.</p>
            </div>
          </section>

          {/* 4. Third-Party Services */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">4. Third-Party Services</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-foreground/80 border border-border rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-muted text-foreground font-semibold">
                    <th className="text-left px-4 py-3">Service</th>
                    <th className="text-left px-4 py-3">Purpose</th>
                    <th className="text-left px-4 py-3">Privacy Policy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-3 font-medium">Google AdSense</td>
                    <td className="px-4 py-3">Display advertisements</td>
                    <td className="px-4 py-3">
                      <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[var(--terbit-green)] hover:underline">policies.google.com</a>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Stripe</td>
                    <td className="px-4 py-3">Payment processing</td>
                    <td className="px-4 py-3">
                      <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[var(--terbit-green)] hover:underline">stripe.com/privacy</a>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Resend</td>
                    <td className="px-4 py-3">Transactional email delivery</td>
                    <td className="px-4 py-3">
                      <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[var(--terbit-green)] hover:underline">resend.com/legal</a>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Frankfurter API</td>
                    <td className="px-4 py-3">Live exchange rate data</td>
                    <td className="px-4 py-3">
                      <a href="https://www.frankfurter.app" target="_blank" rel="noopener noreferrer" className="text-[var(--terbit-green)] hover:underline">frankfurter.app</a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 5. Data Retention */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">5. Data Retention</h2>
            <p className="text-foreground/80 leading-relaxed">
              We retain email addresses provided for PDF delivery for a maximum of 12 months, after which they are deleted. Payment transaction references are retained for 7 years as required by financial regulations. Calculation data entered into our calculators is processed in your browser and on our servers temporarily — we do not permanently store your calculation inputs.
            </p>
          </section>

          {/* 6. Your Rights (GDPR) */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">6. Your Rights</h2>
            <p className="text-foreground/80 leading-relaxed mb-3">
              Depending on your location, you may have the following rights regarding your personal data:
            </p>
            <ul className="list-disc list-inside space-y-1 text-foreground/80 ml-2">
              <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
              <li><strong>Correction:</strong> Request correction of inaccurate data</li>
              <li><strong>Deletion:</strong> Request deletion of your personal data ("right to be forgotten")</li>
              <li><strong>Objection:</strong> Object to the processing of your data for direct marketing</li>
              <li><strong>Portability:</strong> Request your data in a machine-readable format</li>
              <li><strong>Withdraw consent:</strong> Withdraw consent for cookie-based tracking at any time</li>
            </ul>
            <p className="text-foreground/80 leading-relaxed mt-3">
              To exercise any of these rights, please contact us at{" "}
              <a href={`mailto:${contactEmail}`} className="text-[var(--terbit-green)] hover:underline font-medium">{contactEmail}</a>.
            </p>
          </section>

          {/* 7. Children's Privacy */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">7. Children's Privacy</h2>
            <p className="text-foreground/80 leading-relaxed">
              Our website is not directed at children under the age of 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us and we will promptly delete it.
            </p>
          </section>

          {/* 8. Security */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">8. Security</h2>
            <p className="text-foreground/80 leading-relaxed">
              We implement industry-standard security measures to protect your information, including HTTPS encryption for all data transmitted between your browser and our servers. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          {/* 9. Changes to This Policy */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">9. Changes to This Policy</h2>
            <p className="text-foreground/80 leading-relaxed">
              We may update this Privacy Policy from time to time. When we do, we will revise the "Last updated" date at the top of this page. We encourage you to review this policy periodically to stay informed about how we protect your information.
            </p>
          </section>

          {/* 10. Contact */}
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4 pb-2 border-b border-border">10. Contact Us</h2>
            <p className="text-foreground/80 leading-relaxed">
              If you have any questions, concerns, or requests regarding this Privacy Policy, please contact us:
            </p>
            <div className="mt-4 p-4 bg-muted/40 rounded-lg border border-border text-foreground/80 space-y-1">
              <p><strong>Terbit</strong></p>
              <p>Website: <a href={siteUrl} className="text-[var(--terbit-green)] hover:underline">{siteUrl}</a></p>
              <p>Email: <a href={`mailto:${contactEmail}`} className="text-[var(--terbit-green)] hover:underline">{contactEmail}</a></p>
            </div>
          </section>

          {/* Back to Home */}
          <div className="pt-4 border-t border-border">
            <Link href="/" className="inline-flex items-center gap-2 text-[var(--terbit-green)] hover:underline font-medium text-sm">
              ← Back to Terbit Calculator
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}
