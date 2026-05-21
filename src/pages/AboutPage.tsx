import { motion } from "motion/react";
import { Link } from "react-router";
import { Shield, Truck, Users, Award, CheckCircle, ArrowRight, Star } from "lucide-react";
import { reviews } from "@/lib/data";
import { cn } from "@/lib/utils";

const tradeTiers = [
  { name: "Starter", spend: "£0–£999/mo", discount: "5%", perks: ["Access to trade portal", "Monthly statement", "Standard support"], color: "border-gray-200 bg-white", badge: "bg-gray-100 text-gray-700" },
  { name: "Silver", spend: "£1k–£4,999/mo", discount: "12%", perks: ["Dedicated account manager", "NET-14 invoicing", "Priority dispatch"], color: "border-blue-200 bg-blue-50", badge: "bg-blue-600 text-white", highlight: true },
  { name: "Gold", spend: "£5k–£14,999/mo", discount: "20%", perks: ["Senior account manager", "NET-30 invoicing", "Bespoke stock holding"], color: "border-amber-200 bg-amber-50", badge: "bg-amber-500 text-white" },
  { name: "Platinum", spend: "£15,000+/mo", discount: "30%", perks: ["Executive account director", "Custom credit terms", "Dedicated warehouse bay"], color: "border-violet-200 bg-violet-50", badge: "bg-violet-600 text-white" },
];

const milestones = [
  { year: "2011", event: "Founded in Manchester by two repair technicians" },
  { year: "2014", event: "Launched our trade account programme" },
  { year: "2016", event: "Expanded to 10,000 SKUs and moved to Trafford Park" },
  { year: "2018", event: "Launched same-day dispatch before 4:30pm" },
  { year: "2021", event: "Expanded to serve Republic of Ireland and Europe" },
  { year: "2024", event: "Reached 10,000 active trade accounts" },
  { year: "2026", event: "Now stocking 50,000+ products with next-day guarantee" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A0F2C] via-[#0D1845] to-[#0A1628] py-20 lg:py-28">
        <div className="container-page text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/25 rounded-full px-4 py-1.5 mb-6">
              <span className="text-blue-300 text-sm font-medium">About MobileSentrix</span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-5">
              Built by repair technicians,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">for repair technicians</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Since 2011, we've been the UK's most trusted wholesale partner for mobile repair professionals. No fluff, no compromise — just premium parts at honest prices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-gray-100">
        <div className="container-page py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "15 years", label: "in business" },
              { value: "10,000+", label: "active trade accounts" },
              { value: "50,000+", label: "products stocked" },
              { value: "99.2%", label: "satisfaction rate" },
            ].map((s) => (
              <div key={s.label} className="text-center py-4">
                <div className="text-3xl font-bold text-gray-900">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="container-page py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">Our Story</div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-5">We know what it's like to be in your shoes</h2>
            <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
              <p>MobileSentrix was founded by two Manchester-based mobile repair engineers who were frustrated with inconsistent part quality, long lead times, and suppliers who didn't understand the repair industry.</p>
              <p>We started small — one warehouse, two employees, and a commitment to stocking only parts we'd use ourselves. Today we ship over 4,000 orders per week from our 25,000 sq ft facility in Trafford Park.</p>
              <p>Every SKU in our catalogue has been physically tested by our in-house team. If it doesn't meet OEM-equivalent standards, it doesn't make it to the shelf. That's a promise we've kept for 15 years.</p>
            </div>
          </div>
          <div className="space-y-3">
            {milestones.map((m, i) => (
              <motion.div key={m.year} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="flex items-start gap-4"
              >
                <div className="w-16 shrink-0 text-sm font-bold text-blue-600">{m.year}</div>
                <div className="flex-1 pb-3 border-b border-gray-100 text-sm text-gray-600">{m.event}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50/50 py-16 lg:py-20">
        <div className="container-page">
          <div className="text-center mb-10">
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">Why Choose Us</div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">The MobileSentrix standard</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { Icon: Shield, title: "OEM-grade quality", desc: "Every part meets or exceeds original manufacturer specifications, bench-tested before dispatch.", color: "text-blue-600 bg-blue-50" },
              { Icon: Truck, title: "Same-day dispatch", desc: "Order before 4:30pm weekdays. Your parts arrive tomorrow so your bench keeps running.", color: "text-emerald-600 bg-emerald-50" },
              { Icon: Users, title: "Trade expertise", desc: "Our support team are all former repair technicians. They understand the job, not just the catalogue.", color: "text-violet-600 bg-violet-50" },
              { Icon: Award, title: "12-month warranty", desc: "Industry-leading warranty on every part. Free returns on any faulty component, no quibble.", color: "text-orange-600 bg-orange-50" },
            ].map(({ Icon, title, desc, color }) => (
              <div key={title} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center mb-4", color)}>
                  <Icon size={22} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trade Tiers */}
      <section className="container-page py-16 lg:py-20">
        <div className="text-center mb-12">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">Trade Programme</div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Pricing that scales with your business</h2>
          <p className="text-gray-500 mt-3 max-w-lg mx-auto">Four transparent trade tiers. No hidden fees, no minimum orders beyond your first purchase.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tradeTiers.map((tier, i) => (
            <motion.div key={tier.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className={cn("rounded-2xl border-2 p-6 relative", tier.color, tier.highlight && "ring-2 ring-blue-400")}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold text-white bg-blue-600 px-3 py-1 rounded-full">Most Popular</div>
              )}
              <span className={cn("inline-block text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-3", tier.badge)}>{tier.name}</span>
              <div className="text-3xl font-bold text-gray-900 mb-1">{tier.discount}</div>
              <div className="text-xs text-gray-500 mb-4">off retail prices · {tier.spend}</div>
              <ul className="space-y-2">
                {tier.perks.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle size={13} className="text-emerald-500 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A0F2C] hover:bg-[#0A0F2C]/90 text-white font-semibold rounded-xl transition-colors">
            Apply for a trade account <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50/50 py-16 border-t border-gray-100">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">What our customers say</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {reviews.map((r) => (
              <div key={r.id} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex gap-0.5 mb-3">
                  {[1,2,3,4,5].map((i) => <Star key={i} size={13} className="fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">"{r.text}"</p>
                <div className="flex items-center gap-3 mt-4">
                  <div className={cn("w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold", r.accent)}>{r.initials}</div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{r.name}</div>
                    <div className="text-xs text-gray-500">{r.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
