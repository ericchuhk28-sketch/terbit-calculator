import { useState } from "react";
import SEOHead from "@/components/SEOHead";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import {
  Mail,
  MessageSquare,
  Clock,
  MapPin,
  CheckCircle2,
  Send,
  Globe,
  Phone,
} from "lucide-react";

const CONTACT_INFO = [
  {
    icon: Mail,
    label: "Email Us",
    value: "info@terbit-my.com",
    href: "mailto:info@terbit-my.com",
    description: "For general enquiries and partnerships",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "1–2 Business Days",
    href: null,
    description: "We aim to reply promptly to all messages",
  },
  {
    icon: Globe,
    label: "Website",
    value: "terbit-calculator.com",
    href: "https://terbit-calculator.com",
    description: "Explore our 26+ free calculators",
  },
];

const ENQUIRY_TYPES = [
  "General Enquiry",
  "Procurement Consulting",
  "Partnership Opportunity",
  "Technical Support",
  "Feedback & Suggestions",
  "Media & Press",
  "Other",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: ENQUIRY_TYPES[0],
    customSubject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const sendEnquiry = trpc.contact.sendEnquiry.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      setForm({ name: "", email: "", subject: ENQUIRY_TYPES[0], customSubject: "", message: "" });
    },
    onError: (err) => {
      toast.error(err.message || "Please try again or email us directly at info@terbit-my.com.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalSubject =
      form.subject === "Other" && form.customSubject.trim()
        ? form.customSubject.trim()
        : form.subject;
    sendEnquiry.mutate({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: finalSubject,
      message: form.message.trim(),
    });
  };

  return (
    <>
      <SEOHead
        title="Contact Terbit — Get in Touch | We Save You Time"
        description="Contact the Terbit team for procurement consulting, partnership opportunities, technical support, or general enquiries. We respond within 1–2 business days."
        canonicalPath="/contact"
      />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-primary/80 text-white">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="container relative py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-medium mb-6 backdrop-blur-sm">
              <MessageSquare className="w-4 h-4 text-yellow-400" />
              <span>We'd Love to Hear From You</span>
            </div>
            <h1
              className="text-4xl md:text-6xl font-black tracking-tight mb-5 leading-tight"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Get in{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
                Touch
              </span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed">
              Whether you have a procurement challenge, a partnership idea, or just want to say hello — our team of supply chain experts is ready to help.
            </p>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="container py-16 md:py-24">
        <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-10 items-start">

          {/* Left: Contact Info */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold uppercase tracking-widest mb-3">
                <span className="w-6 h-0.5 bg-primary rounded-full" />
                Contact Details
              </div>
              <h2
                className="text-2xl font-bold text-foreground mb-2"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                How to Reach Us
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We are a team of supply chain professionals committed to responding quickly and helpfully to every message.
              </p>
            </div>

            {CONTACT_INFO.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-0.5">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-semibold text-foreground hover:text-primary transition-colors text-sm"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="font-semibold text-foreground text-sm">{item.value}</div>
                    )}
                    <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                  </div>
                </div>
              );
            })}

            {/* Expertise note */}
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/15 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="font-semibold text-foreground text-sm">Our Expertise</span>
              </div>
              <div className="space-y-2">
                {[
                  "Global Supply Chain Management",
                  "Strategic Procurement & Sourcing",
                  "Total Landed Cost Optimisation",
                  "SME Procurement Advisory",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                    <span className="text-xs text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="md:col-span-3">
            {submitted ? (
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
                <CardContent className="pt-10 pb-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-8 h-8 text-primary" />
                  </div>
                  <h3
                    className="text-2xl font-bold text-foreground mb-3"
                    style={{ fontFamily: "Poppins, sans-serif" }}
                  >
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground mb-2 leading-relaxed">
                    Thank you for reaching out. We have received your message and will reply within <strong className="text-foreground">1–2 business days</strong>.
                  </p>
                  <p className="text-sm text-muted-foreground mb-8">
                    A confirmation has been sent to your email address.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                    className="mr-3"
                  >
                    Send Another Message
                  </Button>
                  <Button asChild>
                    <a href="/">Explore Calculators</a>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-border shadow-sm">
                <CardContent className="pt-8 pb-8">
                  <div className="mb-6">
                    <h2
                      className="text-xl font-bold text-foreground mb-1"
                      style={{ fontFamily: "Poppins, sans-serif" }}
                    >
                      Send Us a Message
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      All fields are required. We'll reply to your email address.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name + Email */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                          required
                          minLength={2}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          required
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-1.5">
                      <Label htmlFor="subject">Enquiry Type</Label>
                      <select
                        id="subject"
                        value={form.subject}
                        onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                        className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        required
                      >
                        {ENQUIRY_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Custom subject if "Other" */}
                    {form.subject === "Other" && (
                      <div className="space-y-1.5">
                        <Label htmlFor="customSubject">Please Specify</Label>
                        <Input
                          id="customSubject"
                          placeholder="Briefly describe your enquiry"
                          value={form.customSubject}
                          onChange={(e) => setForm((f) => ({ ...f, customSubject: e.target.value }))}
                          required
                        />
                      </div>
                    )}

                    {/* Message */}
                    <div className="space-y-1.5">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us more about your enquiry, challenge, or idea..."
                        value={form.message}
                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                        required
                        minLength={10}
                        rows={6}
                        className="resize-none"
                      />
                      <p className="text-xs text-muted-foreground text-right">
                        {form.message.length}/5000 characters
                      </p>
                    </div>

                    {/* Privacy note */}
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      By submitting this form, you agree that Terbit may use your contact details to respond to your enquiry. We do not share your information with third parties. See our{" "}
                      <a href="/privacy" className="text-primary hover:underline">
                        Privacy Policy
                      </a>
                      .
                    </p>

                    <Button
                      type="submit"
                      className="w-full gap-2"
                      disabled={sendEnquiry.isPending}
                      size="lg"
                    >
                      {sendEnquiry.isPending ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
