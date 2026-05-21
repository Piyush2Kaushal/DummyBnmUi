import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

export type RegionKey = "UK" | "US" | "CA" | "EU";
export type LanguageKey = "en" | "de" | "fr" | "es";
export type CurrencyKey = "GBP" | "USD" | "CAD" | "EUR";

export interface Region {
  key: RegionKey;
  label: string;
  flag: string;         // emoji flag
  currency: CurrencyKey;
  language: LanguageKey;
  deliveryNote: string;
}

export interface Language {
  key: LanguageKey;
  label: string;
  nativeLabel: string;
  flag: string;
}

export interface Currency {
  key: CurrencyKey;
  symbol: string;
  label: string;
  /** Conversion rate relative to GBP (GBP = 1.00) */
  rate: number;
}

// ─── Static data (update rates / labels here anytime) ────────────────────────

export const REGIONS: Region[] = [
  { key: "UK", label: "United Kingdom", flag: "🇬🇧", currency: "GBP", language: "en", deliveryNote: "Free next-day on orders over £150" },
  { key: "US", label: "United States",  flag: "🇺🇸", currency: "USD", language: "en", deliveryNote: "Free shipping on orders over $200" },
  { key: "CA", label: "Canada",         flag: "🇨🇦", currency: "CAD", language: "en", deliveryNote: "Free shipping on orders over CA$250" },
  { key: "EU", label: "Europe",         flag: "🇪🇺", currency: "EUR", language: "de", deliveryNote: "Free delivery on orders over €175" },
];

export const LANGUAGES: Language[] = [
  { key: "en", label: "English",  nativeLabel: "English",  flag: "🇬🇧" },
  { key: "de", label: "German",   nativeLabel: "Deutsch",  flag: "🇩🇪" },
  { key: "fr", label: "French",   nativeLabel: "Français", flag: "🇫🇷" },
  { key: "es", label: "Spanish",  nativeLabel: "Español",  flag: "🇪🇸" },
];

export const CURRENCIES: Currency[] = [
  { key: "GBP", symbol: "£", label: "GBP – British Pound",   rate: 1.00 },
  { key: "USD", symbol: "$", label: "USD – US Dollar",        rate: 1.27 },
  { key: "CAD", symbol: "CA$", label: "CAD – Canadian Dollar", rate: 1.73 },
  { key: "EUR", symbol: "€", label: "EUR – Euro",             rate: 1.17 },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

const LS_KEY = "ms-region-v1";

interface Stored { region: RegionKey; language: LanguageKey; currency: CurrencyKey }

function loadStored(): Stored {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw) as Stored;
  } catch { /* ignore */ }
  return { region: "UK", language: "en", currency: "GBP" };
}

function saveStored(v: Stored) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(v)); } catch { /* ignore */ }
}

// ─── Context ─────────────────────────────────────────────────────────────────

interface RegionCtx {
  regionKey:   RegionKey;
  languageKey: LanguageKey;
  currencyKey: CurrencyKey;
  region:   Region;
  language: Language;
  currency: Currency;
  setRegion:   (k: RegionKey)   => void;
  setLanguage: (k: LanguageKey) => void;
  setCurrency: (k: CurrencyKey) => void;
  /** Format a GBP price into the selected currency */
  fmtPrice: (gbpPrice: number) => string;
  /** Whether prices are shown Ex VAT (without 20% VAT) */
  exVat: boolean;
  toggleExVat: () => void;
  /** Apply exVat preference to a price: removes VAT if exVat is true */
  applyVat: (gbpPrice: number) => number;
}

const Ctx = createContext<RegionCtx | null>(null);

export function RegionProvider({ children }: { children: ReactNode }) {
  const stored = loadStored();
  const [regionKey,   setRegionKey]   = useState<RegionKey>(stored.region);
  const [languageKey, setLanguageKey] = useState<LanguageKey>(stored.language);
  const [currencyKey, setCurrencyKey] = useState<CurrencyKey>(stored.currency);
  const [exVat, setExVat] = useState<boolean>(false);

  const region   = REGIONS.find(r => r.key === regionKey)!    ?? REGIONS[0];
  const language = LANGUAGES.find(l => l.key === languageKey)! ?? LANGUAGES[0];
  const currency = CURRENCIES.find(c => c.key === currencyKey)! ?? CURRENCIES[0];

  useEffect(() => {
    saveStored({ region: regionKey, language: languageKey, currency: currencyKey });
  }, [regionKey, languageKey, currencyKey]);

  const setRegion = (k: RegionKey) => {
    setRegionKey(k);
    const r = REGIONS.find(r => r.key === k)!;
    setCurrencyKey(r.currency);
    setLanguageKey(r.language);
  };

  const setLanguage = (k: LanguageKey) => setLanguageKey(k);

  const setCurrency = (k: CurrencyKey) => setCurrencyKey(k);

  const toggleExVat = () => setExVat(v => !v);

  // If exVat is true, divide by 1.2 to strip out 20% UK VAT from the display price
  const applyVat = (gbpPrice: number): number => exVat ? gbpPrice / 1.2 : gbpPrice;

  const fmtPrice = (gbpPrice: number): string => {
    const converted = applyVat(gbpPrice) * currency.rate;
    // Round to 2 decimals; use Intl for thousands separator
    return `${currency.symbol}${converted.toLocaleString("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <Ctx.Provider value={{ regionKey, languageKey, currencyKey, region, language, currency, setRegion, setLanguage, setCurrency, fmtPrice, exVat, toggleExVat, applyVat }}>
      {children}
    </Ctx.Provider>
  );
}

export function useRegion() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useRegion must be used inside <RegionProvider>");
  return ctx;
}