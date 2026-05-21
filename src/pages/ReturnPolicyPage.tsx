import { motion } from "motion/react";
import { Link } from "react-router";
import { RotateCcw, PackageCheck, Clock, AlertCircle, CheckCircle, XCircle, ArrowRight, Phone } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Request an RMA",
    desc: "Log in to your account, go to Order History, select the item, and click 'Request Return'. Alternatively email returns@mobilesentrix.co.uk with your order number and reason.",
  },
  {
    step: "02",
    title: "Receive your RMA number",
    desc: "We'll issue a Return Merchandise Authorisation (RMA) number within 1 business day. Returns sent without an RMA number may be refused or delayed.",
  },
  {
    step: "03",
    title: "Pack & ship",
    desc: "Pack the item securely in its original packaging where possible. Write the RMA number clearly on the outside of the parcel. Ship to our returns address within 14 days of receiving your RMA.",
  },
  {
    step: "04",
    title: "Inspection & resolution",
    desc: "Our returns team will inspect the item within 3 business days of receipt. Refunds are processed within 5 business days of approval. Replacements are dispatched same day where stock permits.",
  },
];

const eligible = [
  "Item received in a different condition than described",
  "Wrong item sent (incorrect model, colour, or specification)",
  "Item dead on arrival (DoA) — confirmed non-functional on first use",
  "Item developed a fault within the 12-month warranty period under normal use",
  "Sealed items returned unopened within 30 days of purchase",
];

const notEligible = [
  "Items damaged due to incorrect installation or improper handling",
  "Items with physical damage (cracks, liquid damage) caused after receipt",
  "Items that have been modified, soldered, or used with incompatible components",
  "Software or digitally delivered products once accessed",
  "Custom-cut adhesives, opened screen protectors, or other hygiene-sensitive items",
  "Items returned more than 12 months after purchase (outside warranty)",
];

const sections = [
  {
    id: "consumer-rights",
    title: "Your Statutory Rights",
    content: `As a consumer purchasing from MobileSentrix, your rights are protected under the Consumer Rights Act 2015 and the Consumer Contracts Regulations 2013.

Under the Consumer Rights Act 2015, goods must be of satisfactory quality, fit for purpose, and as described. If they are not, you have the right to a repair, replacement, or refund.

Under the Consumer Contracts Regulations 2013, you have the right to cancel most online orders within 14 days of receiving the goods (the "cooling-off period"), without giving a reason. You must inform us of your decision to cancel within this period. The cost of return shipping in a change-of-mind return is borne by the customer.

Nothing in our returns policy affects your statutory rights.`,
  },
  {
    id: "trade-accounts",
    title: "Trade Account Returns",
    content: `Trade account holders are subject to the same return conditions above, with the following additional terms:

**Bulk Returns:** Returns of 10 or more units of the same SKU require prior written approval from your account manager. Please contact your dedicated account manager before initiating a bulk return.

**Restocking Fees:** For trade returns that are not covered by warranty or DoA (e.g., over-ordering), a restocking fee of 10% of the item value may apply. This will be communicated during the RMA process.

**Credit Notes:** Approved trade returns will be issued as a credit note against your account by default, unless you specifically request a refund to your payment method. Credit notes are valid for 12 months.`,
  },
  {
    id: "warranty",
    title: "12-Month Warranty",
    content: `All parts sold by MobileSentrix carry a 12-month warranty against manufacturing defects from the date of purchase, unless otherwise stated in the product listing.

This warranty covers defects in materials and workmanship under normal use. It does not cover:

• Damage caused by accidents, misuse, or improper installation.
• Normal wear and tear.
• Compatibility issues arising from use with non-original or damaged components.
• Damage caused by liquid, fire, or external forces.

To make a warranty claim, follow the standard returns process above and describe the defect in detail. Our team may request photographic evidence or a video demonstrating the fault before approving a warranty claim.`,
  },
  {
    id: "refunds",
    title: "Refunds",
    content: `Approved refunds are processed within 5 business days of us receiving and inspecting the returned item. Refunds are issued to the original payment method.

**Card Payments:** Allow 3–5 additional business days for the refund to appear on your statement after processing, depending on your bank.

**PayPal:** Refunds typically appear within 24–48 hours.

**NET Credit / Invoice Accounts:** Refunds will be applied as a credit to your account or deducted from your next invoice.

We will email you when your refund has been processed. If you have not received your refund within 10 business days of our confirmation email, please contact us.`,
  },
];

export default function ReturnPolicyPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A0F2C] via-[#0D1845] to-[#0A1628] py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 lg:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/25 rounded-full px-4 py-1.5 mb-6">
              <RotateCcw size={14} className="text-blue-300" />
              <span className="text-blue-300 text-sm font-medium">Returns & Warranty</span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">Return Policy</h1>
            <p className="text-gray-400 text-sm">Last updated: 1 January 2026</p>
            <p className="text-gray-300 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
              We stand behind every part we sell. If something isn't right, we'll make it right — quickly and without hassle.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key stats */}
      <div className="border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 lg:px-6 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { Icon: Clock, value: "30 days", label: "Change of mind returns" },
              { Icon: PackageCheck, value: "12 months", label: "Warranty on all parts" },
              { Icon: RotateCcw, value: "5 days", label: "Refund processing" },
              { Icon: CheckCircle, value: "Free", label: "Returns on faulty items" },
            ].map(({ Icon, value, label }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Icon size={18} className="text-blue-600" />
                </div>
                <div className="text-xl font-bold text-gray-900">{value}</div>
                <div className="text-xs text-gray-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="text-center mb-10">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">Process</div>
          <h2 className="text-2xl font-bold text-gray-900">How to return an item</h2>
          <p className="text-gray-500 text-sm mt-2">Four simple steps — most returns are resolved within a week.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
            >
              <div className="text-3xl font-black text-blue-100 mb-3">{s.step}</div>
              <h3 className="font-bold text-gray-900 mb-2 text-sm">{s.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Eligibility */}
      <section className="bg-gray-50/50 border-t border-gray-100 py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900">What can be returned?</h2>
            <p className="text-gray-500 text-sm mt-2">Check below before submitting your return request.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-emerald-100 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle size={18} className="text-emerald-500" />
                <h3 className="font-bold text-gray-900">Eligible for return</h3>
              </div>
              <ul className="space-y-2.5">
                {eligible.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle size={13} className="text-emerald-400 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white border border-red-100 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <XCircle size={18} className="text-red-400" />
                <h3 className="font-bold text-gray-900">Not eligible for return</h3>
              </div>
              <ul className="space-y-2.5">
                {notEligible.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                    <XCircle size={13} className="text-red-300 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Policy details */}
      <div className="max-w-4xl mx-auto px-4 lg:px-6 py-12 lg:py-16 space-y-10">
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
            <div className="text-sm text-gray-600 leading-relaxed space-y-2">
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

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-4 lg:px-6 pb-16">
        <div className="bg-[#0A0F2C] rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <Phone size={18} className="text-blue-300" />
            </div>
            <div>
              <p className="font-bold text-white">Need help with a return?</p>
              <p className="text-gray-400 text-sm mt-0.5">Our UK-based support team is available Mon–Fri, 8:30am–5:30pm.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap"
            >
              Contact support <ArrowRight size={14} />
            </Link>
            <Link
              to="/orders"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap"
            >
              My orders
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
