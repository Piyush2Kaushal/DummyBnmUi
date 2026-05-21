import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "./data";

export type CartLine = { product: Product; qty: number };

type ShopState = {
  cart: CartLine[];
  wishlist: string[];
  addToCart: (p: Product, qty?: number) => void;
  removeFromCart: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleWish: (id: string) => void;
  isWished: (id: string) => boolean;
};

export const useShop = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      addToCart: (p, qty = 1) =>
        set((s) => {
          const existing = s.cart.find((l) => l.product.id === p.id);
          if (existing) {
            return { cart: s.cart.map((l) => (l.product.id === p.id ? { ...l, qty: l.qty + qty } : l)) };
          }
          return { cart: [...s.cart, { product: p, qty }] };
        }),
      removeFromCart: (id) => set((s) => ({ cart: s.cart.filter((l) => l.product.id !== id) })),
      setQty: (id, qty) =>
        set((s) => ({
          cart: s.cart
            .map((l) => (l.product.id === id ? { ...l, qty: Math.max(1, qty) } : l))
            .filter((l) => l.qty > 0),
        })),
      clearCart: () => set({ cart: [] }),
      toggleWish: (id) =>
        set((s) => ({
          wishlist: s.wishlist.includes(id) ? s.wishlist.filter((x) => x !== id) : [...s.wishlist, id],
        })),
      isWished: (id) => get().wishlist.includes(id),
    }),
    { name: "ms-shop-v2" }
  )
);

export const cartTotals = (lines: CartLine[]) => {
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const shipping = subtotal === 0 ? 0 : subtotal > 150 ? 0 : 6.95;
  const vat = subtotal * 0.2;
  const total = subtotal + shipping + vat;
  const count = lines.reduce((s, l) => s + l.qty, 0);
  return { subtotal, shipping, vat, total, count };
};

/** Static GBP formatter — used for server/cart totals that remain in GBP */
export const fmt = (n: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(n);

/**
 * Build a price formatter from a currency symbol + rate (from RegionContext).
 * Usage: const fmtPrice = useFmt(); then fmtPrice(product.price)
 */
export const makeFmt = (symbol: string, rate: number) =>
  (gbpPrice: number): string => {
    const converted = gbpPrice * rate;
    return `${symbol}${converted.toLocaleString("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };