import { motion } from "motion/react";
import { Link } from "react-router";
import {
  Code2, Zap, Shield, Database, Clock, Key, AlertCircle,
  CheckCircle, ArrowRight, Terminal, Globe, BarChart3, Lock
} from "lucide-react";

const useCases = [
  {
    Icon: Globe,
    title: "E-commerce Integrations",
    desc: "Sync our 50,000+ part catalogue directly into your Shopify, WooCommerce, or custom storefront. Real-time stock levels, pricing, and product imagery.",
    color: "text-blue-600 bg-blue-50",
  },
  {
    Icon: BarChart3,
    title: "ERP & Inventory Systems",
    desc: "Connect MobileSentrix stock data to your Sage, Xero, or custom ERP. Automate purchase orders when your stock dips below reorder thresholds.",
    color: "text-violet-600 bg-violet-50",
  },
  {
    Icon: Terminal,
    title: "Repair Management Software",
    desc: "Let your RepairDesk, RepairShopr, or custom RMS pull part pricing and availability in real time — no more manual catalogue lookups.",
    color: "text-emerald-600 bg-emerald-50",
  },
  {
    Icon: Database,
    title: "Data & Analytics Pipelines",
    desc: "Pull historical pricing, stock movement, and availability data into your BI tools (Looker, Power BI, Tableau) for demand forecasting and margin analysis.",
    color: "text-orange-600 bg-orange-50",
  },
];

const tiers = [
  {
    name: "Sandbox",
    price: "Free",
    period: "",
    desc: "For development and testing purposes only. No production use.",
    rateLimit: "100 requests / day",
    endpoints: "Read-only catalogue",
    support: "Community docs",
    sla: "None",
    highlight: false,
    badge: "bg-gray-100 text-gray-700",
  },
  {
    name: "Partner",
    price: "Contact us",
    period: "",
    desc: "For verified trade account holders with active API integration.",
    rateLimit: "5,000 requests / hour",
    endpoints: "Catalogue + Pricing + Stock + Orders",
    support: "Email (next business day)",
    sla: "99.5% uptime",
    highlight: true,
    badge: "bg-blue-600 text-white",
  },
  {
    name: "Enterprise",
    price: "Bespoke",
    period: "",
    desc: "High-volume integrations with custom SLAs and dedicated infrastructure.",
    rateLimit: "Custom (burst negotiable)",
    endpoints: "Full API + Webhooks + Bulk Export",
    support: "Dedicated integration engineer",
    sla: "99.9% uptime SLA",
    highlight: false,
    badge: "bg-[#0A0F2C] text-white",
  },
];

const endpoints = [
  { method: "GET", path: "/v1/products", desc: "List catalogue with filters (brand, category, compatibility)" },
  { method: "GET", path: "/v1/products/{sku}", desc: "Single product detail — spec, images, compatibility list" },
  { method: "GET", path: "/v1/stock", desc: "Real-time stock levels for one or more SKUs" },
  { method: "GET", path: "/v1/pricing", desc: "Trade pricing by tier for authenticated accounts" },
  { method: "POST", path: "/v1/orders", desc: "Place an order programmatically (Partner+ only)" },
  { method: "GET", path: "/v1/orders/{id}", desc: "Order status, tracking reference, and ETA" },
  { method: "GET", path: "/v1/categories", desc: "Full category taxonomy with slug identifiers" },
  { method: "POST", path: "/v1/returns", desc: "Initiate a return / RMA request (Partner+ only)" },
];

const methodColors: Record<string, string> = {
  GET: "bg-emerald-50 text-emerald-700 border-emerald-200",
  POST: "bg-blue-50 text-blue-700 border-blue-200",
  PUT: "bg-amber-50 text-amber-700 border-amber-200",
  DELETE: "bg-red-50 text-red-700 border-red-200",
};

const faqs = [
  {
    q: "Do I need a trade account to use the API?",
    a: "Sandbox access is open to anyone for testing. To access live data (pricing, stock, orders), you must have an active MobileSentrix trade account.",
  },
  {
    q: "What authentication does the API use?",
    a: "We use API key authentication via the Authorization header (Bearer token). Keys are issued per integration and can be rotated from the API dashboard in your trade account.",
  },
  {
    q: "Is there a staging environment?",
    a: "Yes. Sandbox endpoints mirror our production catalogue using static test data. No real orders are placed and no payments are processed in the sandbox.",
  },
  {
    q: "What format does the API return?",
    a: "All responses are JSON. We follow RESTful conventions with standard HTTP status codes. Pagination uses cursor-based pagination for stable results on large datasets.",
  },
  {
    q: "Can I receive webhooks instead of polling?",
    a: "Webhooks are available on the Enterprise tier for stock change events, order status updates, and pricing updates. Contact us to discuss your use case.",
  },
  {
    q: "What is your API versioning policy?",
    a: "We use URL versioning (/v1/, /v2/, etc.). We give a minimum of 6 months' deprecation notice before retiring a major version, communicated via email and developer portal changelog.",
  },
];

export default function APIConsumersPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A0F2C] via-[#0D1845] to-[#0A1628] py-20 lg:py-28 relative overflow-hidden">
        {/* Decorative grid */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "40px 40px" }}
        />
        <div className="max-w-5xl mx-auto px-4 lg:px-6 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/25 rounded-full px-4 py-1.5 mb-6">
              <Code2 size={14} className="text-blue-300" />
              <span className="text-blue-300 text-sm font-medium">Developer Access</span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-5">
              MobileSentrix <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">API</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
              Integrate our 50,000-product catalogue, real-time stock, and trade pricing directly into your platform. Built for repair businesses that move fast.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
              >
                Request API access <ArrowRight size={16} />
              </Link>
              <a
                href="#endpoints"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-colors"
              >
                View endpoints
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 lg:px-6 py-7">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { value: "50,000+", label: "Products in catalogue" },
              { value: "99.9%", label: "API uptime (Enterprise)" },
              { value: "<120ms", label: "Avg. response time" },
              { value: "REST + JSON", label: "Standard format" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-xl font-bold text-gray-900">{s.value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Use cases */}
      <section className="max-w-5xl mx-auto px-4 lg:px-6 py-14 lg:py-20">
        <div className="text-center mb-10">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">Use Cases</div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Who uses the MobileSentrix API?</h2>
          <p className="text-gray-500 text-sm mt-2 max-w-lg mx-auto">From solo repair shops to national chains — our API handles the data heavy lifting so you don't have to.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {useCases.map(({ Icon, title, desc, color }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${color}`}>
                <Icon size={20} />
              </div>
              <h3 className="font-bold text-gray-900 text-sm mb-2">{title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Endpoints */}
      <section id="endpoints" className="bg-gray-50/50 border-t border-b border-gray-100 py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-10">
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">API Reference</div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Available Endpoints</h2>
            <p className="text-gray-500 text-sm mt-2">Base URL: <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs font-mono">https://api.mobilesentrix.co.uk</code></p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {endpoints.map((ep, i) => (
              <motion.div
                key={ep.path}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`flex items-center gap-4 px-5 py-4 ${i < endpoints.length - 1 ? "border-b border-gray-100" : ""}`}
              >
                <span className={`text-[10px] font-bold px-2 py-1 rounded border font-mono shrink-0 ${methodColors[ep.method] ?? "bg-gray-50 text-gray-600 border-gray-200"}`}>
                  {ep.method}
                </span>
                <code className="text-sm font-mono text-gray-800 shrink-0 w-56">{ep.path}</code>
                <span className="text-sm text-gray-500 leading-snug">{ep.desc}</span>
              </motion.div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-4 text-center">Full API reference documentation is provided upon access approval. Endpoints are subject to change with 30 days' notice.</p>
        </div>
      </section>

      {/* Pricing / tiers */}
      <section className="max-w-5xl mx-auto px-4 lg:px-6 py-14 lg:py-20">
        <div className="text-center mb-10">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">Access Tiers</div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Rate limits & access levels</h2>
          <p className="text-gray-500 text-sm mt-2">All tiers require a MobileSentrix account. Trade accounts unlock live data.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl border-2 p-6 relative ${tier.highlight ? "border-blue-300 ring-2 ring-blue-200" : "border-gray-100 bg-white"}`}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold text-white bg-blue-600 px-3 py-1 rounded-full whitespace-nowrap">
                  Most Popular
                </div>
              )}
              <span className={`inline-block text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-3 ${tier.badge}`}>
                {tier.name}
              </span>
              <div className="text-2xl font-bold text-gray-900 mb-1">{tier.price}</div>
              <p className="text-xs text-gray-500 mb-5 leading-relaxed">{tier.desc}</p>
              <div className="space-y-3 text-xs text-gray-600">
                {[
                  { Icon: Zap, label: "Rate limit", val: tier.rateLimit },
                  { Icon: Database, label: "Endpoints", val: tier.endpoints },
                  { Icon: Shield, label: "SLA", val: tier.sla },
                  { Icon: Clock, label: "Support", val: tier.support },
                ].map(({ Icon, label, val }) => (
                  <div key={label} className="flex items-start gap-2">
                    <Icon size={12} className="text-blue-400 mt-0.5 shrink-0" />
                    <span className="text-gray-400 shrink-0 w-16">{label}:</span>
                    <span className="font-medium text-gray-700">{val}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Security */}
      <section className="bg-gray-50/50 border-t border-gray-100 py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Security & Compliance</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { Icon: Key, title: "API Key Auth", desc: "Bearer token authentication per integration. Keys can be scoped and rotated without downtime." },
              { Icon: Lock, title: "TLS 1.3", desc: "All API traffic is encrypted in transit. No plain-HTTP connections are accepted." },
              { Icon: Shield, title: "IP Allowlisting", desc: "Enterprise tier supports IP allowlisting to restrict access to your infrastructure only." },
              { Icon: AlertCircle, title: "Abuse Protection", desc: "Automatic rate-limit enforcement and anomaly detection. Suspicious activity triggers immediate alerts." },
            ].map(({ Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center mb-3">
                  <Icon size={16} className="text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-1">{title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-4 lg:px-6 py-14 lg:py-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900">Developer FAQs</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <CheckCircle size={15} className="text-blue-500 mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{faq.q}</p>
                  <p className="text-sm text-gray-500 mt-1.5 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="max-w-5xl mx-auto px-4 lg:px-6 pb-16">
        <div className="bg-gradient-to-br from-[#0A0F2C] to-[#0D2060] rounded-2xl p-8 lg:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)", backgroundSize: "30px 30px" }}
          />
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
              <Code2 size={22} className="text-blue-300" />
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">Ready to integrate?</h2>
            <p className="text-gray-300 text-sm max-w-lg mx-auto mb-7 leading-relaxed">
              Talk to our integrations team. We'll assess your use case, provision sandbox credentials, and get you to production in days — not weeks.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
              >
                Request API access <ArrowRight size={16} />
              </Link>
              <a
                href="mailto:api@mobilesentrix.co.uk"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-colors"
              >
                Email api@mobilesentrix.co.uk
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
