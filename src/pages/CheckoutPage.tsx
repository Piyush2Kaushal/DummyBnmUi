import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle, ChevronRight, ShieldCheck, Truck, ArrowLeft,
  CreditCard, Banknote, Smartphone, Store, MapPin,
} from "lucide-react";
import { useShop, cartTotals, fmt } from "@/lib/store";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ClickCollectFlow, type ClickCollectSelection } from "@/components/shared/ClickCollectFlow";
import { ShippingCountdown } from "@/components/shared/ShippingCountdown";

type Step = "shipping" | "payment" | "confirm";
type DeliveryMode = "home" | "collect";

export default function CheckoutPage() {
  const { cart, clearCart } = useShop();
  const { subtotal, shipping: baseShipping, vat, total: baseTotal } = cartTotals(cart);
  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState<Step>("shipping");
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>("home");
  const [collectSelection, setCollectSelection] = useState<ClickCollectSelection | null>(null);

  const [shipForm, setShipForm] = useState({
    firstName: user?.name.split(" ")[0] ?? "",
    lastName: user?.name.split(" ")[1] ?? "",
    company: "",
    line1: "",
    line2: "",
    city: "",
    postcode: "",
    phone: "",
    method: "dpd-next",
  });

  const [payForm, setPayForm] = useState({
    method: "card",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const updateShip = (k: string, v: string) => setShipForm((f) => ({ ...f, [k]: v }));
  const updatePay = (k: string, v: string) => setPayForm((f) => ({ ...f, [k]: v }));

  // Collect = always free shipping
  const effectiveShipping = deliveryMode === "collect" ? 0 : baseShipping;
  const effectiveTotal = subtotal + effectiveShipping + vat;

  const handlePlaceOrder = async () => {
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 1400));
    const id = `MS-${Math.floor(10000 + Math.random() * 90000)}`;
    setOrderId(id);
    clearCart();
    setStep("confirm");
    setPlacing(false);
  };

  // ── Order Confirmation ──────────────────────────────────────────────────────
  if (step === "confirm" && orderId) {
    return (
      <div className="container-page py-24 max-w-xl mx-auto text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 200 }}>
          <div className="w-20 h-20 mx-auto rounded-full bg-emerald-50 flex items-center justify-center mb-6">
            <CheckCircle size={40} className="text-emerald-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Order confirmed!</h1>
          <p className="text-gray-500 mt-2">
            Order <strong>{orderId}</strong>{" "}
            {deliveryMode === "collect"
              ? "is being prepared for collection."
              : "is being prepared for dispatch."}
          </p>

          <div className="mt-8 rounded-2xl bg-gray-50 border border-gray-100 p-5 text-left space-y-2 text-sm text-gray-600">
            <div className="flex justify-between"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{effectiveShipping === 0 ? "Free" : fmt(effectiveShipping)}</span></div>
            <div className="flex justify-between"><span>VAT</span><span>{fmt(vat)}</span></div>
            <div className="flex justify-between font-bold text-gray-900 text-base border-t border-gray-200 pt-2 mt-1">
              <span>Total paid</span><span>{fmt(effectiveTotal)}</span>
            </div>
          </div>

          {deliveryMode === "collect" && collectSelection ? (
            <div className="mt-6 bg-blue-50 border border-blue-100 rounded-2xl p-4 text-sm text-blue-700 text-left space-y-1">
              <div className="flex items-center gap-2 font-bold mb-2">
                <Store size={16} />
                Click & Collect Details
              </div>
              <div><span className="font-semibold">Location:</span> {collectSelection.store.name}</div>
              <div><span className="font-semibold">Address:</span> {collectSelection.store.address}, {collectSelection.store.city}</div>
              <div><span className="font-semibold">Ready:</span> {collectSelection.slot.label} — {collectSelection.slot.sublabel}</div>
              <div><span className="font-semibold">Collector:</span> {collectSelection.contactName} · {collectSelection.contactPhone}</div>
              <p className="text-xs text-blue-500 mt-2 pt-2 border-t border-blue-100">
                A collection reference will be sent to you. Bring valid ID + order confirmation.
              </p>
            </div>
          ) : (
            <div className="mt-6 bg-blue-50 border border-blue-100 rounded-2xl p-4 text-sm text-blue-700">
              <Truck size={16} className="inline-block mr-2" />
              Estimated delivery: <strong>tomorrow before 5pm</strong> via DPD.
            </div>
          )}

          <div className="mt-8 flex gap-3 justify-center">
            <Link to="/orders" className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-sm">Track order</Link>
            <Link to="/" className="px-5 py-2.5 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors text-sm">Continue shopping</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0 && !orderId) {
    return (
      <div className="container-page py-24 text-center">
        <p className="text-gray-500 mb-6">Your cart is empty.</p>
        <Link to="/categories" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
          Browse products
        </Link>
      </div>
    );
  }

  const steps: { key: Step; label: string }[] = [
    { key: "shipping", label: "Shipping" },
    { key: "payment", label: "Payment" },
    { key: "confirm", label: "Review" },
  ];

  const homeShippingMethods = [
    { id: "dpd-next", label: "DPD Next Day", desc: "Delivered by 5:30pm tomorrow", price: subtotal >= 150 ? 0 : 6.95, free: subtotal >= 150 },
    { id: "dpd-12pm", label: "DPD Next Day by 12PM", desc: "Guaranteed before noon tomorrow", price: 9.95, free: false },
    { id: "dpd-saturday", label: "DPD Saturday", desc: "Saturday delivery by 5:30pm", price: 12.95, free: false },
    { id: "rm-tracked", label: "Royal Mail Tracked 48", desc: "2–3 working days", price: 2.95, free: false },
  ];

  const selectedHomeMethod = homeShippingMethods.find((m) => m.id === shipForm.method);

  return (
    <div className="container-page py-10 lg:py-14">
      {/* Stepper */}
      <div className="flex items-center justify-center gap-3 mb-10">
        {steps.map((s, i) => (
          <div key={s.key} className="flex items-center gap-3">
            <div className={cn("flex items-center gap-2 text-sm font-semibold", step === s.key ? "text-blue-600" : "text-gray-400")}>
              <div className={cn("w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2",
                step === s.key ? "border-blue-600 bg-blue-600 text-white" :
                steps.findIndex(x => x.key === step) > i ? "border-emerald-500 bg-emerald-500 text-white" : "border-gray-300 text-gray-400"
              )}>
                {steps.findIndex(x => x.key === step) > i ? "✓" : i + 1}
              </div>
              <span className="hidden sm:block">{s.label}</span>
            </div>
            {i < steps.length - 1 && <div className="w-10 h-px bg-gray-200" />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8 lg:gap-12">
        {/* Main form area */}
        <div>
          <AnimatePresence mode="wait">

            {/* ── Step: Shipping ── */}
            {step === "shipping" && (
              <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Information</h2>

                {/* ── Delivery Mode Toggle ── */}
                <div className="grid grid-cols-2 gap-3 mb-7">
                  <button
                    type="button"
                    onClick={() => setDeliveryMode("home")}
                    className={cn(
                      "flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all font-semibold text-sm",
                      deliveryMode === "home"
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-gray-200 hover:border-gray-300 text-gray-600"
                    )}
                  >
                    <Truck size={20} className={deliveryMode === "home" ? "text-blue-600" : "text-gray-400"} />
                    Home Delivery
                    <span className={cn("text-[11px] font-normal", deliveryMode === "home" ? "text-blue-500" : "text-gray-400")}>
                      DPD / Royal Mail
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMode("collect")}
                    className={cn(
                      "flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all font-semibold text-sm relative",
                      deliveryMode === "collect"
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-gray-200 hover:border-gray-300 text-gray-600"
                    )}
                  >
                    <Store size={20} className={deliveryMode === "collect" ? "text-blue-600" : "text-gray-400"} />
                    Click & Collect
                    <span className={cn("text-[11px] font-normal", deliveryMode === "collect" ? "text-emerald-600 font-semibold" : "text-gray-400")}>
                      Always free · 3 locations
                    </span>
                    <span className="absolute top-2 right-2 text-[9px] font-bold bg-emerald-500 text-white rounded-full px-1.5 py-0.5">FREE</span>
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {/* ── Home Delivery Form ── */}
                  {deliveryMode === "home" && (
                    <motion.div key="home-form" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <Field label="First name"><input value={shipForm.firstName} onChange={(e) => updateShip("firstName", e.target.value)} className="ms-input" /></Field>
                          <Field label="Last name"><input value={shipForm.lastName} onChange={(e) => updateShip("lastName", e.target.value)} className="ms-input" /></Field>
                        </div>
                        <Field label="Company (optional)"><input value={shipForm.company} onChange={(e) => updateShip("company", e.target.value)} className="ms-input" /></Field>
                        <Field label="Address line 1"><input value={shipForm.line1} onChange={(e) => updateShip("line1", e.target.value)} className="ms-input" /></Field>
                        <Field label="Address line 2 (optional)"><input value={shipForm.line2} onChange={(e) => updateShip("line2", e.target.value)} className="ms-input" /></Field>
                        <div className="grid grid-cols-2 gap-3">
                          <Field label="City / Town"><input value={shipForm.city} onChange={(e) => updateShip("city", e.target.value)} className="ms-input" /></Field>
                          <Field label="Postcode"><input value={shipForm.postcode} onChange={(e) => updateShip("postcode", e.target.value)} className="ms-input uppercase" /></Field>
                        </div>
                        <Field label="Phone number"><input value={shipForm.phone} onChange={(e) => updateShip("phone", e.target.value)} className="ms-input" type="tel" /></Field>
                      </div>

                      <h3 className="font-semibold text-gray-900 mt-8 mb-4">Delivery method</h3>
                      <div className="space-y-3">
                        {homeShippingMethods.map((m) => (
                          <label key={m.id} className={cn(
                            "flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all",
                            shipForm.method === m.id ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                          )}>
                            <input type="radio" name="shippingMethod" value={m.id} checked={shipForm.method === m.id} onChange={() => updateShip("method", m.id)} className="accent-blue-600" />
                            <div className="flex-1">
                              <div className="font-semibold text-sm text-gray-900">{m.label}</div>
                              <div className="text-xs text-gray-500 mt-0.5">{m.desc}</div>
                            </div>
                            <div className="font-semibold text-sm">
                              {m.free ? <span className="text-emerald-600">Free</span> : fmt(m.price)}
                            </div>
                          </label>
                        ))}
                      </div>

                      {/* Shipping countdown inside home delivery */}
                      <ShippingCountdown variant="inline" className="mt-5" />

                      <button
                        onClick={() => setStep("payment")}
                        className="mt-6 w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 transition-colors"
                      >
                        Continue to payment <ChevronRight size={16} />
                      </button>
                    </motion.div>
                  )}

                  {/* ── Click & Collect Flow ── */}
                  {deliveryMode === "collect" && (
                    <motion.div key="collect-form" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                      <ClickCollectFlow
                        onConfirm={(sel) => {
                          setCollectSelection(sel);
                          toast.success("Pickup location confirmed!", {
                            description: `${sel.store.name} · ${sel.slot.label}`,
                          });
                          setStep("payment");
                        }}
                        onBack={() => setDeliveryMode("home")}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* ── Step: Payment ── */}
            {step === "payment" && (
              <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <button onClick={() => setStep("shipping")} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-6 transition-colors">
                  <ArrowLeft size={14} /> Back to shipping
                </button>
                <h2 className="text-xl font-bold text-gray-900 mb-6">Payment</h2>

                {/* Delivery summary pill */}
                <div className={cn(
                  "mb-5 rounded-xl p-3 flex items-center gap-3 border text-xs",
                  deliveryMode === "collect" ? "bg-blue-50 border-blue-100 text-blue-700" : "bg-emerald-50 border-emerald-100 text-emerald-700"
                )}>
                  {deliveryMode === "collect" ? <Store size={13} /> : <Truck size={13} />}
                  {deliveryMode === "collect" && collectSelection ? (
                    <span>
                      <strong>Click & Collect</strong> — {collectSelection.store.name} · {collectSelection.slot.label}
                      <button type="button" onClick={() => setStep("shipping")} className="ml-3 text-blue-500 hover:underline">Edit</button>
                    </span>
                  ) : (
                    <span>
                      <strong>{selectedHomeMethod?.label ?? "DPD Next Day"}</strong> — {selectedHomeMethod?.desc}
                      <button type="button" onClick={() => setStep("shipping")} className="ml-3 text-emerald-600 hover:underline">Edit</button>
                    </span>
                  )}
                </div>

                <div className="space-y-3 mb-6">
                  {[
                    { id: "card", Icon: CreditCard, label: "Credit or Debit Card" },
                    { id: "paypal", Icon: Banknote, label: "PayPal" },
                    { id: "apple", Icon: Smartphone, label: "Apple Pay / Google Pay" },
                  ].map(({ id, Icon, label }) => (
                    <label key={id} className={cn(
                      "flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all",
                      payForm.method === id ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                    )}>
                      <input type="radio" name="payMethod" value={id} checked={payForm.method === id} onChange={() => updatePay("method", id)} className="accent-blue-600" />
                      <Icon size={18} className="text-gray-500" />
                      <span className="font-semibold text-sm">{label}</span>
                    </label>
                  ))}
                </div>

                {payForm.method === "card" && (
                  <div className="space-y-4 p-5 rounded-2xl bg-gray-50 border border-gray-200">
                    <Field label="Card number">
                      <input value={payForm.cardNumber} onChange={(e) => updatePay("cardNumber", e.target.value)} placeholder="1234 5678 9012 3456" className="ms-input" maxLength={19} />
                    </Field>
                    <Field label="Cardholder name">
                      <input value={payForm.cardName} onChange={(e) => updatePay("cardName", e.target.value)} placeholder="As shown on card" className="ms-input" />
                    </Field>
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Expiry">
                        <input value={payForm.expiry} onChange={(e) => updatePay("expiry", e.target.value)} placeholder="MM / YY" className="ms-input" maxLength={7} />
                      </Field>
                      <Field label="CVV">
                        <input value={payForm.cvv} onChange={(e) => updatePay("cvv", e.target.value)} placeholder="•••" className="ms-input" maxLength={4} type="password" />
                      </Field>
                    </div>
                  </div>
                )}

                <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                  <ShieldCheck size={13} className="text-emerald-500" />
                  Payments are 256-bit SSL encrypted. We never store card details.
                </div>

                <button
                  onClick={() => setStep("confirm")}
                  className="mt-6 w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  Review order <ChevronRight size={16} />
                </button>
              </motion.div>
            )}

            {/* ── Step: Review ── */}
            {step === "confirm" && !orderId && (
              <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <button onClick={() => setStep("payment")} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-6 transition-colors">
                  <ArrowLeft size={14} /> Back to payment
                </button>
                <h2 className="text-xl font-bold text-gray-900 mb-6">Review & Place Order</h2>

                {/* Items */}
                <div className="rounded-2xl border border-gray-100 overflow-hidden mb-6">
                  {cart.map(({ product, qty }) => (
                    <div key={product.id} className="flex items-center gap-4 p-4 border-b border-gray-50 last:border-0">
                      <div className={cn("w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-gradient-to-br", product.gradient)}>
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900 line-clamp-1">{product.name}</div>
                        <div className="text-xs text-gray-500 mt-0.5">Qty: {qty}</div>
                      </div>
                      <div className="font-bold text-gray-900 text-sm">{fmt(product.price * qty)}</div>
                    </div>
                  ))}
                </div>

                {/* Delivery + Payment summary */}
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  {deliveryMode === "collect" && collectSelection ? (
                    <div className="rounded-xl bg-blue-50 border border-blue-100 p-4 text-sm">
                      <div className="font-semibold text-blue-900 mb-2 flex items-center gap-1.5">
                        <Store size={14} /> Click & Collect
                      </div>
                      <div className="text-gray-700 space-y-0.5 text-xs">
                        <div className="font-semibold">{collectSelection.store.name}</div>
                        <div>{collectSelection.store.address}</div>
                        <div>{collectSelection.store.city}, {collectSelection.store.postcode}</div>
                        <div className="mt-1 pt-1 border-t border-blue-100 text-blue-600 font-medium">
                          {collectSelection.slot.label} · {collectSelection.slot.sublabel}
                        </div>
                        <div className="text-gray-500">Collector: {collectSelection.contactName}</div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl bg-gray-50 border border-gray-100 p-4 text-sm">
                      <div className="font-semibold text-gray-900 mb-2 flex items-center gap-1.5">
                        <MapPin size={14} className="text-blue-600" /> Shipping to
                      </div>
                      <div className="text-gray-600 space-y-0.5">
                        <div>{shipForm.firstName} {shipForm.lastName}</div>
                        <div>{shipForm.line1}</div>
                        <div>{shipForm.city}, {shipForm.postcode}</div>
                        <div className="mt-1 pt-1 border-t border-gray-100 text-gray-500 text-xs">
                          {selectedHomeMethod?.label}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="rounded-xl bg-gray-50 border border-gray-100 p-4 text-sm">
                    <div className="font-semibold text-gray-900 mb-2">Payment</div>
                    <div className="text-gray-600">
                      {payForm.method === "card" ? `Card ending ${payForm.cardNumber.slice(-4) || "••••"}` :
                       payForm.method === "paypal" ? "PayPal" : "Apple Pay / Google Pay"}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={placing}
                  className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
                  style={{ height: "52px" }}
                >
                  {placing
                    ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    : <><CheckCircle size={18} /> Place Order · {fmt(effectiveTotal)}</>
                  }
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* ── Order Summary Sidebar ── */}
        <aside className="lg:sticky lg:top-28 self-start">
          <div className="rounded-2xl bg-white border border-gray-100 p-5 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4">Order summary</h3>
            <div className="space-y-2 text-sm mb-4 max-h-64 overflow-y-auto">
              {cart.map(({ product, qty }) => (
                <div key={product.id} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-gray-100">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-gray-700 truncate">{product.name}</div>
                    <div className="text-xs text-gray-400">×{qty}</div>
                  </div>
                  <span className="text-xs font-semibold text-gray-900 shrink-0">{fmt(product.price * qty)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
              <div className="flex justify-between text-gray-500">
                <span>Shipping</span>
                <span className={effectiveShipping === 0 ? "text-emerald-600 font-semibold" : ""}>
                  {effectiveShipping === 0 ? "Free" : fmt(effectiveShipping)}
                </span>
              </div>
              {deliveryMode === "collect" && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-600 bg-emerald-50 rounded-lg px-2 py-1.5">
                  <Store size={11} />
                  Click & Collect — always free
                </div>
              )}
              <div className="flex justify-between text-gray-500"><span>VAT (20%)</span><span>{fmt(vat)}</span></div>
              <div className="flex justify-between font-bold text-gray-900 text-base border-t border-gray-100 pt-2">
                <span>Total</span><span>{fmt(effectiveTotal)}</span>
              </div>
            </div>

            {/* Delivery mode mini summary */}
            {step !== "shipping" && (
              <div className={cn(
                "mt-4 rounded-xl p-3 flex items-center gap-2 text-xs border",
                deliveryMode === "collect" ? "bg-blue-50 border-blue-100 text-blue-700" : "bg-gray-50 border-gray-100 text-gray-600"
              )}>
                {deliveryMode === "collect" ? <Store size={12} /> : <Truck size={12} />}
                <span>
                  {deliveryMode === "collect" && collectSelection
                    ? `Collect: ${collectSelection.store.city}`
                    : selectedHomeMethod?.label ?? "Home delivery"}
                </span>
                <button
                  type="button"
                  onClick={() => setStep("shipping")}
                  className="ml-auto text-blue-500 hover:underline font-semibold"
                >
                  Change
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 block">{label}</span>
      {children}
    </label>
  );
}
