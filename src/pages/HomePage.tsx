import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useNavigate } from "react-router";
import { motion, useInView, AnimatePresence } from "motion/react";
import {
  ArrowRight, Star, Shield, Truck, Clock, Zap,
  ChevronRight, Timer, Flame, Quote, CheckCircle,
  Headphones, ChevronLeft, Tag, TrendingUp, Smartphone,
  Cpu, Wrench, Battery, Package,
} from "lucide-react";
import { ProductCard } from "@/components/shared/ProductCard";
import {
  categories, featuredProducts, dealsOfTheWeek, reviews,
  getProductsByCategory,
} from "@/lib/data";
import { fmt } from "@/lib/store";
import { cn } from "@/lib/utils";

// ─── Hero Carousel Data ───────────────────────────────────────────────────────

const heroSlides = [
  {
    id: 1,
    badge: "New Arrival",
    badgeColor: "bg-blue-500",
    headline: "iPhone 15 Pro\nOLED Screens",
    sub: "OEM-grade displays — bench-tested, trade-priced, same-day UK dispatch.",
    cta: "Shop iPhone Parts",
    ctaLink: "/category/iphone-parts",
    ctaSecondary: "View All Screens",
    bg: "from-[#0A0F2C] via-[#0D1845] to-[#091630]",
    accent: "from-blue-500 to-cyan-400",
    stat1: { value: "50k+", label: "SKUs" },
    stat2: { value: "Next Day", label: "Delivery" },
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600&h=600",
    glowColor: "bg-blue-600/25",
  },
  {
    id: 2,
    badge: "Best Seller",
    badgeColor: "bg-emerald-500",
    headline: "Samsung Galaxy\nAMOLED Panels",
    sub: "OEM & aftermarket AMOLED screens for Galaxy S & A series. Trade accounts welcome.",
    cta: "Shop Samsung Parts",
    ctaLink: "/category/samsung-parts",
    ctaSecondary: "Trade Account →",
    bg: "from-[#0C1A0C] via-[#0A1F12] to-[#081A10]",
    accent: "from-emerald-500 to-teal-400",
    stat1: { value: "1,200+", label: "Samsung SKUs" },
    stat2: { value: "£0", label: "Min. Order" },
    image: "https://images.unsplash.com/photo-1611396000732-f8c9a933424f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600&h=600",
    glowColor: "bg-emerald-600/20",
  },
  {
    id: 3,
    badge: "Pro Grade",
    badgeColor: "bg-violet-500",
    headline: "Professional\nRepair Tools",
    sub: "Precision screwdrivers, opening kits, soldering stations — everything the pro needs.",
    cta: "Shop Tools",
    ctaLink: "/category/tools",
    ctaSecondary: "View Tool Kits",
    bg: "from-[#12090F] via-[#1A0C1A] to-[#0F0912]",
    accent: "from-violet-500 to-purple-400",
    stat1: { value: "200+", label: "Tool SKUs" },
    stat2: { value: "12-Mo", label: "Warranty" },
    image: "https://images.unsplash.com/photo-1556742419-3d4480213f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600&h=600",
    glowColor: "bg-violet-600/20",
  },
];

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const navigate = useNavigate();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const deals = dealsOfTheWeek.slice(0, 4);

  const [dealTimer, setDealTimer] = useState({ h: 11, m: 42, s: 30 });
  useEffect(() => {
    const t = setInterval(() => {
      setDealTimer((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return { h: 23, m: 59, s: 59 };
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const next = useCallback(() => setActive((a) => (a + 1) % heroSlides.length), []);
  const prev = useCallback(() => setActive((a) => (a - 1 + heroSlides.length) % heroSlides.length), []);

  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(next, 5500);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [paused, next]);

  const slide = heroSlides[active];

  return (
    <section
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={cn("relative bg-gradient-to-br transition-all duration-700", slide.bg)}>
        {/* Decorative blobs */}
        <div className={cn("absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none transition-all duration-700", slide.glowColor)} />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-800/10 rounded-full blur-3xl pointer-events-none" />
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="max-w-[90rem] mx-auto px-4 lg:px-6">
          <div className="flex gap-0 min-h-[480px] lg:min-h-[520px]">

            {/* ── LEFT: Main hero content ── */}
            <div className="flex-1 flex items-center py-12 lg:py-16 pr-0 lg:pr-8">
              <div className="max-w-xl w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.45 }}
                  >
                    {/* Badge */}
                    <div className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 mb-6 text-xs font-bold text-white", slide.badgeColor)}>
                      <div className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
                      {slide.badge}
                    </div>

                    {/* Headline */}
                    <h1
                      className="text-white font-black mb-5 leading-[1.1] whitespace-pre-line"
                      style={{ fontSize: "clamp(2.1rem, 4.5vw, 3.4rem)" }}
                    >
                      {slide.headline.split("\n")[0]}
                      <br />
                      <span className={cn("text-transparent bg-clip-text bg-gradient-to-r", slide.accent)}>
                        {slide.headline.split("\n")[1]}
                      </span>
                    </h1>

                    <p className="text-gray-300 text-base lg:text-lg mb-8 leading-relaxed max-w-md">
                      {slide.sub}
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-wrap items-center gap-3 mb-10">
                      <Link
                        to={slide.ctaLink}
                        className={cn(
                          "inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white text-sm shadow-lg transition-all hover:scale-105 active:scale-95 bg-gradient-to-r",
                          slide.accent
                        )}
                      >
                        {slide.cta}
                        <ArrowRight size={16} />
                      </Link>
                      <button
                        onClick={() => navigate(slide.ctaLink)}
                        className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-xl font-semibold text-white/80 text-sm border border-white/20 hover:border-white/40 hover:bg-white/10 transition-all"
                      >
                        {slide.ctaSecondary}
                      </button>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-7">
                      <div>
                        <div className="text-2xl font-black text-white">{slide.stat1.value}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{slide.stat1.label}</div>
                      </div>
                      <div className="w-px h-9 bg-white/10" />
                      <div>
                        <div className="text-2xl font-black text-white">{slide.stat2.value}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{slide.stat2.label}</div>
                      </div>
                      <div className="w-px h-9 bg-white/10" />
                      <div className="flex items-center gap-1.5">
                        <div className="flex gap-0.5">
                          {[1,2,3,4,5].map(s => <Star key={s} size={12} className="fill-amber-400 text-amber-400" />)}
                        </div>
                        <span className="text-xs text-gray-400">10k+ shops trust us</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Product image (visible on lg+) */}
              <div className="hidden lg:flex items-center justify-center w-72 xl:w-80 shrink-0 relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide.id + "-img"}
                    initial={{ opacity: 0, scale: 0.92, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, y: -12 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="relative w-64 h-64 xl:w-72 xl:h-72"
                  >
                    <div className="absolute inset-0 rounded-3xl overflow-hidden border border-white/10">
                      <img
                        src={slide.image}
                        alt={slide.headline}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                    {/* Floating badge */}
                    <div className="absolute -top-3 -right-3 bg-white rounded-2xl shadow-xl px-3 py-2">
                      <div className="text-xs font-black text-gray-900">In Stock</div>
                      <div className="text-[10px] text-emerald-600 font-semibold">Ready to ship</div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* ── RIGHT: Deals sidebar ── */}
            <div className="hidden xl:flex flex-col w-[300px] shrink-0 border-l border-white/10 bg-black/20 backdrop-blur-sm">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Flame size={14} className="text-red-400" />
                  <span className="text-white font-black text-sm uppercase tracking-wider">Flash Deals</span>
                </div>
                {/* Timer */}
                <div className="flex items-center gap-1">
                  {[dealTimer.h, dealTimer.m, dealTimer.s].map((v, i) => (
                    <span key={i} className="inline-flex items-center">
                      <span className="inline-block w-7 text-center bg-red-600 text-white text-xs font-black rounded py-0.5 tabular-nums">
                        {String(v).padStart(2, "0")}
                      </span>
                      {i < 2 && <span className="text-red-400 font-bold text-xs mx-0.5">:</span>}
                    </span>
                  ))}
                </div>
              </div>

              {/* Deal items */}
              <div className="flex-1 overflow-y-auto divide-y divide-white/5">
                {deals.map((p, i) => {
                  const disc = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
                  return (
                    <Link
                      key={p.id}
                      to={`/product/${p.slug}`}
                      className="flex items-center gap-3 px-4 py-3.5 hover:bg-white/5 transition-colors group"
                    >
                      <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-white/5 border border-white/10">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-white text-xs font-semibold line-clamp-2 leading-snug">{p.name}</div>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="text-white font-black text-sm">{fmt(p.price)}</span>
                          {p.compareAt && (
                            <span className="text-gray-500 text-xs line-through">{fmt(p.compareAt)}</span>
                          )}
                        </div>
                      </div>
                      {disc > 0 && (
                        <div className="shrink-0 bg-red-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded">
                          -{disc}%
                        </div>
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Footer CTA */}
              <Link
                to="/categories"
                className="flex items-center justify-center gap-2 px-4 py-3.5 border-t border-white/10 text-blue-300 hover:text-white text-xs font-bold hover:bg-white/5 transition-colors"
              >
                View All Deals <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* ── Carousel controls ── */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 xl:-translate-x-[calc(50%+150px)] flex items-center gap-3">
          <button
            onClick={prev}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex items-center gap-1.5">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={cn(
                  "transition-all rounded-full",
                  i === active
                    ? "w-6 h-2 bg-white"
                    : "w-2 h-2 bg-white/30 hover:bg-white/60"
                )}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* ── Category quick-access bar (below hero) ── */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-[90rem] mx-auto px-4 lg:px-6">
          <div className="flex items-center gap-0 overflow-x-auto scrollbar-hide">
            {[
              { icon: "📱", label: "iPhone Parts", slug: "iphone-parts" },
              { icon: "📲", label: "Samsung", slug: "samsung-parts" },
              { icon: "🔧", label: "Repair Tools", slug: "tools" },
              { icon: "🎒", label: "Accessories", slug: "accessories" },
              { icon: "🌐", label: "Other Brands", slug: "google-parts" },
              { icon: "🔋", label: "Batteries", slug: "iphone-parts" },
              { icon: "🪟", label: "Back Glass", slug: "iphone-parts" },
              { icon: "📦", label: "All Parts", slug: "" },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.slug ? `/category/${item.slug}` : "/categories"}
                className="flex flex-col items-center gap-1.5 px-6 py-4 text-center whitespace-nowrap border-r border-gray-100 last:border-r-0 transition-all group hover:bg-blue-50"
              >
                <span className="text-2xl group-hover:scale-110 transition-transform">{item.icon}</span>
                <span className="text-[11px] font-semibold text-gray-600 group-hover:text-blue-600 transition-colors">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Trust Pillars ────────────────────────────────────────────────────────────
function TrustSection() {
  const pillars = [
    { Icon: Truck,      title: "Free Next-Day Delivery", desc: "On all orders over £150 to UK mainland",  color: "text-blue-600",   bg: "bg-blue-50",   border: "border-blue-100",   iconBg: "bg-blue-100"   },
    { Icon: Shield,     title: "12-Month Warranty",      desc: "All parts covered, free returns on faults", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100", iconBg: "bg-emerald-100" },
    { Icon: Clock,      title: "Same-Day Dispatch",      desc: "Order before 4:30pm for same-day ship",  color: "text-violet-600", bg: "bg-violet-50", border: "border-violet-100", iconBg: "bg-violet-100" },
    { Icon: Headphones, title: "Trade Support 9–6",      desc: "Dedicated account managers for trade",   color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-100", iconBg: "bg-orange-100" },
  ];

  return (
    <section className="border-b border-gray-100 bg-white">
      <div className="max-w-[90rem] mx-auto px-4 lg:px-6 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map(({ Icon, title, desc, color, bg, border, iconBg }) => (
            <div
              key={title}
              className={cn(
                "flex items-start gap-4 p-5 rounded-2xl border transition-all hover:shadow-sm",
                bg, border
              )}
            >
              <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center shrink-0 mt-0.5", iconBg, color)}>
                <Icon size={21} />
              </div>
              <div>
                <div className={cn("text-sm font-bold leading-snug mb-1", color)}>{title}</div>
                <div className="text-[12px] text-gray-500 leading-relaxed">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Category Section ─────────────────────────────────────────────────────────
function CategorySection() {
  const featured = categories.slice(0, 6);

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-[90rem] mx-auto px-4 lg:px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2.5">Browse by Category</div>
            <h2 className="text-2xl lg:text-3xl font-black text-gray-900 leading-tight">Find Parts by Device</h2>
          </div>
          <Link to="/categories" className="hidden sm:flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors pb-1">
            All categories <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {featured.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              <Link
                to={`/category/${cat.slug}`}
                className="group flex flex-col items-center p-6 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-[0_6px_24px_rgba(37,99,235,0.10)] bg-white transition-all duration-200"
              >
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 transition-transform duration-200 group-hover:scale-110", cat.bgAccent)}>
                  {cat.icon}
                </div>
                <div className="text-sm font-bold text-gray-900 text-center leading-tight">{cat.name}</div>
                <div className="text-xs text-gray-400 mt-1.5">{cat.productCount} products</div>
                {cat.badge && (
                  <span className="mt-3 text-[10px] font-black text-white bg-blue-600 rounded-full px-2.5 py-0.5">{cat.badge}</span>
                )}
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 sm:hidden text-center">
          <Link to="/categories" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600">
            View all categories <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Featured Products ────────────────────────────────────────────────────────
function FeaturedSection() {
  const [activeTab, setActiveTab] = useState("featured");
  const tabs = [
    { key: "featured", label: "Featured" },
    { key: "iphone",   label: "iPhone"   },
    { key: "samsung",  label: "Samsung"  },
    { key: "tools",    label: "Tools"    },
  ];

  const productMap: Record<string, typeof featuredProducts> = {
    featured: featuredProducts.slice(0, 8),
    iphone:   getProductsByCategory("iphone-parts").slice(0, 8),
    samsung:  getProductsByCategory("samsung-parts").slice(0, 8),
    tools:    getProductsByCategory("tools").slice(0, 8),
  };

  const displayProducts = productMap[activeTab] ?? [];

  return (
    <section className="py-16 lg:py-20 bg-gray-50/60">
      <div className="max-w-[90rem] mx-auto px-4 lg:px-6">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2.5">Top Sellers</div>
            <h2 className="text-2xl lg:text-3xl font-black text-gray-900">Featured Products</h2>
          </div>
          {/* Tab bar */}
          <div className="flex items-center gap-1 p-1 bg-white rounded-xl border border-gray-200 shadow-sm">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-bold transition-all",
                  activeTab === t.key
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-500 hover:text-gray-800"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5"
        >
          {displayProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <Link
            to="/categories"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-gray-200 hover:border-blue-300 bg-white hover:bg-blue-50 text-gray-700 hover:text-blue-700 font-bold rounded-xl transition-all text-sm shadow-sm"
          >
            View all products <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Deals Section ────────────────────────────────────────────────────────────
function DealsSection() {
  const [timeLeft, setTimeLeft] = useState({ h: 11, m: 42, s: 30 });

  useEffect(() => {
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return { h: 23, m: 59, s: 59 };
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const deals = dealsOfTheWeek.slice(0, 3);

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-[90rem] mx-auto px-4 lg:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 rounded-full px-3.5 py-1.5 mb-3">
              <Flame size={13} className="text-red-500" />
              <span className="text-xs font-black text-red-600 uppercase tracking-wider">Limited Time</span>
            </div>
            <h2 className="text-2xl lg:text-3xl font-black text-gray-900">Deals of the Week</h2>
          </div>
          {/* Countdown */}
          <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3">
            <Timer size={16} className="text-gray-400 shrink-0" />
            <div className="flex items-center gap-1">
              {[timeLeft.h, timeLeft.m, timeLeft.s].map((v, i) => (
                <span key={i} className="inline-flex items-center">
                  <span className="inline-block min-w-[2.2rem] text-center bg-gray-900 text-white text-sm font-black rounded-lg py-1.5 px-1 tabular-nums">
                    {String(v).padStart(2, "0")}
                  </span>
                  {i < 2 && <span className="mx-1 text-gray-400 font-bold">:</span>}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {deals.map((p, i) => {
            const discount = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={`/product/${p.slug}`}
                  className="group block bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-[0_8px_32px_rgba(0,0,0,0.10)] hover:border-gray-200 transition-all duration-300"
                >
                  {/* Image — taller for visual weight */}
                  <div className="relative h-52 overflow-hidden bg-gray-100">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="bg-red-500 text-white text-xs font-black px-2.5 py-1 rounded-full">
                        -{discount}%
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-white font-bold text-sm line-clamp-2 leading-snug">{p.name}</div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-gray-900">{fmt(p.price)}</span>
                        {p.compareAt && (
                          <span className="text-sm text-gray-400 line-through">{fmt(p.compareAt)}</span>
                        )}
                      </div>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-lg">
                        Save {fmt(p.compareAt! - p.price)}
                      </span>
                    </div>

                    {/* Stock bar */}
                    <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden mb-2">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-red-500 to-orange-400"
                        style={{ width: `${40 + i * 15}%` }}
                      />
                    </div>
                    <div className="text-[11px] text-gray-400 font-medium">{p.stockCount} remaining — selling fast</div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Brands Marquee ───────────────────────────────────────────────────────────
function BrandsMarquee() {
  const brands = ["Apple", "Samsung", "Google", "Huawei", "OnePlus", "Xiaomi", "Sony", "LG", "Motorola", "Nokia", "iFixit", "Hakko"];

  return (
    <section className="py-12 border-y border-gray-100 bg-gray-50/40 overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-4 mb-6 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
          Trusted by repair professionals working with
        </span>
      </div>
      <div className="relative">
        <div className="flex gap-12 animate-[marquee_30s_linear_infinite] whitespace-nowrap">
          {[...brands, ...brands].map((b, i) => (
            <span
              key={i}
              className="text-sm font-bold text-gray-300 hover:text-gray-600 transition-colors cursor-default shrink-0"
            >
              {b}
            </span>
          ))}
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-gray-50/40 to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-gray-50/40 to-transparent pointer-events-none" />
      </div>
    </section>
  );
}

// ─── Stats & Testimonials ─────────────────────────────────────────────────────
function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  const stats = [
    { value: 50000, suffix: "+", label: "Products in stock",    desc: "Screens, batteries, tools & more" },
    { value: 10000, suffix: "+", label: "Active repair shops",  desc: "Across the UK & Ireland"          },
    { value: 99.2,  suffix: "%", label: "Satisfaction rate",    desc: "Based on 25k+ verified orders"    },
    { value: 48,    suffix: "hr", label: "Average dispatch",    desc: "Including weekends"               },
  ];

  const [displayed, setDisplayed] = useState(stats.map(() => 0));

  useEffect(() => {
    if (!inView) return;
    stats.forEach((s, i) => {
      const steps = 60;
      const duration = 1800;
      let step = 0;
      const interval = setInterval(() => {
        step++;
        const eased = 1 - Math.pow(1 - step / steps, 3);
        setDisplayed((prev) => {
          const next = [...prev];
          next[i] = s.value * eased;
          return next;
        });
        if (step >= steps) clearInterval(interval);
      }, duration / steps);
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <section className="py-16 lg:py-24 bg-[#0A0F2C]" ref={ref}>
      <div className="max-w-[90rem] mx-auto px-4 lg:px-6">

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((s, i) => (
            <div key={s.label} className="text-center">
              <div className="text-4xl lg:text-5xl font-black text-white mb-2">
                {s.value % 1 !== 0
                  ? displayed[i].toFixed(1)
                  : Math.round(displayed[i]).toLocaleString()}
                {s.suffix}
              </div>
              <div className="text-sm font-bold text-blue-300 mb-1">{s.label}</div>
              <div className="text-xs text-gray-500">{s.desc}</div>
            </div>
          ))}
        </div>

        {/* Reviews */}
        <div className="grid md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-7"
            >
              <Quote size={20} className="text-blue-400 mb-4" />
              <p className="text-gray-300 text-sm leading-relaxed">{r.text}</p>
              <div className="flex gap-0.5 mt-5 mb-4">
                {[1,2,3,4,5].map((s) => <Star key={s} size={13} className="fill-amber-400 text-amber-400" />)}
              </div>
              <div className="flex items-center gap-3">
                <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-xs font-black shrink-0", r.accent)}>
                  {r.initials}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{r.name}</div>
                  <div className="text-xs text-gray-500">{r.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Newsletter ───────────────────────────────────────────────────────────────
function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent]   = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSent(true);
  };

  return (
    <section className="py-16 lg:py-24 bg-gray-50/50">
      <div className="max-w-[90rem] mx-auto px-4 lg:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-7">
            <Zap size={14} className="text-blue-600" />
            <span className="text-xs font-black text-blue-700 uppercase tracking-wider">Trade Offers & New Stock</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-black text-gray-900 mb-4 leading-tight">
            Stay Ahead of the Competition
          </h2>
          <p className="text-gray-500 mb-10 text-base leading-relaxed">
            Get weekly trade deals, new arrivals, and repair industry news straight to your inbox.
          </p>

          {sent ? (
            <div className="inline-flex items-center gap-3 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-2xl px-8 py-4 font-bold text-sm">
              <CheckCircle size={20} />
              Thanks! You're on the list.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2.5 max-w-md mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 h-12 px-4 rounded-xl border border-gray-200 bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-sm shadow-sm"
              />
              <button
                type="submit"
                className="h-12 px-6 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold rounded-xl text-sm transition-all shadow-sm whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
          <p className="text-xs text-gray-400 mt-4">No spam. Unsubscribe anytime. ~2 emails/month.</p>
        </div>
      </div>
    </section>
  );
}

// ─── Export ───────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <style>{`
        @keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        .scrollbar-hide::-webkit-scrollbar{display:none}
        .scrollbar-hide{-ms-overflow-style:none;scrollbar-width:none}
      `}</style>
      <HeroSection />
      <TrustSection />
      <CategorySection />
      <FeaturedSection />
      <DealsSection />
      <BrandsMarquee />
      <StatsSection />
      <Newsletter />
    </>
  );
}