import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import {
  Recycle, PackageCheck, FlaskConical, Banknote,
  ChevronDown, ChevronRight, Search, CheckCircle,
  Truck, ShieldCheck, Clock, ArrowRight, Info,
  Smartphone, Tablet, Star, AlertCircle, BadgeCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Payout Data ───────────────────────────────────────────────────────────────
type PayoutRow = {
  model: string;
  gradeA: string;
  gradeB: string;
  gradeC: string;
  badge?: string;
};

const payoutData: Record<string, PayoutRow[]> = {
  iPhone: [
    { model: "iPhone 15 Pro Max", gradeA: "£68.00", gradeB: "£42.00", gradeC: "£18.00", badge: "Hot" },
    { model: "iPhone 15 Pro",     gradeA: "£61.00", gradeB: "£38.00", gradeC: "£15.00", badge: "Hot" },
    { model: "iPhone 15 Plus",    gradeA: "£52.00", gradeB: "£31.00", gradeC: "£12.00" },
    { model: "iPhone 15",         gradeA: "£48.00", gradeB: "£28.00", gradeC: "£11.00" },
    { model: "iPhone 14 Pro Max", gradeA: "£55.00", gradeB: "£34.00", gradeC: "£14.00" },
    { model: "iPhone 14 Pro",     gradeA: "£49.00", gradeB: "£30.00", gradeC: "£12.00" },
    { model: "iPhone 14 Plus",    gradeA: "£42.00", gradeB: "£25.00", gradeC: "£9.00" },
    { model: "iPhone 14",         gradeA: "£38.00", gradeB: "£22.00", gradeC: "£8.00" },
    { model: "iPhone 13 Pro Max", gradeA: "£44.00", gradeB: "£27.00", gradeC: "£10.00" },
    { model: "iPhone 13 Pro",     gradeA: "£40.00", gradeB: "£24.00", gradeC: "£9.00" },
    { model: "iPhone 13",         gradeA: "£32.00", gradeB: "£19.00", gradeC: "£7.00" },
    { model: "iPhone 13 Mini",    gradeA: "£28.00", gradeB: "£16.00", gradeC: "£6.00" },
    { model: "iPhone 12 Pro Max", gradeA: "£36.00", gradeB: "£22.00", gradeC: "£8.00" },
    { model: "iPhone 12 Pro",     gradeA: "£32.00", gradeB: "£19.00", gradeC: "£7.00" },
    { model: "iPhone 12",         gradeA: "£26.00", gradeB: "£15.00", gradeC: "£5.00" },
    { model: "iPhone 12 Mini",    gradeA: "£22.00", gradeB: "£13.00", gradeC: "£4.00" },
    { model: "iPhone 11 Pro Max", gradeA: "£28.00", gradeB: "£16.00", gradeC: "£5.00" },
    { model: "iPhone 11 Pro",     gradeA: "£24.00", gradeB: "£14.00", gradeC: "£4.50" },
    { model: "iPhone 11",         gradeA: "£18.00", gradeB: "£10.00", gradeC: "£3.50" },
    { model: "iPhone XS Max",     gradeA: "£20.00", gradeB: "£11.00", gradeC: "£3.00" },
    { model: "iPhone XS",         gradeA: "£17.00", gradeB: "£9.00",  gradeC: "£2.50" },
    { model: "iPhone XR",         gradeA: "£14.00", gradeB: "£8.00",  gradeC: "£2.00" },
    { model: "iPhone X",          gradeA: "£15.00", gradeB: "£8.50",  gradeC: "£2.50" },
  ],
  Samsung: [
    { model: "Galaxy S24 Ultra",  gradeA: "£62.00", gradeB: "£38.00", gradeC: "£16.00", badge: "Hot" },
    { model: "Galaxy S24+",       gradeA: "£54.00", gradeB: "£33.00", gradeC: "£13.00" },
    { model: "Galaxy S24",        gradeA: "£46.00", gradeB: "£28.00", gradeC: "£11.00" },
    { model: "Galaxy S23 Ultra",  gradeA: "£52.00", gradeB: "£32.00", gradeC: "£13.00" },
    { model: "Galaxy S23+",       gradeA: "£44.00", gradeB: "£27.00", gradeC: "£10.00" },
    { model: "Galaxy S23",        gradeA: "£38.00", gradeB: "£23.00", gradeC: "£9.00" },
    { model: "Galaxy S22 Ultra",  gradeA: "£42.00", gradeB: "£25.00", gradeC: "£9.00" },
    { model: "Galaxy S22+",       gradeA: "£35.00", gradeB: "£21.00", gradeC: "£7.00" },
    { model: "Galaxy S22",        gradeA: "£30.00", gradeB: "£18.00", gradeC: "£6.00" },
    { model: "Galaxy S21 Ultra",  gradeA: "£34.00", gradeB: "£20.00", gradeC: "£7.00" },
    { model: "Galaxy S21+",       gradeA: "£28.00", gradeB: "£16.00", gradeC: "£5.50" },
    { model: "Galaxy S21",        gradeA: "£24.00", gradeB: "£14.00", gradeC: "£5.00" },
    { model: "Galaxy Note 20 Ultra", gradeA: "£32.00", gradeB: "£19.00", gradeC: "£6.50" },
    { model: "Galaxy Note 20",    gradeA: "£26.00", gradeB: "£15.00", gradeC: "£5.00" },
    { model: "Galaxy A54",        gradeA: "£22.00", gradeB: "£13.00", gradeC: "£4.00" },
    { model: "Galaxy A53",        gradeA: "£18.00", gradeB: "£10.00", gradeC: "£3.00" },
  ],
  "Google Pixel": [
    { model: "Pixel 9 Pro XL",   gradeA: "£58.00", gradeB: "£35.00", gradeC: "£14.00", badge: "Hot" },
    { model: "Pixel 9 Pro",      gradeA: "£52.00", gradeB: "£31.00", gradeC: "£12.00" },
    { model: "Pixel 9",          gradeA: "£44.00", gradeB: "£26.00", gradeC: "£10.00" },
    { model: "Pixel 8 Pro",      gradeA: "£46.00", gradeB: "£28.00", gradeC: "£11.00" },
    { model: "Pixel 8",          gradeA: "£38.00", gradeB: "£23.00", gradeC: "£9.00" },
    { model: "Pixel 7 Pro",      gradeA: "£34.00", gradeB: "£20.00", gradeC: "£7.00" },
    { model: "Pixel 7",          gradeA: "£28.00", gradeB: "£16.00", gradeC: "£6.00" },
    { model: "Pixel 6 Pro",      gradeA: "£26.00", gradeB: "£15.00", gradeC: "£5.00" },
    { model: "Pixel 6",          gradeA: "£22.00", gradeB: "£12.00", gradeC: "£4.00" },
  ],
  iPad: [
    { model: "iPad Pro 12.9\" M2", gradeA: "£72.00", gradeB: "£44.00", gradeC: "£18.00", badge: "Premium" },
    { model: "iPad Pro 11\" M2",   gradeA: "£58.00", gradeB: "£35.00", gradeC: "£14.00" },
    { model: "iPad Air 5",         gradeA: "£46.00", gradeB: "£28.00", gradeC: "£11.00" },
    { model: "iPad Air 4",         gradeA: "£38.00", gradeB: "£23.00", gradeC: "£8.00" },
    { model: "iPad 10",            gradeA: "£32.00", gradeB: "£19.00", gradeC: "£7.00" },
    { model: "iPad Mini 6",        gradeA: "£34.00", gradeB: "£20.00", gradeC: "£7.50" },
  ],
};

const gradeInfo = [
  {
    grade: "A",
    label: "Grade A — OEM / Perfect",
    color: "text-emerald-600 bg-emerald-50 border-emerald-200",
    dot: "bg-emerald-500",
    desc: "LCD and touch fully functional. No cracks, dead pixels, or burn-in. OEM quality.",
  },
  {
    grade: "B",
    label: "Grade B — Working / Minor Flaw",
    color: "text-amber-600 bg-amber-50 border-amber-200",
    dot: "bg-amber-500",
    desc: "LCD and touch work correctly. Minor scratches or slight discolouration acceptable.",
  },
  {
    grade: "C",
    label: "Grade C — Functional / Cracked Glass",
    color: "text-rose-600 bg-rose-50 border-rose-200",
    dot: "bg-rose-500",
    desc: "LCD works, touch functions. Cracked glass or heavier cosmetic damage present.",
  },
];

const processSteps = [
  {
    step: "01",
    icon: PackageCheck,
    title: "Submit Your Request",
    desc: "Log in, fill out the buyback form with device models and quantities, choose payout method (Bank Transfer or Store Credit), and request your free pre-paid shipping label.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    step: "02",
    icon: FlaskConical,
    title: "We Test & Grade",
    desc: "Pack your screens securely and drop them off. Upon arrival our technicians test every unit — LCD, touch, backlights, and connectors — then assign a grade and calculate your payout.",
    color: "from-violet-500 to-purple-600",
  },
  {
    step: "03",
    icon: Banknote,
    title: "Receive Your Payout",
    desc: "Within 1–3 business days you'll receive a detailed report and your payout via bank transfer (no fees) or as instant store credit with a 5% bonus on top.",
    color: "from-emerald-500 to-teal-600",
  },
];

const faqs = [
  {
    q: "Is there a minimum quantity to send?",
    a: "No minimum quantity required. However, if the total payout is under £50, a £6.95 shipping label fee is deducted from your payout to cover courier costs.",
  },
  {
    q: "How long does the payout process take?",
    a: "Typically 1–3 business days after we receive your shipment. You'll receive an email confirmation when the parcel arrives, and another with your full grading report and payout confirmation.",
  },
  {
    q: "What if a screen I sent is graded lower than expected?",
    a: "You'll receive our detailed grading report with photos of any faults found. You can choose to accept the revised payout or request the screens be returned (a return shipping fee applies).",
  },
  {
    q: "Can I mix different models in one shipment?",
    a: "Absolutely — you can include any mix of iPhone, Samsung, Google Pixel, and iPad screens in a single shipment. Just list each model and quantity in the buyback form.",
  },
  {
    q: "What screens are NOT accepted?",
    a: "Screens with water damage indicators triggered, screens with no LCD function (completely dead), or screens missing the connector are not eligible. Cracked glass alone does not disqualify a screen.",
  },
  {
    q: "Store credit vs bank transfer — any difference?",
    a: "Bank transfer is fee-free and processed within 1 business day of payout confirmation. Store credit gives you an automatic 5% bonus on top of your payout value and is added instantly to your account.",
  },
  {
    q: "Do I need a trade account to use buyback?",
    a: "You need a registered MobileSentrix account. Any registered customer — trade or retail — can use the LCD Buyback service.",
  },
  {
    q: "Are the payout prices guaranteed?",
    a: "Prices are estimates. Final payouts depend on grading at our warehouse. Prices shown are valid for 7 days from form submission and are reviewed regularly to reflect market rates.",
  },
];

// ── Components ────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0A0F2C] via-[#0D1845] to-[#0A1628] py-20 lg:py-28">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`, backgroundSize: "40px 40px" }}
        />
      </div>

      <div className="container-page relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-400/25 rounded-full px-4 py-1.5 mb-6">
              <Recycle size={14} className="text-emerald-400" />
              <span className="text-emerald-300 text-sm font-medium">LCD Buyback Programme</span>
            </div>
            <h1 className="text-white font-bold mb-5" style={{ fontSize: "clamp(2rem,4.5vw,3.2rem)", lineHeight: 1.15 }}>
              Turn Broken Screens<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-300">
                Into Real Cash
              </span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-lg">
              Collect your used iPhone, Samsung, Google Pixel & iPad screens — working or cracked glass — and we'll pay you market-rate cash or store credit within 3 business days.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              {[
                { label: "Free Pre-Paid Shipping", icon: Truck },
                { label: "Payout in 1–3 Days", icon: Clock },
                { label: "No Minimum Quantity", icon: CheckCircle },
              ].map(({ label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-2 bg-white/8 border border-white/12 rounded-xl px-3 py-2">
                  <Icon size={14} className="text-emerald-400" />
                  <span className="text-gray-200 text-sm font-medium">{label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="#submit-form" className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-500/25 text-sm">
                Start Your Buyback <ArrowRight size={16} />
              </a>
              <a href="#payout-table" className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-xl transition-all text-sm">
                View Payout Prices
              </a>
            </div>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden lg:grid grid-cols-2 gap-4"
          >
            {[
              { value: "£68", label: "Top payout per screen", sub: "iPhone 15 Pro Max Grade A", color: "from-emerald-500/20 to-teal-500/10 border-emerald-500/20" },
              { value: "3", label: "Days to payout", sub: "1–3 business days guaranteed", color: "from-blue-500/20 to-indigo-500/10 border-blue-500/20" },
              { value: "5%", label: "Store credit bonus", sub: "Extra value vs bank transfer", color: "from-violet-500/20 to-purple-500/10 border-violet-500/20" },
              { value: "50K+", label: "Screens processed", sub: "Trusted by 10,000+ shops", color: "from-amber-500/20 to-orange-500/10 border-amber-500/20" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className={cn("rounded-2xl border bg-gradient-to-br p-5", s.color)}
              >
                <div className="text-3xl font-bold text-white mb-1">{s.value}</div>
                <div className="text-sm font-semibold text-gray-200">{s.label}</div>
                <div className="text-xs text-gray-400 mt-0.5">{s.sub}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="py-16 lg:py-20 bg-gray-50/50">
      <div className="container-page">
        <div className="text-center mb-12">
          <div className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-2">How It Works</div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Simple 3-Step Process</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">From doorstep to payout in as little as 24 hours after we receive your screens.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-px border-t-2 border-dashed border-gray-200 z-0" />
          <div className="hidden md:block absolute top-16 left-1/2 right-1/4 h-px border-t-2 border-dashed border-gray-200 z-0" />

          {processSteps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="relative z-10 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={cn("w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center shrink-0 shadow-sm", s.color)}>
                  <s.icon size={22} className="text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-400 tracking-wider">STEP {s.step}</div>
                  <h3 className="font-bold text-gray-900 mt-0.5">{s.title}</h3>
                </div>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GradeGuideSection() {
  return (
    <section className="py-12 border-y border-gray-100">
      <div className="container-page">
        <div className="flex items-center gap-2 mb-6">
          <BadgeCheck size={20} className="text-blue-600" />
          <h2 className="text-lg font-bold text-gray-900">Our Grading Standards</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {gradeInfo.map((g) => (
            <div key={g.grade} className={cn("rounded-2xl border p-5", g.color)}>
              <div className="flex items-center gap-2 mb-2">
                <div className={cn("w-3 h-3 rounded-full", g.dot)} />
                <span className="font-bold text-sm">{g.label}</span>
              </div>
              <p className="text-sm opacity-80 leading-relaxed">{g.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-4 flex items-start gap-1.5">
          <Info size={13} className="shrink-0 mt-0.5" />
          Screens with water damage, dead LCDs (no backlight), or missing connectors are not eligible for buyback.
        </p>
      </div>
    </section>
  );
}

function PayoutTableSection() {
  const [activeTab, setActiveTab] = useState<keyof typeof payoutData>("iPhone");
  const [search, setSearch] = useState("");
  const tabs = Object.keys(payoutData) as (keyof typeof payoutData)[];

  const filtered = payoutData[activeTab].filter((r) =>
    r.model.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="payout-table" className="py-16 lg:py-20">
      <div className="container-page">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-2">Payout Prices</div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Current Buyback Rates</h2>
            <p className="text-gray-500 text-sm mt-1">Prices updated weekly. Final payout confirmed after testing.</p>
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search model…"
              className="w-full h-10 pl-9 pr-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
            />
          </div>
        </div>

        {/* Device tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setSearch(""); }}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all border",
                activeTab === tab
                  ? "bg-[#0A0F2C] text-white border-transparent shadow-sm"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
              )}
            >
              {tab === "iPhone" && <Smartphone size={14} />}
              {tab === "Samsung" && <Smartphone size={14} />}
              {tab === "Google Pixel" && <Smartphone size={14} />}
              {tab === "iPad" && <Tablet size={14} />}
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
        >
          {/* Table header */}
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-0 bg-[#0A0F2C] text-white">
            <div className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider">Model</div>
            <div className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-center w-28">
              <span className="flex items-center justify-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />Grade A
              </span>
            </div>
            <div className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-center w-28">
              <span className="flex items-center justify-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />Grade B
              </span>
            </div>
            <div className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-center w-28">
              <span className="flex items-center justify-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-400 inline-block" />Grade C
              </span>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 text-center text-gray-400 text-sm bg-white">No models found for "{search}"</div>
          ) : (
            filtered.map((row, i) => (
              <div
                key={row.model}
                className={cn(
                  "grid grid-cols-[1fr_auto_auto_auto] items-center hover:bg-blue-50/40 transition-colors",
                  i % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                )}
              >
                <div className="px-5 py-3.5 flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-900">{row.model}</span>
                  {row.badge && (
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full",
                      row.badge === "Hot" ? "bg-red-100 text-red-600" : "bg-violet-100 text-violet-600"
                    )}>
                      {row.badge}
                    </span>
                  )}
                </div>
                <div className="px-4 py-3.5 text-center w-28">
                  <span className="text-sm font-bold text-emerald-600">{row.gradeA}</span>
                </div>
                <div className="px-4 py-3.5 text-center w-28">
                  <span className="text-sm font-bold text-amber-600">{row.gradeB}</span>
                </div>
                <div className="px-4 py-3.5 text-center w-28">
                  <span className="text-sm font-bold text-rose-500">{row.gradeC}</span>
                </div>
              </div>
            ))
          )}
        </motion.div>

        <p className="text-xs text-gray-400 mt-4 flex items-start gap-1.5">
          <AlertCircle size={13} className="shrink-0 mt-0.5" />
          All prices are per-unit estimates in GBP exc. VAT. Final values confirmed after grading at our Manchester warehouse.
        </p>
      </div>
    </section>
  );
}

// ── Buyback Request Form ──────────────────────────────────────────────────────
type LineItem = { model: string; qty: string; grade: "A" | "B" | "C" };

function BuybackFormSection() {
  const [lines, setLines] = useState<LineItem[]>([{ model: "", qty: "1", grade: "A" }]);
  const [payout, setPayout] = useState<"bank" | "credit">("bank");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const addLine = () => setLines((l) => [...l, { model: "", qty: "1", grade: "A" }]);
  const removeLine = (i: number) => setLines((l) => l.filter((_, idx) => idx !== i));
  const updateLine = <K extends keyof LineItem>(i: number, key: K, val: LineItem[K]) =>
    setLines((l) => l.map((row, idx) => (idx === i ? { ...row, [key]: val } : row)));

  const allModels = Object.values(payoutData)
    .flat()
    .map((r) => r.model)
    .sort();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="submit-form" className="py-16 lg:py-20 bg-gray-50/50">
        <div className="container-page max-w-2xl mx-auto text-center">
          <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 200 }}>
            <div className="w-20 h-20 mx-auto rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center mb-6">
              <CheckCircle size={38} className="text-emerald-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Request Submitted!</h2>
            <p className="text-gray-500 mb-2">We'll email your free pre-paid shipping label to <strong>{email}</strong> within 2 hours.</p>
            <p className="text-gray-400 text-sm mb-8">
              Pack your screens securely, attach the label, and drop off at any DPD pickup point. Your payout report will follow within 1–3 business days of us receiving your parcel.
            </p>
            <div className="rounded-2xl bg-white border border-gray-100 p-5 text-left space-y-2 mb-8 shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">What happens next</div>
              {[
                "Free DPD shipping label sent to your email",
                "Pack & drop off at any DPD pickup point",
                "We test & grade each screen on arrival",
                "Detailed report + payout confirmation emailed",
              ].map((step, i) => (
                <div key={step} className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold shrink-0">
                    {i + 1}
                  </div>
                  {step}
                </div>
              ))}
            </div>
            <button
              onClick={() => { setSubmitted(false); setLines([{ model: "", qty: "1", grade: "A" }]); setName(""); setEmail(""); setBusiness(""); }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A0F2C] hover:bg-[#0A0F2C]/90 text-white font-semibold rounded-xl transition-colors text-sm"
            >
              Submit Another Request
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="submit-form" className="py-16 lg:py-20 bg-gray-50/50">
      <div className="container-page">
        <div className="grid lg:grid-cols-[1fr_380px] gap-10 lg:gap-14 items-start">
          {/* Form */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-2">Start Buyback</div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Submit Your Request</h2>
            <p className="text-gray-500 text-sm mb-8">Fill in your details and the screens you'd like to sell. We'll send a free shipping label within 2 hours.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact details */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
                <h3 className="font-semibold text-gray-900 text-sm">Your Details</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Full Name *</label>
                    <input
                      required value={name} onChange={(e) => setName(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                      placeholder="Jamie Davies"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email Address *</label>
                    <input
                      type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                      placeholder="you@repairshop.co.uk"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Business Name (optional)</label>
                  <input
                    value={business} onChange={(e) => setBusiness(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                    placeholder="FixHub Manchester"
                  />
                </div>
              </div>

              {/* Screen lines */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900 text-sm">Screens to Sell</h3>
                  <button
                    type="button" onClick={addLine}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    + Add Row
                  </button>
                </div>

                <div className="space-y-3">
                  {/* Column headers */}
                  <div className="grid grid-cols-[1fr_80px_100px_36px] gap-2 px-0.5">
                    <span className="text-xs font-semibold text-gray-400">Model</span>
                    <span className="text-xs font-semibold text-gray-400">Qty</span>
                    <span className="text-xs font-semibold text-gray-400">Grade</span>
                    <span />
                  </div>

                  <AnimatePresence>
                    {lines.map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.15 }}
                        className="grid grid-cols-[1fr_80px_100px_36px] gap-2 items-center"
                      >
                        <div className="relative">
                          <input
                            list="model-list"
                            required
                            value={line.model}
                            onChange={(e) => updateLine(i, "model", e.target.value)}
                            className="w-full h-10 px-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                            placeholder="iPhone 15 Pro…"
                          />
                          <datalist id="model-list">
                            {allModels.map((m) => <option key={m} value={m} />)}
                          </datalist>
                        </div>
                        <input
                          type="number" min="1" max="999" required
                          value={line.qty}
                          onChange={(e) => updateLine(i, "qty", e.target.value)}
                          className="h-10 w-full px-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-sm text-center"
                        />
                        <select
                          value={line.grade}
                          onChange={(e) => updateLine(i, "grade", e.target.value as "A" | "B" | "C")}
                          className="h-10 w-full px-2 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-400 outline-none text-sm"
                        >
                          <option value="A">Grade A</option>
                          <option value="B">Grade B</option>
                          <option value="C">Grade C</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => lines.length > 1 && removeLine(i)}
                          className={cn(
                            "w-9 h-10 rounded-xl flex items-center justify-center text-lg font-bold transition-colors",
                            lines.length > 1 ? "text-gray-400 hover:text-red-500 hover:bg-red-50" : "text-gray-200 cursor-not-allowed"
                          )}
                        >
                          ×
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Payout method */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <h3 className="font-semibold text-gray-900 text-sm mb-4">Payout Method</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    {
                      id: "bank",
                      title: "Bank Transfer",
                      sub: "Direct to your account — no fees",
                      icon: Banknote,
                      badge: null,
                    },
                    {
                      id: "credit",
                      title: "Store Credit",
                      sub: "Instant credit to your account",
                      icon: Star,
                      badge: "+5% Bonus",
                    },
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      className={cn(
                        "relative flex items-start gap-3 rounded-2xl border-2 p-4 cursor-pointer transition-all",
                        payout === opt.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300 bg-white"
                      )}
                    >
                      <input
                        type="radio" name="payout" value={opt.id}
                        checked={payout === opt.id}
                        onChange={() => setPayout(opt.id as "bank" | "credit")}
                        className="sr-only"
                      />
                      <div className={cn(
                        "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                        payout === opt.id ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500"
                      )}>
                        <opt.icon size={17} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-gray-900">{opt.title}</span>
                          {opt.badge && (
                            <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                              {opt.badge}
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-gray-500">{opt.sub}</span>
                      </div>
                      {payout === opt.id && (
                        <CheckCircle size={16} className="text-blue-600 shrink-0 mt-0.5" />
                      )}
                    </label>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Additional Notes (optional)</label>
                <textarea
                  value={notes} onChange={(e) => setNotes(e.target.value)} rows={3}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-sm resize-none"
                  placeholder="Any special notes about your screens, known issues, or questions for our team…"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20 text-sm"
              >
                {loading ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing…</>
                ) : (
                  <><PackageCheck size={17} /> Submit Buyback Request</>
                )}
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <aside className="space-y-4 lg:sticky lg:top-28 self-start">
            {/* Trust */}
            <div className="rounded-2xl bg-[#0A0F2C] p-5 text-white">
              <h4 className="font-bold text-sm mb-4">Why sell to us?</h4>
              <div className="space-y-3">
                {[
                  { icon: Truck, title: "Free Pre-Paid Shipping", sub: "DPD collection from your door or nearest pickup point" },
                  { icon: ShieldCheck, title: "Secure & Insured", sub: "All parcels fully insured in transit" },
                  { icon: Clock, title: "Fast Payout", sub: "1–3 business days from receipt of screens" },
                  { icon: Recycle, title: "Eco-Conscious", sub: "Screens recycled or refurbished responsibly" },
                ].map(({ icon: Icon, title, sub }) => (
                  <div key={title} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={15} className="text-blue-300" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{title}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Store credit bonus callout */}
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5">
              <div className="flex items-center gap-2 mb-2">
                <Star size={16} className="text-emerald-600 fill-emerald-600" />
                <span className="font-bold text-emerald-800 text-sm">Store Credit = +5% Bonus</span>
              </div>
              <p className="text-xs text-emerald-700 leading-relaxed">
                Choose store credit and we'll add an automatic 5% bonus to your total payout — spend it on any parts, tools, or accessories in our catalogue.
              </p>
            </div>

            {/* Support CTA */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h4 className="font-semibold text-gray-900 text-sm mb-2">Questions?</h4>
              <p className="text-xs text-gray-500 mb-3">Our buyback team is available Mon–Fri 9am–6pm.</p>
              <Link to="/contact" className="w-full h-9 border border-gray-200 hover:border-blue-300 rounded-xl text-sm font-semibold text-gray-700 hover:text-blue-700 flex items-center justify-center gap-1.5 transition-all">
                Contact Us <ChevronRight size={13} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-16 lg:py-20 border-t border-gray-100">
      <div className="container-page max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-2">FAQ</div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              layout
              className="rounded-2xl border border-gray-100 bg-white overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50/50 transition-colors"
              >
                <span className="font-semibold text-gray-900 text-sm pr-4">{faq.q}</span>
                <ChevronDown
                  size={18}
                  className={cn("text-gray-400 shrink-0 transition-transform", open === i && "rotate-180")}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-3">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBanner() {
  return (
    <section className="py-16 bg-gradient-to-br from-[#0A0F2C] via-[#0D1845] to-[#0A1628]">
      <div className="container-page text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Recycle size={36} className="text-emerald-400 mx-auto mb-4" />
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">
            Ready to turn broken screens into cash?
          </h2>
          <p className="text-gray-300 mb-8 max-w-lg mx-auto">
            Over 50,000 screens processed. Trusted by 10,000+ repair shops across the UK. Start your first buyback today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href="#submit-form" className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl transition-colors shadow-lg shadow-emerald-500/20 text-sm">
              Submit Buyback Request <ArrowRight size={16} />
            </a>
            <a href="#payout-table" className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-xl transition-colors text-sm">
              View All Payout Prices
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Page Export ───────────────────────────────────────────────────────────────
export default function LcdBuybackPage() {
  return (
    <div>
      <HeroSection />
      <ProcessSection />
      <GradeGuideSection />
      <PayoutTableSection />
      <BuybackFormSection />
      <FaqSection />
      <CtaBanner />
    </div>
  );
}