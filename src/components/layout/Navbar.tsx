import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Search, ShoppingCart, User, Menu, X, ChevronDown,
  Zap, Heart, LogOut, Package, Settings, ChevronRight,
  Recycle, Grid3X3, Shield, Truck, Clock, Star,
} from "lucide-react";
import { useShop, cartTotals } from "@/lib/store";
import { useAuth } from "@/context/AuthContext";
import { RegionSwitcher } from "@/components/shared/RegionSwitcher";
import { useRegion } from "@/context/RegionContext";
import { cn } from "@/lib/utils";
import { ShippingCountdown } from "@/components/shared/ShippingCountdown";

// ─── Nav Data ─────────────────────────────────────────────────────────────────

const navCategories = [
  {
    label: "iPhone Parts",
    slug: "iphone-parts",
    icon: "📱",
    sub: ["Screens & Displays", "Batteries", "Back Glass", "Cameras", "Charging Ports", "Flex Cables"],
  },
  {
    label: "Samsung Parts",
    slug: "samsung-parts",
    icon: "📲",
    sub: ["AMOLED Screens", "Batteries", "Back Covers", "Cameras", "Charging Ports", "Flex Cables"],
  },
  {
    label: "Tools & Equipment",
    slug: "tools",
    icon: "🔧",
    sub: ["Opening Tools", "Screwdrivers", "Soldering Equipment", "Testing Tools", "UV Curing Lamps", "Workstations"],
  },
  {
    label: "Accessories",
    slug: "accessories",
    icon: "🎒",
    sub: ["Cases & Covers", "Screen Protectors", "Cables & Chargers", "Audio", "Wireless Charging", "Power Banks"],
  },
  {
    label: "Other Brands",
    slug: "google-parts",
    icon: "🌐",
    sub: ["Google Pixel", "iPad & Tablet", "MacBook & Laptop", "Soldering & Micro", "Logic Boards", "Refurbished"],
  },
];

const topBarLinks = [
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Blog", to: "/blog" },
  { label: "FAQ", to: "/faq" },
];

// ─── Main Component ───────────────────────────────────────────────────────────

export function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ]                   = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navigate  = useNavigate();
  const location  = useLocation();
  const { user, logout } = useAuth();
  const { region, currency, exVat, toggleExVat } = useRegion();
  const cart     = useShop((s) => s.cart);
  const wishlist = useShop((s) => s.wishlist);
  const { count } = cartTotals(cart);

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on route change
  useEffect(() => {
    setMobileOpen(false);
    setActiveMenu(null);
    setUserMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) {
      navigate(`/search?q=${encodeURIComponent(q.trim())}`);
      setSearchOpen(false);
      setQ("");
    }
  };

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate("/");
  };

  const handleMenuEnter = (label: string) => {
    if (menuTimeout.current) clearTimeout(menuTimeout.current);
    setActiveMenu(label);
  };

  const handleMenuLeave = () => {
    menuTimeout.current = setTimeout(() => setActiveMenu(null), 100);
  };

  return (
    <>
      {/* ═══════════════════════════════════════════════════
          TOP BAR  — announcement + links only (no region/LCD buyback)
      ═══════════════════════════════════════════════════ */}
      <div className="bg-[#0A0F2C] text-white">
        <div className="max-w-[90rem] mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-8 gap-4">

            {/* Left: page links */}
            <div className="hidden md:flex items-center gap-5">
              {topBarLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-[11px] text-gray-400 hover:text-white transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>

            {/* Center: announcement (absolutely centered on md+) */}
            <div className="flex items-center gap-2 text-[11px] text-gray-300 md:absolute md:left-1/2 md:-translate-x-1/2 whitespace-nowrap">
              <Zap size={11} className="text-blue-400 shrink-0" />
              <span>Free next-day delivery on orders over</span>
              <span className="font-semibold text-white">{currency.symbol}150</span>
              <span className="hidden sm:inline text-gray-600 mx-0.5">—</span>
              <Link
                to="/about"
                className="hidden sm:inline text-blue-400 hover:text-blue-300 font-medium transition-colors underline-offset-2 hover:underline"
              >
                Trade accounts, apply now
              </Link>
            </div>

            {/* Right: empty spacer to keep announcement centered */}
            <div className="hidden md:flex items-center gap-5 invisible">
              {topBarLinks.map((l) => (
                <span key={l.to} className="text-[11px]">{l.label}</span>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          SHIPPING COUNTDOWN BANNER
      ═══════════════════════════════════════════════════════ */}
      <ShippingCountdown variant="banner" />

      {/* ═══════════════════════════════════════════════
          MAIN STICKY HEADER (logo + search + region + icons)
      ═══════════════════════════════════════════════ */}
      <motion.div
        className={cn(
          "sticky top-0 z-50 bg-white transition-all duration-300",
          scrolled
            ? "shadow-[0_1px_20px_rgba(0,0,0,0.09)] border-b border-gray-100/80"
            : "border-b border-gray-100"
        )}
      >
        {/* ── Logo · Search · Region · Icons row ── */}
        <div className="max-w-[90rem] mx-auto px-4 lg:px-6">
          <div className="flex items-center gap-4 h-16">

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-1 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>

            {/* ── Logo ── */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-sm">
                <span className="text-white text-xs font-extrabold tracking-tight">MS</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[#0A0F2C] font-black text-[17px] tracking-tight">
                  Mobile<span className="text-blue-600">Sentrix</span>
                </span>
                <span className="hidden sm:block text-[9px] text-gray-400 font-medium tracking-widest uppercase mt-px">
                  UK's #1 Parts Supplier
                </span>
              </div>
            </Link>

            {/* ── Search Bar ── */}
            <div className="hidden md:flex flex-1 max-w-xl mx-auto">
              <form onSubmit={handleSearch} className="relative w-full">
                {/* Category prefix */}
                <div className="absolute left-0 top-0 bottom-0 flex items-center border-r border-gray-200 px-3 gap-1 pointer-events-none select-none">
                  <span className="text-[11px] font-semibold text-gray-500 whitespace-nowrap hidden lg:block">All</span>
                  <ChevronDown size={11} className="text-gray-400" />
                </div>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search 50,000+ products — screens, batteries, tools…"
                  className="w-full h-10 pl-14 pr-24 rounded-xl border border-gray-200 bg-gray-50 hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all placeholder:text-gray-400"
                />
                <button
                  type="submit"
                  className="absolute right-0 top-0 bottom-0 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-r-xl text-sm transition-colors flex items-center gap-1.5"
                >
                  <Search size={15} />
                  <span className="hidden lg:inline">Search</span>
                </button>
              </form>
            </div>

            {/* ── Region Switcher (beside search bar, desktop only) ── */}
            <div className="hidden md:flex items-center shrink-0">
              <RegionSwitcher />
            </div>

            {/* ── Ex VAT Toggle ── */}
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <button
                onClick={toggleExVat}
                role="switch"
                aria-checked={exVat}
                aria-label="Toggle Ex VAT pricing"
                className="relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                style={{ background: exVat ? "#2563eb" : "#d1d5db" }}
              >
                <span
                  className="inline-block h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform duration-200"
                  style={{ transform: exVat ? "translateX(18px)" : "translateX(2px)" }}
                />
              </button>
              <span className="text-[12px] font-semibold text-gray-600 whitespace-nowrap select-none">
                {exVat ? "Ex VAT" : "Inc VAT"}
              </span>
            </div>

            {/* ── Right icon cluster ── */}
            <div className="flex items-center gap-0.5 ml-auto lg:ml-0">

              {/* Mobile search toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="md:hidden p-2.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                aria-label="Search"
              >
                <Search size={20} />
              </button>

              {/* Wishlist — only for authenticated (non-guest) users */}
              {user && !user.isGuest && (
                <Link
                  to="/wishlist"
                  className="relative p-2.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all hidden sm:flex"
                  aria-label="Wishlist"
                >
                  <Heart size={20} />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] rounded-full bg-rose-500 text-white text-[10px] font-bold grid place-items-center px-0.5">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
              )}

              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-2.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                aria-label="Cart"
              >
                <ShoppingCart size={20} />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] rounded-full bg-blue-600 text-white text-[10px] font-bold grid place-items-center px-0.5">
                    {count}
                  </span>
                )}
              </Link>

              {/* ── User area ── */}
              <div className="relative hidden sm:block">
                {user ? (
                  <>
                    <button
                      onClick={() => setUserMenuOpen(!userMenuOpen)}
                      className="flex items-center gap-1.5 pl-2 pr-2.5 py-1.5 rounded-xl hover:bg-gray-50 transition-all"
                    >
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white text-[11px] font-bold shrink-0">
                        {user.initials}
                      </div>
                      <span className="text-sm font-medium text-gray-700 max-w-[72px] truncate hidden lg:block">
                        {user.name.split(" ")[0]}
                      </span>
                      <ChevronDown size={13} className="text-gray-400 hidden lg:block" />
                    </button>

                    <AnimatePresence>
                      {userMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.97 }}
                          transition={{ duration: 0.14 }}
                          className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-gray-100 p-2 z-50"
                          onMouseLeave={() => setUserMenuOpen(false)}
                        >
                          <div className="px-3 py-2 mb-1">
                            <div className="text-sm font-semibold text-gray-900">{user.name}</div>
                            <div className="text-xs text-gray-500 mt-0.5">{user.email || "Guest Account"}</div>
                            <span className="inline-block mt-1.5 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                              {user.tier}
                            </span>
                          </div>
                          <div className="h-px bg-gray-100 my-1" />
                          {!user.isGuest && (
                            <>
                              <UserMenuItem icon={User}     label="My Account" to="/account" />
                              <UserMenuItem icon={Package}  label="My Orders"  to="/orders" />
                              <UserMenuItem icon={Heart}    label="Wishlist"   to="/wishlist" />
                              <UserMenuItem icon={Settings} label="Settings"   to="/account" />
                              <div className="h-px bg-gray-100 my-1" />
                            </>
                          )}
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <LogOut size={15} />
                            {user.isGuest ? "Exit Guest Mode" : "Sign Out"}
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <Link
                      to="/login"
                      className="text-sm font-medium text-gray-700 hover:text-blue-600 px-3 py-2 rounded-xl hover:bg-blue-50 transition-all"
                    >
                      Sign in
                    </Link>
                    <Link
                      to="/register"
                      className="text-sm font-semibold bg-[#0A0F2C] text-white px-3.5 py-2 rounded-xl hover:bg-[#0A0F2C]/90 transition-all"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── Mobile search (expandable) ── */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="overflow-hidden border-t border-gray-100 md:hidden"
            >
              <div className="px-4 py-3">
                <form onSubmit={handleSearch} className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    autoFocus
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search 50,000+ products…"
                    className="w-full h-10 pl-10 pr-24 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 h-7 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors"
                  >
                    Search
                  </button>
                </form>
                <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs text-gray-400">Popular:</span>
                  {["iPhone 15 Screen", "Samsung S24 Battery", "Tool Kit", "USB-C Cable"].map((s) => (
                    <button
                      key={s}
                      onClick={() => { navigate(`/search?q=${encodeURIComponent(s)}`); setSearchOpen(false); setQ(""); }}
                      className="text-xs text-gray-600 hover:text-blue-600 px-2 py-1 rounded-full bg-gray-100 hover:bg-blue-50 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ═══════════════════════════════════════════════
            NAVIGATION BAR (desktop only)
        ═══════════════════════════════════════════════ */}
        <nav className="hidden lg:block border-t border-gray-100">
          <div className="max-w-[90rem] mx-auto px-4 lg:px-6">
            <div className="flex items-center">

              {/* All Categories button */}
              <Link
                to="/categories"
                className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-[13px] font-semibold transition-colors shrink-0"
              >
                <Grid3X3 size={15} />
                All Categories
              </Link>

              {/* Category dropdowns */}
              {navCategories.map((cat) => (
                <div
                  key={cat.label}
                  className="relative"
                  onMouseEnter={() => handleMenuEnter(cat.label)}
                  onMouseLeave={handleMenuLeave}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1 px-3.5 py-2.5 text-[13px] font-medium transition-all whitespace-nowrap",
                      activeMenu === cat.label
                        ? "text-blue-600 bg-blue-50"
                        : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                    )}
                  >
                    {cat.label}
                    <ChevronDown
                      size={13}
                      className={cn(
                        "transition-transform text-gray-400 shrink-0",
                        activeMenu === cat.label && "rotate-180 text-blue-500"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {activeMenu === cat.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.13 }}
                        className="absolute top-full left-0 mt-0 w-56 bg-white rounded-b-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-gray-100 border-t-0 p-2 z-50"
                        onMouseEnter={() => handleMenuEnter(cat.label)}
                        onMouseLeave={handleMenuLeave}
                      >
                        <Link
                          to={`/category/${cat.slug}`}
                          className="flex items-center justify-between px-3 py-2 mb-1 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors"
                        >
                          <span className="text-sm font-semibold text-blue-700">View All {cat.label}</span>
                          <ChevronRight size={13} className="text-blue-500 shrink-0" />
                        </Link>
                        {cat.sub.map((s) => (
                          <Link
                            key={s}
                            to={`/category/${cat.slug}`}
                            className="block px-3 py-2 text-[13px] text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-colors"
                          >
                            {s}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {/* All Parts link */}
              <Link
                to="/categories"
                className="px-3.5 py-2.5 text-[13px] font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all whitespace-nowrap"
              >
                All Parts
              </Link>

              {/* Spacer */}
              <div className="flex-1" />

              {/* Quick Order */}
              <Link
                to="/quick-order"
                className={cn(
                  "flex items-center gap-1.5 px-3.5 py-2.5 text-[13px] font-semibold transition-all whitespace-nowrap",
                  location.pathname === "/quick-order"
                    ? "text-blue-600 bg-blue-50"
                    : "text-blue-600 hover:bg-blue-50"
                )}
              >
                <Zap size={13} />
                Quick Order
              </Link>

              {/* LCD Buyback */}
              <Link
                to="/lcd-buyback"
                className="flex items-center gap-1.5 px-3.5 py-2.5 text-[13px] font-semibold text-emerald-600 hover:bg-emerald-50 transition-all whitespace-nowrap"
              >
                <Recycle size={13} />
                LCD Buyback
              </Link>
            </div>
          </div>
        </nav>
      </motion.div>

      {/* ═══════════════════════════════════════════════
          MOBILE DRAWER
      ═══════════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 w-[300px] bg-white z-50 lg:hidden flex flex-col shadow-2xl"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shrink-0">
                    <span className="text-white text-xs font-bold">MS</span>
                  </div>
                  <span className="font-black text-[#0A0F2C] text-[15px]">
                    Mobile<span className="text-blue-600">Sentrix</span>
                  </span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer body */}
              <div className="flex-1 overflow-y-auto p-3 space-y-0.5">

                {/* Auth block */}
                {user ? (
                  <div className="flex items-center gap-3 p-3 mb-2 rounded-xl bg-blue-50">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white text-sm font-bold shrink-0">
                      {user.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-gray-900 truncate">{user.name}</div>
                      <div className="text-xs text-gray-500">{user.tier}</div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2 pb-3 mb-1 border-b border-gray-100">
                    <Link
                      to="/login"
                      className="w-full h-9 flex items-center justify-center rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Sign in
                    </Link>
                    <Link
                      to="/register"
                      className="w-full h-9 flex items-center justify-center rounded-xl bg-[#0A0F2C] text-white text-sm font-semibold hover:bg-[#0A0F2C]/90 transition-colors"
                    >
                      Create account
                    </Link>
                  </div>
                )}

                <MobileNavItem to="/" label="Home" />
                <MobileNavItem to="/categories" label="All Categories" />
                {navCategories.map((c) => (
                  <MobileNavItem key={c.slug} to={`/category/${c.slug}`} label={c.label} />
                ))}

                <div className="h-px bg-gray-100 my-1.5" />

                {/* Featured actions */}
                <Link
                  to="/quick-order"
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-blue-50 text-blue-700 text-sm font-semibold hover:bg-blue-100 transition-colors"
                >
                  <span className="flex items-center gap-2"><Zap size={15} /> Quick Order</span>
                  <ChevronRight size={14} className="shrink-0" />
                </Link>
                <Link
                  to="/lcd-buyback"
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-emerald-50 text-emerald-700 text-sm font-semibold hover:bg-emerald-100 transition-colors"
                >
                  <span className="flex items-center gap-2"><Recycle size={15} /> LCD Buyback</span>
                  <ChevronRight size={14} className="shrink-0" />
                </Link>

                <div className="h-px bg-gray-100 my-1.5" />

                <MobileNavItem to="/cart" label={`Cart${count > 0 ? ` (${count})` : ""}`} />
                {user && !user.isGuest && (
                  <MobileNavItem to="/wishlist" label="Wishlist" />
                )}
                {user && !user.isGuest && (
                  <>
                    <MobileNavItem to="/account" label="My Account" />
                    <MobileNavItem to="/orders"  label="My Orders" />
                  </>
                )}

                <div className="h-px bg-gray-100 my-1.5" />

                <MobileNavItem to="/about"   label="About Us" />
                <MobileNavItem to="/contact" label="Contact" />
                <MobileNavItem to="/faq"     label="FAQ" />

                {user && (
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors mt-0.5"
                  >
                    <LogOut size={15} />
                    {user.isGuest ? "Exit Guest Mode" : "Sign Out"}
                  </button>
                )}

                {/* Region Switcher for mobile */}
                <div className="pt-2">
                  <RegionSwitcher mobile />
                </div>

                {/* Ex VAT toggle for mobile */}
                <div className="flex items-center justify-between px-3 py-2.5 rounded-xl border border-gray-100 mt-1">
                  <div>
                    <div className="text-sm font-semibold text-gray-800">VAT Pricing</div>
                    <div className="text-xs text-gray-400">{exVat ? "Showing prices excluding VAT" : "Showing prices including VAT"}</div>
                  </div>
                  <button
                    onClick={toggleExVat}
                    role="switch"
                    aria-checked={exVat}
                    aria-label="Toggle Ex VAT pricing"
                    className="relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus-visible:outline-none"
                    style={{ background: exVat ? "#2563eb" : "#d1d5db" }}
                  >
                    <span
                      className="inline-block h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform duration-200"
                      style={{ transform: exVat ? "translateX(18px)" : "translateX(2px)" }}
                    />
                  </button>
                </div>
              </div>

              {/* Trust strip at bottom */}
              <div className="px-4 py-3 border-t border-gray-100 grid grid-cols-2 gap-x-3 gap-y-2">
                <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
                  <Shield size={12} className="text-blue-500 shrink-0" />
                  12-Month Warranty
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
                  <Truck size={12} className="text-emerald-500 shrink-0" />
                  Free Next-Day
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
                  <Clock size={12} className="text-violet-500 shrink-0" />
                  Same-Day Dispatch
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
                  <Star size={12} className="text-amber-500 shrink-0" />
                  99.2% Satisfaction
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function UserMenuItem({
  icon: Icon,
  label,
  to,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: React.ComponentType<any>;
  label: string;
  to: string;
}) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2.5 px-3 py-2 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
    >
      <Icon size={15} />
      {label}
    </Link>
  );
}

function MobileNavItem({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="flex items-center justify-between px-3 py-2.5 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
    >
      {label}
      <ChevronRight size={13} className="text-gray-400 shrink-0" />
    </Link>
  );
}