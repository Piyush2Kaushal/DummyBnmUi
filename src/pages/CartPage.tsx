import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag, ShieldCheck, Truck, Tag, X, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useShop, cartTotals, fmt } from "@/lib/store";
import { useRegion } from "@/context/RegionContext";
import { cn } from "@/lib/utils";
import { ShippingCountdown } from "@/components/shared/ShippingCountdown";
import { toast } from "sonner";

const PROMO_CODES: Record<string, { label: string; discount: (sub: number) => number }> = {
  "TRADE10": { label: "Trade 10% off", discount: (sub) => sub * 0.10 },
  "WELCOME5": { label: "Welcome £5 off", discount: () => 5 },
  "FREESHIP": { label: "Free shipping", discount: () => 0 }, // handled separately
};

export default function CartPage() {
  const { cart, setQty, removeFromCart, clearCart } = useShop();
  const { subtotal, shipping, vat, total, count } = cartTotals(cart);
  const { fmtPrice } = useRegion();
  const navigate = useNavigate();

  const [coupon, setCoupon] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [couponError, setCouponError] = useState("");

  const promoData = appliedCode ? PROMO_CODES[appliedCode] : null;
  const discount = promoData ? promoData.discount(subtotal) : 0;
  const freeShip = appliedCode === "FREESHIP";
  const effectiveShipping = freeShip ? 0 : shipping;
  const effectiveTotal = subtotal + effectiveShipping + vat - discount;

  const applyCode = () => {
    const code = coupon.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedCode(code);
      setCouponError("");
      setCoupon("");
      toast.success(`Promo code applied: ${PROMO_CODES[code].label}`);
    } else {
      setCouponError("Invalid or expired promo code.");
    }
  };

  const removeCode = () => {
    setAppliedCode(null);
    setCouponError("");
    toast("Promo code removed");
  };

  if (cart.length === 0) {
    return (
      <div className="container-page py-24 text-center">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-6">
            <ShoppingBag size={32} className="text-gray-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Your cart is empty</h1>
          <p className="text-gray-500 mt-2">Discover parts, tools, and accessories across our catalogue.</p>
          <Link to="/categories" className="mt-8 inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-[#0A0F2C] text-white font-semibold hover:bg-blue-700 transition-colors">
            Start shopping <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container-page py-10 lg:py-14">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Your cart</h1>
          <p className="text-gray-500 mt-1">{count} item{count !== 1 ? "s" : ""} ready to ship</p>
        </div>
        <button onClick={clearCart} className="text-sm text-gray-400 hover:text-red-500 transition-colors">Clear cart</button>
      </div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-8 lg:gap-12">
        {/* Items */}
        <div className="space-y-3">
          <AnimatePresence>
            {cart.map(({ product, qty }) => (
              <motion.div
                key={product.id} layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20, height: 0 }}
                className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm"
              >
                <Link to={`/product/${product.slug}`} className={cn("w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-gradient-to-br", product.gradient)}>
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${product.slug}`} className="font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 text-sm lg:text-base">
                    {product.name}
                  </Link>
                  <div className="text-xs text-gray-500 mt-0.5">{product.brand} · {product.specs[0]?.value}</div>
                  <div className="text-xs text-emerald-600 mt-1 font-medium">✓ In stock — ships today</div>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="inline-flex items-center border border-gray-200 rounded-xl overflow-hidden">
                      <button onClick={() => setQty(product.id, qty - 1)} className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600">
                        <Minus size={13} />
                      </button>
                      <div className="w-10 text-center text-sm font-bold text-gray-900">{qty}</div>
                      <button onClick={() => setQty(product.id, qty + 1)} className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600">
                        <Plus size={13} />
                      </button>
                    </div>
                    <button onClick={() => { removeFromCart(product.id); toast("Item removed from cart"); }}
                      className="text-gray-400 hover:text-red-500 transition-colors p-1">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-bold text-gray-900">{fmt(product.price * qty)}</div>
                  {product.compareAt && <div className="text-xs text-gray-400 line-through">{fmt(product.compareAt * qty)}</div>}
                  <div className="text-xs text-gray-400 mt-1">{fmt(product.price)} each</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <ShippingCountdown variant="inline" className="mt-2" />
        </div>

        {/* Order summary */}
        <aside className="lg:sticky lg:top-28 self-start">
          <div className="rounded-2xl bg-white border border-gray-100 p-5 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-5">Order summary</h3>

            {/* Promo code */}
            <div className="mb-5">
              {appliedCode ? (
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2.5">
                  <div className="flex items-center gap-2 text-emerald-700">
                    <CheckCircle2 size={14} />
                    <span className="text-sm font-semibold">{appliedCode}</span>
                    <span className="text-xs text-emerald-600">{promoData?.label}</span>
                  </div>
                  <button onClick={removeCode} className="text-emerald-600 hover:text-emerald-800">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div>
                  <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider block mb-1.5">
                    <Tag size={11} className="inline mr-1" /> Promo code
                  </label>
                  <div className="flex gap-2">
                    <input
                      value={coupon}
                      onChange={(e) => { setCoupon(e.target.value.toUpperCase()); setCouponError(""); }}
                      onKeyDown={(e) => e.key === "Enter" && applyCode()}
                      placeholder="e.g. TRADE10"
                      className="flex-1 h-10 px-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 font-mono"
                    />
                    <button onClick={applyCode} className="h-10 px-3 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-blue-700 transition-colors">
                      Apply
                    </button>
                  </div>
                  {couponError && <p className="text-xs text-red-500 mt-1">{couponError}</p>}
                  <p className="text-[11px] text-gray-400 mt-1">Try: TRADE10, WELCOME5, FREESHIP</p>
                </div>
              )}
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className={effectiveShipping === 0 ? "text-emerald-600 font-semibold" : ""}>
                  {effectiveShipping === 0 ? "Free" : fmt(effectiveShipping)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount ({appliedCode})</span>
                  <span>-{fmt(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600"><span>VAT (20%)</span><span>{fmt(vat)}</span></div>
              <div className="flex justify-between font-bold text-gray-900 text-base border-t border-gray-100 pt-3 mt-1">
                <span>Total</span><span>{fmt(Math.max(0, effectiveTotal))}</span>
              </div>
            </div>

            {subtotal < 150 && effectiveShipping > 0 && (
              <div className="mt-3 text-[11px] text-blue-600 bg-blue-50 rounded-lg px-3 py-2">
                <Truck size={11} className="inline mr-1" />
                Add {fmt(150 - subtotal)} more for free next-day delivery
              </div>
            )}

            <button onClick={() => navigate("/checkout")}
              className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 transition-colors mt-5">
              Proceed to checkout <ArrowRight size={16} />
            </button>

            <Link to="/categories" className="flex items-center justify-center gap-1.5 mt-3 text-sm text-gray-500 hover:text-blue-600 transition-colors">
              ← Continue shopping
            </Link>

            <div className="mt-5 grid grid-cols-2 gap-2">
              {[
                { Icon: ShieldCheck, text: "Secure checkout" },
                { Icon: Truck, text: "Free on £150+" },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-[11px] text-gray-500">
                  <Icon size={12} className="text-blue-500 shrink-0" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
