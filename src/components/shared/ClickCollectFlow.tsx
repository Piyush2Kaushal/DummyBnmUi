import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin, Clock, Phone, ChevronRight, ChevronDown, ChevronUp,
  CheckCircle, Store, Calendar, Info, Truck
} from "lucide-react";
import { PICKUP_STORES, getPickupSlots, type PickupStore, type PickupSlot } from "@/lib/pickupData";
import { cn } from "@/lib/utils";

interface ClickCollectFlowProps {
  /** Called when user completes selection */
  onConfirm: (selection: ClickCollectSelection) => void;
  /** Called when user wants to go back to delivery options */
  onBack: () => void;
}

export interface ClickCollectSelection {
  store: PickupStore;
  slot: PickupSlot;
  contactName: string;
  contactPhone: string;
}

type SubStep = "store" | "slot" | "contact" | "summary";

// ── Store Card ────────────────────────────────────────────────────────────────
function StoreCard({
  store,
  selected,
  onSelect,
}: {
  store: PickupStore;
  selected: boolean;
  onSelect: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={cn(
        "rounded-2xl border-2 transition-all overflow-hidden cursor-pointer",
        selected
          ? "border-blue-500 bg-blue-50/60 shadow-[0_0_0_4px_rgba(59,130,246,0.12)]"
          : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
      )}
      onClick={onSelect}
    >
      <div className="p-4 flex items-start gap-4">
        {/* Radio */}
        <div
          className={cn(
            "mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all",
            selected ? "border-blue-600 bg-blue-600" : "border-gray-300"
          )}
        >
          {selected && <div className="w-2 h-2 rounded-full bg-white" />}
        </div>

        {/* Icon */}
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors",
          selected ? "bg-blue-100" : "bg-gray-100"
        )}>
          <Store size={18} className={selected ? "text-blue-600" : "text-gray-500"} />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className={cn("font-semibold text-sm", selected ? "text-blue-900" : "text-gray-900")}>
              {store.name}
            </div>
            <span className={cn(
              "text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0",
              "bg-emerald-100 text-emerald-700"
            )}>
              FREE
            </span>
          </div>
          <div className="text-xs text-gray-500 mt-0.5">{store.address}, {store.city}, {store.postcode}</div>
          <div className="flex items-center gap-1 mt-1">
            <Clock size={11} className="text-gray-400" />
            <span className="text-[11px] text-gray-500">{store.hours}</span>
          </div>
        </div>
      </div>

      {/* Expandable Hours */}
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); setExpanded((x) => !x); }}
        className={cn(
          "w-full flex items-center justify-between px-4 py-2 text-xs font-semibold transition-colors border-t",
          selected ? "border-blue-100 text-blue-600 bg-blue-50/40 hover:bg-blue-100/50" : "border-gray-100 text-gray-500 hover:bg-gray-50"
        )}
      >
        <span className="flex items-center gap-1.5">
          <Phone size={10} /> {store.phone}
        </span>
        <span className="flex items-center gap-1">
          Opening hours {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </span>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className={cn("px-4 py-3 border-t grid gap-1", selected ? "border-blue-100 bg-blue-50/30" : "border-gray-100 bg-gray-50/50")}>
              {store.hoursDetails.map((h) => (
                <div key={h.day} className="flex justify-between text-xs">
                  <span className="text-gray-500">{h.day}</span>
                  <span className={cn("font-semibold", h.time === "Closed" ? "text-red-500" : "text-gray-800")}>{h.time}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Slot Card ─────────────────────────────────────────────────────────────────
function SlotCard({
  slot,
  selected,
  onSelect,
}: {
  slot: PickupSlot;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "w-full text-left rounded-xl border-2 p-3 transition-all flex items-center gap-3",
        selected
          ? "border-blue-500 bg-blue-50 shadow-[0_0_0_3px_rgba(59,130,246,0.1)]"
          : "border-gray-200 hover:border-gray-300 bg-white"
      )}
    >
      <div className={cn(
        "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all",
        selected ? "border-blue-600 bg-blue-600" : "border-gray-300"
      )}>
        {selected && <div className="w-2 h-2 rounded-full bg-white" />}
      </div>
      <Calendar size={15} className={selected ? "text-blue-600 shrink-0" : "text-gray-400 shrink-0"} />
      <div>
        <div className={cn("text-sm font-semibold", selected ? "text-blue-900" : "text-gray-800")}>{slot.label}</div>
        <div className="text-xs text-gray-500 mt-0.5">{slot.sublabel}</div>
      </div>
    </button>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export function ClickCollectFlow({ onConfirm, onBack }: ClickCollectFlowProps) {
  const [subStep, setSubStep] = useState<SubStep>("store");
  const [selectedStoreId, setSelectedStoreId] = useState<string>("");
  const [selectedSlotId, setSelectedSlotId] = useState<string>("");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedStore = PICKUP_STORES.find((s) => s.id === selectedStoreId);
  const slots = selectedStoreId ? getPickupSlots(selectedStoreId) : [];
  const selectedSlot = slots.find((s) => s.id === selectedSlotId);

  const stepOrder: SubStep[] = ["store", "slot", "contact", "summary"];
  const currentIdx = stepOrder.indexOf(subStep);

  const validateContact = () => {
    const e: Record<string, string> = {};
    if (!contactName.trim()) e.name = "Please enter your name";
    if (!contactPhone.trim()) e.phone = "Please enter your phone number";
    else if (!/^[\d\s\+\-\(\)]{7,}$/.test(contactPhone)) e.phone = "Enter a valid phone number";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleContinue = () => {
    if (subStep === "store") {
      if (!selectedStoreId) return;
      setSubStep("slot");
    } else if (subStep === "slot") {
      if (!selectedSlotId) return;
      setSubStep("contact");
    } else if (subStep === "contact") {
      if (!validateContact()) return;
      setSubStep("summary");
    } else if (subStep === "summary") {
      if (!selectedStore || !selectedSlot) return;
      onConfirm({ store: selectedStore, slot: selectedSlot, contactName, contactPhone });
    }
  };

  const subStepLabel: Record<SubStep, string> = {
    store: "1. Choose location",
    slot: "2. Pick up time",
    contact: "3. Your details",
    summary: "4. Confirm",
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-4 text-white flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
          <Store size={18} />
        </div>
        <div>
          <div className="font-bold text-sm">Click & Collect</div>
          <div className="text-xs text-blue-200 mt-0.5">Pick up from one of our 3 UK locations · Always free</div>
        </div>
        <div className="ml-auto text-right hidden sm:block">
          <div className="text-xs font-bold bg-white/20 border border-white/30 rounded-full px-3 py-1">FREE</div>
        </div>
      </div>

      {/* Mini stepper */}
      <div className="flex items-center gap-0 overflow-x-auto pb-1">
        {stepOrder.map((s, i) => (
          <div key={s} className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => {
                if (i < currentIdx) setSubStep(s);
              }}
              className={cn(
                "text-xs font-semibold px-3 py-1.5 rounded-full transition-all whitespace-nowrap",
                s === subStep
                  ? "bg-blue-600 text-white"
                  : i < currentIdx
                  ? "text-blue-600 bg-blue-50 hover:bg-blue-100 cursor-pointer"
                  : "text-gray-400 bg-gray-100 cursor-default"
              )}
            >
              {subStepLabel[s]}
            </button>
            {i < stepOrder.length - 1 && <ChevronRight size={12} className="mx-1 text-gray-300 shrink-0" />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* ── Step: Store ── */}
        {subStep === "store" && (
          <motion.div key="store" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
            <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
              <MapPin size={15} className="text-blue-600" /> Select pickup location
            </h3>
            <div className="space-y-3">
              {PICKUP_STORES.map((store) => (
                <StoreCard
                  key={store.id}
                  store={store}
                  selected={selectedStoreId === store.id}
                  onSelect={() => { setSelectedStoreId(store.id); setSelectedSlotId(""); }}
                />
              ))}
            </div>
            <div className="mt-1 flex items-start gap-1.5 text-xs text-gray-400 px-1">
              <Info size={11} className="shrink-0 mt-0.5" />
              Orders are held at pickup location for 5 working days before being returned.
            </div>
          </motion.div>
        )}

        {/* ── Step: Slot ── */}
        {subStep === "slot" && selectedStore && (
          <motion.div key="slot" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
            <div className="rounded-xl bg-gray-50 border border-gray-100 p-3 mb-4 flex items-center gap-3">
              <Store size={15} className="text-blue-600 shrink-0" />
              <div>
                <div className="text-xs font-bold text-gray-900">{selectedStore.name}</div>
                <div className="text-[11px] text-gray-500">{selectedStore.city} · {selectedStore.hours}</div>
              </div>
              <button type="button" onClick={() => setSubStep("store")} className="ml-auto text-xs text-blue-600 hover:underline font-semibold">Change</button>
            </div>

            <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Calendar size={15} className="text-blue-600" /> When do you want to pick up?
            </h3>

            {slots.length === 0 ? (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-700 flex items-center gap-2">
                <Clock size={15} />
                No same-day slots available. Orders placed now will be ready next working day.
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-2">
                {slots.map((slot) => (
                  <SlotCard
                    key={slot.id}
                    slot={slot}
                    selected={selectedSlotId === slot.id}
                    onSelect={() => setSelectedSlotId(slot.id)}
                  />
                ))}
              </div>
            )}

            {slots.length === 0 && (
              <div className="grid sm:grid-cols-2 gap-2 mt-3">
                {getPickupSlots("manchester-hq").map((slot) => (
                  <SlotCard
                    key={slot.id}
                    slot={{ ...slot, label: slot.label.replace("Today", "Tomorrow"), sublabel: slot.sublabel }}
                    selected={selectedSlotId === slot.id}
                    onSelect={() => setSelectedSlotId(slot.id)}
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* ── Step: Contact ── */}
        {subStep === "contact" && (
          <motion.div key="contact" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
            <div className="rounded-xl bg-gray-50 border border-gray-100 p-3 mb-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Store size={12} className="text-blue-600" />
                <span className="font-semibold">{selectedStore?.name}</span>
                <button type="button" onClick={() => setSubStep("store")} className="ml-auto text-xs text-blue-600 hover:underline">Change</button>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Calendar size={12} className="text-blue-600" />
                <span>{selectedSlot?.label} · {selectedSlot?.sublabel}</span>
                <button type="button" onClick={() => setSubStep("slot")} className="ml-auto text-xs text-blue-600 hover:underline">Change</button>
              </div>
            </div>

            <h3 className="text-sm font-bold text-gray-900 mb-3">Your collection details</h3>

            <div className="space-y-4">
              <label className="block">
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 block">Full name *</span>
                <input
                  value={contactName}
                  onChange={(e) => { setContactName(e.target.value); setErrors((x) => ({ ...x, name: "" })); }}
                  placeholder="Name of person collecting"
                  className={cn("ms-input w-full", errors.name && "border-red-400 focus:border-red-500")}
                />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 block">Phone number *</span>
                <input
                  value={contactPhone}
                  onChange={(e) => { setContactPhone(e.target.value); setErrors((x) => ({ ...x, phone: "" })); }}
                  placeholder="For collection notification"
                  type="tel"
                  className={cn("ms-input w-full", errors.phone && "border-red-400 focus:border-red-500")}
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
              </label>
            </div>

            <div className="mt-4 rounded-xl bg-blue-50 border border-blue-100 p-3 flex gap-2 text-xs text-blue-700">
              <Info size={12} className="shrink-0 mt-0.5" />
              <span>You'll receive a text/email confirmation with a collection reference when your order is ready. Bring a valid ID and your order confirmation.</span>
            </div>
          </motion.div>
        )}

        {/* ── Step: Summary ── */}
        {subStep === "summary" && selectedStore && selectedSlot && (
          <motion.div key="summary" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
            <div className="rounded-2xl border-2 border-blue-200 bg-blue-50/50 overflow-hidden">
              <div className="bg-blue-600 px-4 py-2.5 flex items-center gap-2">
                <CheckCircle size={15} className="text-white" />
                <span className="text-white text-sm font-bold">Click & Collect Summary</span>
              </div>

              <div className="p-4 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-blue-500 mb-1.5 flex items-center gap-1">
                      <Store size={10} /> Pickup Location
                    </div>
                    <div className="text-sm font-bold text-gray-900">{selectedStore.name}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{selectedStore.address}</div>
                    <div className="text-xs text-gray-500">{selectedStore.city}, {selectedStore.postcode}</div>
                    <div className="text-xs text-gray-400 mt-1">{selectedStore.phone}</div>
                  </div>

                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-blue-500 mb-1.5 flex items-center gap-1">
                      <Calendar size={10} /> Collection Time
                    </div>
                    <div className="text-sm font-bold text-gray-900">{selectedSlot.label}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{selectedSlot.sublabel}</div>
                  </div>
                </div>

                <div className="border-t border-blue-100 pt-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-blue-500 mb-1.5">Collecting Person</div>
                  <div className="text-sm font-semibold text-gray-900">{contactName}</div>
                  <div className="text-xs text-gray-500">{contactPhone}</div>
                </div>

                <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 flex gap-2 text-xs text-amber-700">
                  <Info size={12} className="shrink-0 mt-0.5" />
                  <div>
                    <strong>What to bring:</strong> Valid photo ID + your order confirmation number.
                    Orders held for 5 working days.
                  </div>
                </div>

                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex items-center gap-2 text-xs text-emerald-700">
                  <Truck size={13} />
                  <span><strong>Click & Collect is always free</strong> — no minimum order required.</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex gap-3 pt-1">
        <button
          type="button"
          onClick={subStep === "store" ? onBack : () => setSubStep(stepOrder[currentIdx - 1])}
          className="px-4 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600 text-sm font-semibold hover:border-gray-300 hover:bg-gray-50 transition-all"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={handleContinue}
          disabled={
            (subStep === "store" && !selectedStoreId) ||
            (subStep === "slot" && !selectedSlotId)
          }
          className="flex-1 h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed text-sm"
        >
          {subStep === "summary" ? (
            <><CheckCircle size={16} /> Confirm Click & Collect</>
          ) : (
            <>Continue <ChevronRight size={16} /></>
          )}
        </button>
      </div>
    </div>
  );
}
