import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Globe, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  useRegion,
  REGIONS, LANGUAGES, CURRENCIES,
  type RegionKey, type LanguageKey, type CurrencyKey,
} from "@/context/RegionContext";

// ─── Sub-panel tabs ───────────────────────────────────────────────────────────
type Tab = "region" | "language" | "currency";

interface RegionSwitcherProps {
  /** When true, renders a compact inline layout for the mobile drawer */
  mobile?: boolean;
}

export function RegionSwitcher({ mobile = false }: RegionSwitcherProps) {
  const [open, setOpen]   = useState(false);
  const [tab,  setTab]    = useState<Tab>("region");
  const ref = useRef<HTMLDivElement>(null);
  const { region, language, currency, setRegion, setLanguage, setCurrency } = useRegion();

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // ── Trigger label (desktop) — fixed for white navbar background ──────────
  const Trigger = () => (
    <button
      onClick={() => setOpen(v => !v)}
      aria-expanded={open}
      className={cn(
        "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-medium transition-all border",
        open
          ? "bg-blue-50 text-blue-600 border-blue-200"
          : "text-gray-600 border-gray-200 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300",
      )}
    >
      <span className="text-base leading-none">{region.flag}</span>
      <span className="hidden xl:inline text-xs font-semibold">{region.key}</span>
      <span className="text-gray-300 mx-0.5 hidden xl:inline">|</span>
      <span className="text-xs font-semibold">{currency.symbol}</span>
      <ChevronDown size={12} className={cn("transition-transform ml-0.5 text-gray-400", open && "rotate-180 text-blue-500")} />
    </button>
  );

  // ── Mobile trigger ───────────────────────────────────────────────────────
  if (mobile) {
    return (
      <MobileRegionPanel
        region={region} language={language} currency={currency}
        setRegion={setRegion} setLanguage={setLanguage} setCurrency={setCurrency}
      />
    );
  }

  return (
    <div ref={ref} className="relative">
      <Trigger />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-[0_16px_50px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden z-[60]"
          >
            {/* Header */}
            <div className="px-4 pt-4 pb-2 border-b border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <Globe size={15} className="text-blue-600" />
                <span className="text-sm font-semibold text-gray-800">Region & Language</span>
              </div>

              {/* Tab pills */}
              <div className="flex gap-1 p-1 bg-gray-100 rounded-xl">
                {(["region", "language", "currency"] as Tab[]).map(t => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={cn(
                      "flex-1 text-[11px] font-semibold py-1.5 rounded-lg capitalize transition-all",
                      tab === t
                        ? "bg-white text-blue-600 shadow-sm"
                        : "text-gray-500 hover:text-gray-700"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Panel content */}
            <div className="p-2 max-h-64 overflow-y-auto">
              <AnimatePresence mode="wait">
                {tab === "region" && (
                  <motion.div key="region" {...panelAnim}>
                    {REGIONS.map(r => (
                      <OptionRow
                        key={r.key}
                        flag={r.flag}
                        primary={r.label}
                        secondary={r.deliveryNote}
                        selected={r.key === region.key}
                        onClick={() => { setRegion(r.key as RegionKey); setOpen(false); }}
                      />
                    ))}
                  </motion.div>
                )}
                {tab === "language" && (
                  <motion.div key="language" {...panelAnim}>
                    {LANGUAGES.map(l => (
                      <OptionRow
                        key={l.key}
                        flag={l.flag}
                        primary={l.label}
                        secondary={l.nativeLabel}
                        selected={l.key === language.key}
                        onClick={() => { setLanguage(l.key as LanguageKey); setOpen(false); }}
                      />
                    ))}
                  </motion.div>
                )}
                {tab === "currency" && (
                  <motion.div key="currency" {...panelAnim}>
                    {CURRENCIES.map(c => (
                      <OptionRow
                        key={c.key}
                        flag={<span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">{c.symbol}</span>}
                        primary={c.key}
                        secondary={c.label.split(" – ")[1]}
                        selected={c.key === currency.key}
                        onClick={() => { setCurrency(c.key as CurrencyKey); setOpen(false); }}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Prices shown in <strong className="text-gray-600">{currency.key}</strong>. Rates are approximate. Final charge in GBP.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Reusable option row ───────────────────────────────────────────────────────
interface OptionRowProps {
  flag: string | React.ReactNode;
  primary: string;
  secondary?: string;
  selected: boolean;
  onClick: () => void;
}

function OptionRow({ flag, primary, secondary, selected, onClick }: OptionRowProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all",
        selected
          ? "bg-blue-50 text-blue-700"
          : "hover:bg-gray-50 text-gray-700"
      )}
    >
      <span className="text-xl leading-none shrink-0">
        {typeof flag === "string" ? flag : flag}
      </span>
      <div className="flex-1 min-w-0">
        <div className={cn("text-sm font-medium", selected ? "text-blue-700" : "text-gray-800")}>
          {primary}
        </div>
        {secondary && (
          <div className="text-[11px] text-gray-400 truncate mt-0.5">{secondary}</div>
        )}
      </div>
      {selected && <Check size={14} className="text-blue-600 shrink-0" />}
    </button>
  );
}

// ─── Panel animation ─────────────────────────────────────────────────────────
const panelAnim = {
  initial:    { opacity: 0, x: 6 },
  animate:    { opacity: 1, x: 0 },
  exit:       { opacity: 0, x: -6 },
  transition: { duration: 0.14 },
};

// ─── Mobile inline panel (for drawer) ────────────────────────────────────────
interface MobilePanelProps {
  region:      ReturnType<typeof useRegion>["region"];
  language:    ReturnType<typeof useRegion>["language"];
  currency:    ReturnType<typeof useRegion>["currency"];
  setRegion:   (k: RegionKey)   => void;
  setLanguage: (k: LanguageKey) => void;
  setCurrency: (k: CurrencyKey) => void;
}

function MobileRegionPanel({ region, language, currency, setRegion, setLanguage, setCurrency }: MobilePanelProps) {
  const [open, setOpen] = useState(false);
  const [tab,  setTab]  = useState<Tab>("region");

  return (
    <div className="border border-gray-100 rounded-2xl overflow-hidden">
      {/* Compact trigger row */}
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <Globe size={15} className="text-blue-600" />
          <div className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
            <span>{region.flag}</span>
            <span>{region.key}</span>
            <span className="text-gray-300">·</span>
            <span>{language.nativeLabel}</span>
            <span className="text-gray-300">·</span>
            <span>{currency.symbol} {currency.key}</span>
          </div>
        </div>
        <ChevronDown
          size={14}
          className={cn("text-gray-400 transition-transform", open && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {/* Tab strip */}
            <div className="flex gap-1 p-2 bg-white border-t border-gray-100">
              {(["region", "language", "currency"] as Tab[]).map(t => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={cn(
                    "flex-1 text-[11px] font-semibold py-1.5 rounded-lg capitalize transition-all",
                    tab === t
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-500 hover:text-gray-700"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Options */}
            <div className="p-2 bg-white border-t border-gray-100 space-y-0.5">
              {tab === "region" && REGIONS.map(r => (
                <OptionRow
                  key={r.key} flag={r.flag} primary={r.label} secondary={r.deliveryNote}
                  selected={r.key === region.key}
                  onClick={() => { setRegion(r.key as RegionKey); setOpen(false); }}
                />
              ))}
              {tab === "language" && LANGUAGES.map(l => (
                <OptionRow
                  key={l.key} flag={l.flag} primary={l.label} secondary={l.nativeLabel}
                  selected={l.key === language.key}
                  onClick={() => { setLanguage(l.key as LanguageKey); setOpen(false); }}
                />
              ))}
              {tab === "currency" && CURRENCIES.map(c => (
                <OptionRow
                  key={c.key}
                  flag={<span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">{c.symbol}</span>}
                  primary={c.key}
                  secondary={c.label.split(" – ")[1]}
                  selected={c.key === currency.key}
                  onClick={() => { setCurrency(c.key as CurrencyKey); setOpen(false); }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}