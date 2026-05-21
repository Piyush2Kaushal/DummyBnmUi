import { motion } from "motion/react";
import { Link } from "react-router";
import { Shield, Lock, Eye, Database, Mail, ArrowRight } from "lucide-react";

const sections = [
  {
    id: "information-we-collect",
    title: "1. Information We Collect",
    content: `We collect information you provide directly to us when you create an account, place an order, contact our support team, or otherwise interact with our services.

**Personal Identification Information:** Name, email address, phone number, billing and shipping addresses, payment card details (processed securely via our payment provider — we do not store raw card data).

**Account Information:** Username, password (hashed), purchase history, wish list items, and saved addresses.

**Usage Data:** Pages visited, products viewed, search queries, IP address, browser type, device identifiers, and referring URL. This data is collected automatically via cookies and similar technologies.

**Communications:** Records of correspondence if you contact us by email, phone, or via our support widget.`,
  },
  {
    id: "how-we-use",
    title: "2. How We Use Your Information",
    content: `We use the information we collect to:

• Process and fulfil your orders, including sending order confirmations, dispatch notifications, and invoices.
• Manage your trade account, including credit terms, volume pricing tiers, and account statements.
• Communicate with you about products, services, promotions, and technical updates — where you have opted in to receive such communications.
• Improve our website, personalise your experience, and conduct analytics to understand how our platform is used.
• Comply with legal obligations, including VAT record-keeping requirements under UK HMRC guidance and fraud prevention.
• Protect the security and integrity of our systems and investigate suspicious activity.

We will never sell your personal data to third parties for their own marketing purposes.`,
  },
  {
    id: "legal-basis",
    title: "3. Legal Basis for Processing",
    content: `Under the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018, we process your personal data on the following legal grounds:

**Contract Performance:** Processing necessary to fulfil your orders and manage your account relationship with us.

**Legitimate Interests:** Analytics, fraud prevention, and improving our services — balanced against your rights and interests.

**Legal Obligation:** VAT record-keeping, responding to lawful requests from authorities, and compliance with UK consumer law.

**Consent:** Marketing emails and non-essential cookies. You may withdraw consent at any time without affecting the lawfulness of prior processing.`,
  },
  {
    id: "sharing",
    title: "4. Sharing Your Information",
    content: `We share your information only in the following limited circumstances:

**Service Providers:** Trusted third-party companies that help us operate our business, including payment processors (Stripe, PayPal), logistics partners (DPD, Royal Mail), cloud hosting providers, and email delivery platforms. These providers are bound by data processing agreements and may only use data as directed by us.

**Business Transfers:** In the event of a merger, acquisition, or sale of assets, your data may be transferred as part of that transaction. We will notify you before your data becomes subject to a different privacy policy.

**Legal Requirements:** Where required by law, court order, or governmental authority, or to protect the rights, property, or safety of MobileSentrix, our customers, or the public.

We do not sell, rent, or trade your personal information to third parties for marketing purposes.`,
  },
  {
    id: "cookies",
    title: "5. Cookies & Tracking Technologies",
    content: `Our website uses cookies and similar technologies to enhance functionality and understand usage patterns.

**Strictly Necessary Cookies:** Required for the website to function (e.g., shopping cart, login session). These cannot be disabled.

**Analytics Cookies:** Help us understand how visitors interact with our site (e.g., Google Analytics). These are set only with your consent.

**Marketing Cookies:** Used to deliver relevant advertisements and track campaign performance. Set only with your consent.

You can manage cookie preferences at any time via our cookie banner or your browser settings. Note that disabling certain cookies may affect website functionality.`,
  },
  {
    id: "data-retention",
    title: "6. Data Retention",
    content: `We retain your personal data for as long as necessary to fulfil the purposes for which it was collected, including legal, accounting, and reporting requirements.

• **Order records:** 7 years from the date of transaction (HMRC VAT compliance requirement).
• **Account data:** For the duration of your account, plus 2 years following account closure.
• **Marketing preferences:** Until you withdraw consent or close your account.
• **Support correspondence:** 3 years from the date of last contact.

When data is no longer required, we securely delete or anonymise it.`,
  },
  {
    id: "your-rights",
    title: "7. Your Rights",
    content: `Under UK GDPR, you have the following rights:

**Right of Access:** Request a copy of the personal data we hold about you.
**Right to Rectification:** Request correction of inaccurate or incomplete data.
**Right to Erasure:** Request deletion of your data where there is no overriding legal basis for retention.
**Right to Restrict Processing:** Request that we limit how we use your data in certain circumstances.
**Right to Data Portability:** Receive your data in a structured, machine-readable format.
**Right to Object:** Object to processing based on legitimate interests or for direct marketing.
**Rights related to automated decision-making:** We do not make solely automated decisions with legal or significant effects on you.

To exercise any of these rights, contact our Data Protection Officer at privacy@mobilesentrix.co.uk. We will respond within 30 days. You also have the right to lodge a complaint with the Information Commissioner's Office (ICO) at ico.org.uk.`,
  },
  {
    id: "security",
    title: "8. Security",
    content: `We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. These include:

• TLS/SSL encryption for all data transmitted to and from our website.
• Payment card data processed exclusively via PCI DSS-compliant payment processors.
• Access controls ensuring only authorised staff can access personal data.
• Regular security assessments and staff training.

No method of transmission over the internet is 100% secure. In the unlikely event of a data breach that poses a risk to your rights and freedoms, we will notify you and the ICO as required by law.`,
  },
  {
    id: "changes",
    title: "9. Changes to This Policy",
    content: `We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of significant changes by email or via a prominent notice on our website at least 14 days before the change takes effect.

The date at the top of this page indicates when this policy was last updated. We encourage you to review this policy periodically.`,
  },
  {
    id: "contact",
    title: "10. Contact Us",
    content: `If you have questions about this Privacy Policy or how we handle your personal data, please contact:

**Data Protection Officer**
MobileSentrix Ltd
Unit 7, Trafford Park
Manchester M17 1RB
United Kingdom

Email: privacy@mobilesentrix.co.uk
Phone: +44 (0) 161 555 0188

You may also contact our Data Protection Officer directly at dpo@mobilesentrix.co.uk.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A0F2C] via-[#0D1845] to-[#0A1628] py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/25 rounded-full px-4 py-1.5 mb-6">
              <Shield size={14} className="text-blue-300" />
              <span className="text-blue-300 text-sm font-medium">Legal</span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
            <p className="text-gray-400 text-sm">Last updated: 1 January 2026 · Effective date: 1 January 2026</p>
            <p className="text-gray-300 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
              MobileSentrix Ltd ("we", "our", "us") is committed to protecting your personal data. This policy explains what we collect, why we collect it, and how we use it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trust badges */}
      <div className="border-b border-gray-100 bg-gray-50/50">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 py-5">
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500">
            {[
              { Icon: Lock, label: "UK GDPR Compliant" },
              { Icon: Shield, label: "ICO Registered — ZA123456" },
              { Icon: Eye, label: "We never sell your data" },
              { Icon: Database, label: "Data stored in the UK" },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <Icon size={13} className="text-blue-500" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="grid lg:grid-cols-4 gap-10">
          {/* Sticky TOC */}
          <aside className="hidden lg:block">
            <div className="sticky top-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Contents</p>
              <nav className="space-y-1">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block text-xs text-gray-500 hover:text-blue-600 py-1 border-l-2 border-transparent hover:border-blue-400 pl-3 transition-colors"
                  >
                    {s.title.replace(/^\d+\.\s/, "")}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Sections */}
          <div className="lg:col-span-3 space-y-10">
            {sections.map((section, i) => (
              <motion.section
                key={section.id}
                id={section.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b border-gray-100">{section.title}</h2>
                <div className="text-sm text-gray-600 leading-relaxed space-y-2 whitespace-pre-line">
                  {section.content.split("\n").map((line, j) => {
                    if (line.startsWith("**") && line.endsWith("**")) {
                      return <p key={j} className="font-semibold text-gray-800">{line.replace(/\*\*/g, "")}</p>;
                    }
                    if (line.includes("**")) {
                      const parts = line.split(/\*\*(.*?)\*\*/g);
                      return (
                        <p key={j}>
                          {parts.map((part, k) =>
                            k % 2 === 1 ? <strong key={k} className="font-semibold text-gray-800">{part}</strong> : part
                          )}
                        </p>
                      );
                    }
                    return line.trim() ? <p key={j}>{line}</p> : null;
                  })}
                </div>
              </motion.section>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-14 p-6 bg-blue-50 rounded-2xl border border-blue-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Mail size={20} className="text-blue-600 mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-gray-900 text-sm">Questions about your data?</p>
              <p className="text-xs text-gray-500 mt-0.5">Our Data Protection Officer responds within 30 days.</p>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shrink-0"
          >
            Contact DPO <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
