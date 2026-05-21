import { motion } from "motion/react";
import { Link } from "react-router";
import {
  Shield,
  CheckCircle,
  FlaskConical,
  Zap,
  RotateCcw,
  Award,
  Microscope,
  Layers,
  ThumbsUp,
  ArrowRight,
  Star,
  BadgeCheck,
  Cpu,
  Wrench,
  Package,
  Ruler,
  Clock,
  RefreshCcw,
} from "lucide-react";

/* ─── Own Brands ─────────────────────────────────────────── */
const ownBrands = [
  {
    name: "XO7 2.0",
    tagline: "Premium OLED & LCD Screens",
    description:
      "Our flagship display line engineered for crisp colour accuracy, OEM-matched brightness and zero dead-pixel tolerance. Every XO7 2.0 unit passes a 48-point visual test before dispatch.",
    category: "Displays",
    badge: "Flagship",
    gradient: "from-blue-600 to-indigo-700",
    accent: "text-blue-400",
    border: "border-blue-200",
    bg: "bg-blue-50",
    icon: Layers,
    features: ["OEM colour calibration", "48-point visual QC", "12-month warranty", "HD & OLED variants"],
  },
  {
    name: "AQ7",
    tagline: "Aftermarket Quality Series",
    description:
      "Intelligently priced without compromising on performance. AQ7 parts are the smart choice for high-volume repair shops that demand consistent quality across thousands of jobs.",
    category: "Multi-part",
    badge: "Best Value",
    gradient: "from-emerald-500 to-teal-600",
    accent: "text-emerald-600",
    border: "border-emerald-200",
    bg: "bg-emerald-50",
    icon: ThumbsUp,
    features: ["Value-tier pricing", "Consistent batch QC", "6-month warranty", "Wide device coverage"],
  },
  {
    name: "AmpSentrix",
    tagline: "High-Capacity Replacement Batteries",
    description:
      "Designed to meet or exceed OEM capacity ratings. Every AmpSentrix cell undergoes thermal cycle testing, cycle-count verification and discharge rate validation.",
    category: "Batteries",
    badge: "Top Seller",
    gradient: "from-amber-500 to-orange-600",
    accent: "text-amber-600",
    border: "border-amber-200",
    bg: "bg-amber-50",
    icon: Zap,
    features: ["Cycle-count verified", "Thermal cycle tested", "OEM+ capacity", "12-month warranty"],
  },
  {
    name: "Casper",
    tagline: "Touch & Digitiser Assemblies",
    description:
      "Ultra-responsive touch digitisers built for the modern repair professional. Casper assemblies are engineered for seamless integration with zero touch-lag and consistent sensitivity.",
    category: "Touch/Digitiser",
    badge: "Premium",
    gradient: "from-violet-600 to-purple-700",
    accent: "text-violet-600",
    border: "border-violet-200",
    bg: "bg-violet-50",
    icon: Cpu,
    features: ["Zero-lag touch response", "Sensitivity calibrated", "Anti-ghost coating", "6-month warranty"],
  },
  {
    name: "DisplayBase",
    tagline: "Budget LCD Screens",
    description:
      "Professional-grade budget displays for cost-conscious repairs. DisplayBase LCDs deliver reliable image quality and structural durability where margins matter most.",
    category: "Displays",
    badge: "Budget Pro",
    gradient: "from-sky-500 to-cyan-600",
    accent: "text-sky-600",
    border: "border-sky-200",
    bg: "bg-sky-50",
    icon: Microscope,
    features: ["Budget-friendly pricing", "Structural durability", "Reliable image quality", "3-month warranty"],
  },
  {
    name: "ScrewBox 2.0",
    tagline: "Precision Repair Hardware Kits",
    description:
      "Engineered screw sets with exact torque specifications for every device. ScrewBox 2.0 kits are sorted by device model, magnetised for ease of use and colour-coded for zero mix-up.",
    category: "Hardware / Fasteners",
    badge: "New",
    gradient: "from-rose-500 to-red-600",
    accent: "text-rose-600",
    border: "border-rose-200",
    bg: "bg-rose-50",
    icon: Wrench,
    features: ["Device-sorted kits", "Exact torque spec", "Magnetised tips", "Colour-coded system"],
  },
  {
    name: "TapeBase",
    tagline: "Professional Adhesive & Tape Solutions",
    description:
      "High-tack, high-temp adhesive tape and foam solutions designed specifically for mobile device assembly. TapeBase products match OEM adhesion strength for a permanent, professional finish.",
    category: "Adhesives",
    badge: "Industry Standard",
    gradient: "from-gray-600 to-slate-700",
    accent: "text-gray-600",
    border: "border-gray-200",
    bg: "bg-gray-50",
    icon: Package,
    features: ["OEM adhesion matched", "High-temp rated", "Pre-cut device shapes", "3-month guarantee"],
  },
];

/* ─── Quality Tiers ──────────────────────────────────────── */
const qualityTiers = [
  {
    tier: "OEM",
    label: "Original Equipment",
    colour: "border-l-blue-600 bg-blue-50",
    badge: "bg-blue-600 text-white",
    description:
      "Genuine parts pulled from brand-new, factory-sealed units or sourced directly from OEM manufacturing partners. Identical to what your device shipped with.",
    features: ["Factory-authentic components", "Zero compromise on spec", "Full manufacturer traceability", "Highest price point"],
  },
  {
    tier: "OEM-Grade",
    label: "Equivalent Quality",
    colour: "border-l-indigo-500 bg-indigo-50",
    badge: "bg-indigo-600 text-white",
    description:
      "Third-party manufactured to identical specifications as OEM. Our most popular tier — you get authentic performance at 20–40% lower cost.",
    features: ["Spec-matched to OEM", "MobileSentrix-certified factories", "Full QC documentation", "Best price-to-performance ratio"],
  },
  {
    tier: "Premium Aftermarket",
    label: "Professional Grade",
    colour: "border-l-emerald-500 bg-emerald-50",
    badge: "bg-emerald-600 text-white",
    description:
      "High-quality alternatives that meet our minimum performance benchmarks. Ideal for budget-conscious repairs without sacrificing customer satisfaction.",
    features: ["Minimum-spec guaranteed", "Batch QC sampling", "Transparent grading", "Lowest price tier"],
  },
];

/* ─── Testing Process ─────────────────────────────────────── */
const testingSteps = [
  {
    step: "01",
    title: "Incoming Goods Inspection",
    desc: "Every shipment is logged and 10% of units are inspected against a technical datasheet before they enter our warehouse.",
    icon: Package,
  },
  {
    step: "02",
    title: "Electrical Validation",
    desc: "Screens, batteries and charging components are connected to diagnostic test rigs. Screens are measured for brightness, contrast and dead pixels.",
    icon: Zap,
  },
  {
    step: "03",
    title: "Dimensional & Fit Check",
    desc: "Parts are fitted to reference handsets and tested for alignment, connector seating and mechanical fitment.",
    icon: Ruler,
  },
  {
    step: "04",
    title: "Thermal & Stress Cycling",
    desc: "Batteries and components are subjected to 48-hour thermal cycling tests that simulate months of real-world use.",
    icon: FlaskConical,
  },
  {
    step: "05",
    title: "Batch Certification",
    desc: "Only passing batches receive our internal batch certificate. Lot numbers are recorded against every SKU for full traceability.",
    icon: BadgeCheck,
  },
  {
    step: "06",
    title: "Dispatch Integrity Check",
    desc: "Each packed order is weighed and scanned. Random spot-checks verify correct item, quantity and condition before leaving our facility.",
    icon: CheckCircle,
  },
];

/* ─── Trust Points ───────────────────────────────────────── */
const trustPoints = [
  {
    icon: Shield,
    title: "Industry-Leading Warranty",
    desc: "Premium own-brand products carry a 12-month warranty. We stand behind everything we sell — no questions asked replacements for verified defects.",
  },
  {
    icon: RotateCcw,
    title: "Hassle-Free Returns",
    desc: "Return any faulty item within 90 days. Our returns portal processes credits within 24 hours, keeping your workshop cash-flow healthy.",
  },
  {
    icon: Clock,
    title: "Same-Day Dispatch",
    desc: "Orders placed before 4:30pm ship same working day from our Manchester facility. Next-day delivery to mainland UK as standard.",
  },
  {
    icon: RefreshCcw,
    title: "DOA Replacement Programme",
    desc: "Dead-on-arrival? We ship a replacement immediately and collect the faulty unit at our cost. No waiting, no fuss.",
  },
  {
    icon: Award,
    title: "ISO-9001 Aligned QC",
    desc: "Our quality management system follows ISO-9001 principles. Every process is documented, audited and continuously improved.",
  },
  {
    icon: Star,
    title: "9.4 / 10 Customer Rating",
    desc: "Over 28,000 verified reviews on Trustpilot. Real feedback from repair professionals who depend on us every day.",
  },
];

/* ─── Component ──────────────────────────────────────────── */
export default function QualityPage() {
  return (
    <div className="bg-white">
      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-[#0A0F2C] via-[#0D1845] to-[#0A1628] py-20 lg:py-28 relative overflow-hidden">
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 lg:px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/25 rounded-full px-4 py-1.5 mb-6">
              <Shield size={14} className="text-blue-400" />
              <span className="text-blue-300 text-sm font-medium">Quality Standards & Own Brands</span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-5 leading-tight">
              Every part. Every batch.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Zero compromise.
              </span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              We believe repair professionals deserve parts they can trust completely. Our multi-stage QC pipeline, transparent grading
              system and seven own-brand product lines are built around one principle: quality you can stake your reputation on.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#own-brands"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
              >
                Explore our brands <ArrowRight size={16} />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition-colors"
              >
                Talk to our QC team
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section className="border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "50,000+", label: "SKUs quality-checked" },
              { value: "6-stage", label: "QC pipeline" },
              { value: "99.4%", label: "batch pass rate" },
              { value: "7 brands", label: "designed in-house" },
            ].map((s) => (
              <div key={s.label} className="text-center py-3">
                <div className="text-2xl lg:text-3xl font-bold text-gray-900">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quality Tiers ── */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">Our product quality levels</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              We stock across three transparent quality tiers so you can choose the right part for every job and every budget.
            </p>
          </motion.div>
          <div className="grid lg:grid-cols-3 gap-6">
            {qualityTiers.map((tier, i) => (
              <motion.div
                key={tier.tier}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-2xl border border-l-4 p-6 ${tier.colour}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${tier.badge}`}>{tier.tier}</span>
                    <h3 className="text-lg font-bold text-gray-900 mt-2">{tier.label}</h3>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{tier.description}</p>
                <ul className="space-y-2">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle size={14} className="text-green-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testing Process ── */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">Our 6-stage testing process</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Before any product reaches your hands, it travels through a rigorous quality pipeline built on precision, documentation and accountability.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testingSteps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="relative bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="absolute top-4 right-4 text-5xl font-black text-gray-50 select-none leading-none">{s.step}</div>
                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-blue-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Own Brands ── */}
      <section id="own-brands" className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
              <Award size={14} />
              Exclusive own brands
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
              Seven brands. One standard: excellence.
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Developed in-house and manufactured exclusively for MobileSentrix, our own brands give you a specialist product for every repair category — backed by our own warranty and quality guarantee.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {ownBrands.map((brand, i) => {
              const Icon = brand.icon;
              return (
                <motion.div
                  key={brand.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  {/* Card header gradient */}
                  <div className={`h-2 w-full bg-gradient-to-r ${brand.gradient}`} />

                  <div className="p-5 flex flex-col flex-1">
                    {/* Icon + badge */}
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl ${brand.bg} border ${brand.border} flex items-center justify-center`}>
                        <Icon size={22} className={brand.accent} />
                      </div>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-gradient-to-r ${brand.gradient} text-white`}
                      >
                        {brand.badge}
                      </span>
                    </div>

                    {/* Name & category */}
                    <div className="mb-3">
                      <h3 className="text-xl font-bold text-gray-900 leading-tight">{brand.name}</h3>
                      <p className={`text-xs font-semibold uppercase tracking-wider mt-0.5 ${brand.accent}`}>{brand.category}</p>
                    </div>

                    <p className="text-sm text-gray-500 leading-relaxed mb-4">{brand.tagline}</p>
                    <p className="text-xs text-gray-400 leading-relaxed mb-5 flex-1">{brand.description}</p>

                    {/* Features */}
                    <ul className="space-y-1.5 mb-5">
                      {brand.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                          <CheckCircle size={12} className="text-green-500 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={`/search?brand=${encodeURIComponent(brand.name)}`}
                      className={`inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r ${brand.gradient} text-white opacity-90 hover:opacity-100 transition-opacity`}
                    >
                      Shop {brand.name} <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Trust Points / Warranty & Returns ── */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">Warranty, returns & trust</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Our after-sale commitments are as important as the product itself. Here's what you can count on when you buy from MobileSentrix.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trustPoints.map((tp, i) => {
              const Icon = tp.icon;
              return (
                <motion.div
                  key={tp.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-4 p-6 rounded-2xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{tp.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{tp.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-gradient-to-br from-[#0A0F2C] via-[#0D1845] to-[#0A1628] py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Ready to upgrade your supply chain?
            </h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto">
              Open a free trade account and get access to our full catalogue of quality-certified parts, including all seven own-brand ranges.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
              >
                Open trade account <ArrowRight size={16} />
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition-colors"
              >
                Browse catalogue
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}