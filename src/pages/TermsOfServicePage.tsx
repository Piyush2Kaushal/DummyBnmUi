import { motion } from "motion/react";
import { Link } from "react-router";
import { FileText, AlertCircle, ArrowRight } from "lucide-react";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    content: `By accessing or using the MobileSentrix website (mobilesentrix.co.uk) or placing an order with us, you confirm that you have read, understood, and agree to be bound by these Terms of Service, our Privacy Policy, and any other policies referenced herein.

If you are accessing our services on behalf of a business or other legal entity, you represent that you have the authority to bind that entity to these terms. If you do not have such authority, or if you do not agree with these terms, you must not use our services.

We reserve the right to update these Terms at any time. Continued use of our services after notification of changes constitutes acceptance of the revised Terms.`,
  },
  {
    id: "eligibility",
    title: "2. Eligibility & Account Registration",
    content: `To place orders on MobileSentrix, you must be at least 18 years of age and legally capable of entering into binding contracts under UK law.

When creating an account, you agree to provide accurate, current, and complete information. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.

You must notify us immediately at hello@mobilesentrix.co.uk if you suspect any unauthorised access to or use of your account.

We reserve the right to refuse service, terminate accounts, or cancel orders at our discretion, including where we suspect fraud, misrepresentation, or breach of these Terms.`,
  },
  {
    id: "products-pricing",
    title: "3. Products, Pricing & Availability",
    content: `All product descriptions, specifications, and images are provided for information purposes and are subject to change without notice. We make reasonable efforts to ensure accuracy but do not warrant that product descriptions or other content is error-free.

**Pricing:** Prices displayed are in GBP (£) and are exclusive of VAT unless stated otherwise. VAT will be charged at the prevailing UK rate (currently 20%) and itemised on invoices. We reserve the right to change prices without prior notice.

**Availability:** Product availability is shown in real time but is not guaranteed. In the event that an item becomes unavailable after you have placed an order, we will notify you promptly and offer a full refund, an alternative product, or an expected restock date.

**Trade Pricing:** Trade account holders qualify for tiered discounts as set out in their account agreement. Misuse of trade accounts, including reselling to unauthorised parties, may result in account suspension.`,
  },
  {
    id: "orders",
    title: "4. Orders & Contract Formation",
    content: `Placing an order constitutes an offer to purchase goods at the stated price. A contract is formed only when we send you an order confirmation email. We reserve the right to decline any order before confirmation is sent.

By submitting an order, you confirm that all information provided is accurate and that you are authorised to use the payment method submitted.

**Order Amendments:** Once an order has been confirmed, amendments may not be possible if the order has already been picked or dispatched. Contact us immediately at hello@mobilesentrix.co.uk for urgent amendment requests.

**Order Cancellations:** You may cancel an order before dispatch under the Consumer Contracts Regulations 2013. After dispatch, our Return Policy applies.`,
  },
  {
    id: "payment",
    title: "5. Payment",
    content: `We accept payment via major credit and debit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, and Google Pay. Trade account holders may also pay via bank transfer or against NET credit terms where agreed.

Payment is processed securely via our PCI DSS-compliant payment provider. We do not store or have access to your full card details.

For NET-30/NET-14 credit accounts, invoices are due by the stated due date. Late payment may result in suspension of credit terms, interest charges in accordance with the Late Payment of Commercial Debts (Interest) Act 1998, and referral to a collections agency.

All transactions are subject to fraud screening and we reserve the right to request additional verification before processing high-value orders.`,
  },
  {
    id: "delivery",
    title: "6. Delivery",
    content: `We aim to dispatch all orders placed before 4:30pm on UK business days the same day. Delivery timescales are estimates and are not guaranteed unless you have selected an express service with a specific guarantee.

**Delivery Risk:** Risk of loss and damage passes to you upon delivery to the address you provided. For trade accounts with credit terms, title to goods passes upon receipt of full payment.

**Failed Deliveries:** If a delivery attempt is unsuccessful and the parcel is returned to us, we will contact you to arrange re-delivery at your cost.

**International Deliveries:** For deliveries outside the UK, you are responsible for any import duties, taxes, and clearance fees payable in your country.

Delivery charges are calculated at checkout based on order weight, dimensions, and destination.`,
  },
  {
    id: "ip",
    title: "7. Intellectual Property",
    content: `All content on the MobileSentrix website, including but not limited to text, graphics, logos, images, and software, is the property of MobileSentrix Ltd or its licensors and is protected by UK and international intellectual property laws.

You may not reproduce, distribute, modify, create derivative works of, publicly display, or exploit any content from our website without our prior written permission, except as permitted by applicable law.

Product names, brand names, and trademarks referenced on this site are the property of their respective owners. Use of such marks does not imply any affiliation or endorsement. See our Trademark Disclaimer for further details.`,
  },
  {
    id: "prohibited",
    title: "8. Prohibited Uses",
    content: `You agree not to use our website or services to:

• Submit false, misleading, or fraudulent information or impersonate any person or entity.
• Engage in any activity that disrupts, damages, or impairs the functionality of our website or servers.
• Attempt to gain unauthorised access to our systems, accounts, or data.
• Use automated tools (bots, scrapers, crawlers) to extract data from our site without our express written permission. See our API Consumers page for authorised data access options.
• Purchase goods for the purpose of resale under a non-trade account (retail customers only).
• Violate any applicable UK or international law or regulation.

Breach of these prohibitions may result in immediate account termination, legal action, and referral to relevant authorities.`,
  },
  {
    id: "liability",
    title: "9. Limitation of Liability",
    content: `To the maximum extent permitted by law, MobileSentrix Ltd shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or goodwill, arising from your use of our services.

Our total liability to you in connection with any claim arising under these Terms shall not exceed the total value of the order to which the claim relates.

Nothing in these Terms limits our liability for death or personal injury caused by our negligence, fraud or fraudulent misrepresentation, or any other liability that cannot be excluded under applicable law.

Your statutory rights as a consumer are not affected by these Terms.`,
  },
  {
    id: "governing-law",
    title: "10. Governing Law & Disputes",
    content: `These Terms of Service are governed by the laws of England and Wales. Any dispute arising under these Terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.

Before commencing legal proceedings, we encourage you to contact us at hello@mobilesentrix.co.uk to attempt to resolve the dispute informally. We will endeavour to respond within 5 business days.

For disputes that cannot be resolved informally, you may use the Online Dispute Resolution platform provided by the European Commission (for EU residents) or contact the relevant UK Alternative Dispute Resolution body.`,
  },
  {
    id: "contact",
    title: "11. Contact Information",
    content: `MobileSentrix Ltd
Unit 7, Trafford Park
Manchester M17 1RB
United Kingdom

Company Registration No. 10934812 (Registered in England & Wales)
VAT Registration No. GB 298 123 456

Email: legal@mobilesentrix.co.uk
Phone: +44 (0) 161 555 0188`,
  },
];

export default function TermsOfServicePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A0F2C] via-[#0D1845] to-[#0A1628] py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/25 rounded-full px-4 py-1.5 mb-6">
              <FileText size={14} className="text-blue-300" />
              <span className="text-blue-300 text-sm font-medium">Legal</span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">Terms of Service</h1>
            <p className="text-gray-400 text-sm">Last updated: 1 January 2026 · Effective date: 1 January 2026</p>
            <p className="text-gray-300 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
              These Terms govern your use of MobileSentrix's website and services. Please read them carefully before placing an order or creating an account.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Notice bar */}
      <div className="border-b border-amber-100 bg-amber-50/60">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 py-3 flex items-center gap-2.5 text-xs text-amber-700">
          <AlertCircle size={14} className="shrink-0" />
          These terms constitute a legally binding agreement between you and MobileSentrix Ltd. If you do not agree, please do not use our services.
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
                    if (line.trim() === "") return null;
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
                    return <p key={j}>{line}</p>;
                  })}
                </div>
              </motion.section>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-14 p-6 bg-gray-50 rounded-2xl border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-gray-900 text-sm">Related policies</p>
            <p className="text-xs text-gray-500 mt-0.5">Review our Privacy Policy, Return Policy, and Trademark Disclaimer.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/privacy" className="inline-flex items-center gap-1.5 px-4 py-2 border border-gray-200 hover:border-blue-300 hover:text-blue-600 text-gray-700 text-xs font-medium rounded-lg transition-colors">
              Privacy Policy <ArrowRight size={12} />
            </Link>
            <Link to="/return-policy" className="inline-flex items-center gap-1.5 px-4 py-2 border border-gray-200 hover:border-blue-300 hover:text-blue-600 text-gray-700 text-xs font-medium rounded-lg transition-colors">
              Return Policy <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
