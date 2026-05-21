import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Truck, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

// ── Config ────────────────────────────────────────────────────────────────────
// Cut-off is 16:30 (4:30 PM) UK time, Mon–Fri
const CUTOFF_HOUR = 16;
const CUTOFF_MINUTE = 30;

// UK public holidays 2025-2026 (YYYY-MM-DD) — dummy list, extend as needed
const UK_BANK_HOLIDAYS = new Set([
  "2025-12-25", "2025-12-26",
  "2026-01-01", "2026-04-03", "2026-04-06",
  "2026-05-04", "2026-05-25", "2026-08-31",
  "2026-12-25", "2026-12-28",
]);

type Status = "same-day" | "next-day" | "weekend" | "holiday" | "loading";

interface CountdownState {
  status: Status;
  hours: number;
  minutes: number;
  seconds: number;
  nextDispatchLabel: string;
}

function getUKDate(): Date {
  // Use Intl to get current UK time regardless of user timezone
  const now = new Date();
  const ukStr = now.toLocaleString("en-GB", { timeZone: "Europe/London" });
  // Parse the UK-formatted string back to a Date with correct offset
  return new Date(now.toLocaleString("en-US", { timeZone: "Europe/London" }));
}

function isBankHoliday(d: Date): boolean {
  const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return UK_BANK_HOLIDAYS.has(key);
}

function getNextWorkingDayLabel(from: Date): string {
  const d = new Date(from);
  do {
    d.setDate(d.getDate() + 1);
  } while (d.getDay() === 0 || d.getDay() === 6 || isBankHoliday(d));
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" });
}

function computeCountdown(): CountdownState {
  const now = getUKDate();
  const dow = now.getDay(); // 0=Sun, 6=Sat
  const isWeekend = dow === 0 || dow === 6;
  const isHoliday = isBankHoliday(now);

  // Build today's cut-off time
  const cutoff = new Date(now);
  cutoff.setHours(CUTOFF_HOUR, CUTOFF_MINUTE, 0, 0);

  const secsLeft = Math.floor((cutoff.getTime() - now.getTime()) / 1000);

  if (isWeekend || isHoliday) {
    const label = getNextWorkingDayLabel(now);
    return { status: isHoliday ? "holiday" : "weekend", hours: 0, minutes: 0, seconds: 0, nextDispatchLabel: label };
  }

  if (secsLeft > 0) {
    const h = Math.floor(secsLeft / 3600);
    const m = Math.floor((secsLeft % 3600) / 60);
    const s = secsLeft % 60;
    return { status: "same-day", hours: h, minutes: m, seconds: s, nextDispatchLabel: "today" };
  }

  // Past cut-off — next working day
  const label = getNextWorkingDayLabel(now);
  return { status: "next-day", hours: 0, minutes: 0, seconds: 0, nextDispatchLabel: label };
}

// ── Sub-components ────────────────────────────────────────────────────────────

function TimeBlock({ value, label }: { value: number; label: string }) {
  const display = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={display}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute font-bold text-base sm:text-lg text-white tabular-nums"
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-green-200/80">{label}</span>
    </div>
  );
}

// ── Main Export ───────────────────────────────────────────────────────────────
interface ShippingCountdownProps {
  /** 'banner' = full-width strip (for page headers), 'inline' = compact card (for product pages / cart) */
  variant?: "banner" | "inline";
  className?: string;
}

export function ShippingCountdown({ variant = "banner", className }: ShippingCountdownProps) {
  const [state, setState] = useState<CountdownState>({ status: "loading", hours: 0, minutes: 0, seconds: 0, nextDispatchLabel: "" });

  useEffect(() => {
    setState(computeCountdown());
    const id = setInterval(() => setState(computeCountdown()), 1000);
    return () => clearInterval(id);
  }, []);

  if (state.status === "loading") return null;

  // ── Banner variant ──────────────────────────────────────────────────────────
  if (variant === "banner") {
    return (
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "w-full",
          state.status === "same-day"
            ? "bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600"
            : state.status === "next-day"
            ? "bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700"
            : "bg-gradient-to-r from-gray-600 via-gray-700 to-gray-800",
          className
        )}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-2.5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {state.status === "same-day" ? (
            <>
              <div className="flex items-center gap-2 text-white text-sm font-semibold">
                <Truck size={15} className="shrink-0" />
                <span>Order in</span>
              </div>
              <div className="flex items-center gap-1.5">
                <TimeBlock value={state.hours} label="hrs" />
                <span className="text-white font-bold text-lg pb-4">:</span>
                <TimeBlock value={state.minutes} label="min" />
                <span className="text-white font-bold text-lg pb-4">:</span>
                <TimeBlock value={state.seconds} label="sec" />
              </div>
              <div className="flex items-center gap-2 text-white text-sm font-semibold">
                <span>for</span>
                <span className="bg-white/20 border border-white/30 rounded-full px-3 py-0.5 text-xs font-bold text-white uppercase tracking-wide">
                  Same-Day Dispatch
                </span>
                <span className="hidden sm:inline text-green-200 text-xs">· Free on orders over £150</span>
              </div>
            </>
          ) : state.status === "next-day" ? (
            <div className="flex items-center gap-2 text-white text-sm font-semibold">
              <Clock size={15} />
              <span>Today's dispatch cut-off has passed.</span>
              <span className="text-blue-200">Order now for dispatch on</span>
              <strong className="text-white">{state.nextDispatchLabel}</strong>
            </div>
          ) : state.status === "weekend" ? (
            <div className="flex items-center gap-2 text-white text-sm font-semibold">
              <Clock size={15} />
              <span>Weekend — orders dispatched</span>
              <strong className="text-white">{state.nextDispatchLabel}</strong>
              <span className="text-gray-300 text-xs">(next working day)</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-white text-sm font-semibold">
              <Clock size={15} />
              <span>Bank holiday — orders dispatched</span>
              <strong className="text-white">{state.nextDispatchLabel}</strong>
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  // ── Inline / card variant ───────────────────────────────────────────────────
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "rounded-xl border px-4 py-3 flex items-center gap-3",
        state.status === "same-day"
          ? "bg-emerald-50 border-emerald-200"
          : state.status === "next-day"
          ? "bg-blue-50 border-blue-200"
          : "bg-gray-50 border-gray-200",
        className
      )}
    >
      {state.status === "same-day" ? (
        <>
          <div className="shrink-0 w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
            <Truck size={15} className="text-emerald-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-emerald-800 flex items-center gap-1.5 flex-wrap">
              <CheckCircle size={11} className="text-emerald-600" />
              Order in{" "}
              <span className="font-extrabold text-emerald-700">
                {state.hours > 0 && `${state.hours}h `}{state.minutes}m {state.seconds}s
              </span>{" "}
              for <span className="font-extrabold">same-day dispatch</span>
            </div>
            <div className="text-[11px] text-emerald-600 mt-0.5">Dispatched before 4:30 PM · Next-day delivery via DPD</div>
          </div>
        </>
      ) : state.status === "next-day" ? (
        <>
          <div className="shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
            <Truck size={15} className="text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-blue-800">Order now — dispatched <strong>{state.nextDispatchLabel}</strong></div>
            <div className="text-[11px] text-blue-500 mt-0.5">Today's cut-off has passed · Next available dispatch</div>
          </div>
        </>
      ) : (
        <>
          <div className="shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
            <AlertCircle size={15} className="text-gray-500" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-gray-700">
              {state.status === "holiday" ? "Bank holiday" : "Weekend"} — dispatched <strong>{state.nextDispatchLabel}</strong>
            </div>
            <div className="text-[11px] text-gray-500 mt-0.5">Next available working day dispatch</div>
          </div>
        </>
      )}
    </motion.div>
  );
}
