/**
 * SupportWidget — Premium floating support widget for MobileSentrix
 *
 * To update contact info, change these three constants:
 *   WHATSAPP_NUMBER  — international format, no +, no spaces  e.g. "447911123456"
 *   PHONE_NUMBER     — displayed on Call button and used in tel: link
 *   SUPPORT_EMAIL    — opened via mailto: link
 */

const WHATSAPP_NUMBER = "447911123456"; // ← Change to your WhatsApp number
const PHONE_NUMBER = "+44 161 555 0188"; // ← Change to your phone number
const SUPPORT_EMAIL = "hello@mobilesentrix.co.uk"; // ← Change to your email

// ─── Pre-filled WhatsApp message ─────────────────────────────────────────────
const WA_MESSAGE = encodeURIComponent(
  "Hi MobileSentrix! I need help with an order / product enquiry."
);

// ─── Fake chat data ───────────────────────────────────────────────────────────
const BOT_WELCOME = "👋 Hi! Welcome to MobileSentrix support. How can we help you today?";

const QUICK_QUESTIONS = [
  "Track my order",
  "Return / warranty",
  "Check part compatibility",
  "Trade account",
  "Bulk pricing",
];

const BOT_REPLIES: Record<string, string> = {
  "Track my order":
    "📦 You can track your order under **My Orders** in your account. Orders dispatched before 3 pm ship same day via Royal Mail or DPD. Got an order number? Share it and we'll look it up.",
  "Return / warranty":
    "🔄 We offer a **12-month warranty** on all parts. Start a return from your Orders page or email returns@mobilesentrix.co.uk with your order number and fault description.",
  "Check part compatibility":
    "🔍 Use our part number search or filter by device model on the product page. Still unsure? Tell me the model and the fault and I'll point you in the right direction.",
  "Trade account":
    "🏪 Trade accounts get **10–25% off** retail price plus net-30 terms. Apply via the Trade Account page or email trade@mobilesentrix.co.uk — approval within 24 hours.",
  "Bulk pricing":
    "📊 We offer tiered pricing for orders of 10+ units. Email bulk@mobilesentrix.co.uk with the SKU and quantity and we'll send a personalised quote.",
};

const FALLBACK_REPLIES = [
  "Got it! Let me check that for you. 🔎 Our team will follow up within 2 hours during business hours (Mon–Fri 9am–6pm).",
  "Thanks for reaching out! A support agent will respond shortly. In the meantime, check our FAQ for instant answers.",
  "Noted! We'll get back to you within 2 hours. You can also reach us on WhatsApp for a faster response 😊",
];

// ─── Types ────────────────────────────────────────────────────────────────────
interface Message {
  id: number;
  from: "bot" | "user";
  text: string;
  time: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function nowTime() {
  return new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

let msgId = 0;
function mkMsg(from: "bot" | "user", text: string): Message {
  return { id: ++msgId, from, text, time: nowTime() };
}

// ─── Import ───────────────────────────────────────────────────────────────────
import { useState, useRef, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  MessageCircle,
  X,
  Send,
  Phone,
  Mail,
  MessageSquare,
  ChevronLeft,
  Wifi,
  Clock3,
} from "lucide-react";

// WhatsApp SVG icon (brand green)
function WaIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function SupportWidget() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"menu" | "chat">("menu");
  const [messages, setMessages] = useState<Message[]>([mkMsg("bot", BOT_WELCOME)]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [badgeSeen, setBadgeSeen] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll chat to bottom
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  // Focus input when chat opens
  useEffect(() => {
    if (view === "chat") setTimeout(() => inputRef.current?.focus(), 200);
  }, [view]);

  const handleOpen = () => {
    setOpen(true);
    setBadgeSeen(true);
  };

  const sendMessage = useCallback(
    (text: string) => {
      if (!text.trim()) return;
      setMessages((m) => [...m, mkMsg("user", text.trim())]);
      setInput("");
      setTyping(true);

      const delay = 900 + Math.random() * 600;
      setTimeout(() => {
        setTyping(false);
        const reply =
          BOT_REPLIES[text.trim()] ||
          FALLBACK_REPLIES[Math.floor(Math.random() * FALLBACK_REPLIES.length)];
        setMessages((m) => [...m, mkMsg("bot", reply)]);
      }, delay);
    },
    []
  );

  const handleSend = () => sendMessage(input);
  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Render bold markdown in bot messages (**text**)
  const renderText = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((p, i) =>
      p.startsWith("**") ? (
        <strong key={i} className="font-semibold">
          {p.slice(2, -2)}
        </strong>
      ) : (
        <span key={i}>{p}</span>
      )
    );
  };

  return (
    <>
      {/* ── Panel ──────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="widget-panel"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="fixed z-[9998] bottom-[84px] right-4 sm:right-6 w-[340px] max-w-[calc(100vw-32px)] rounded-2xl overflow-hidden shadow-[0_32px_80px_-12px_rgba(10,15,44,0.28)] border border-white/10"
            style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
          >
            {/* Header */}
            <div className="relative bg-gradient-to-br from-[#1a3fa6] via-[#2563EB] to-[#1e56d0] px-4 pt-4 pb-5">
              {/* subtle mesh */}
              <div className="absolute inset-0 opacity-20 pointer-events-none"
                style={{ backgroundImage: "radial-gradient(circle at 80% 20%, #60a5fa 0%, transparent 55%)" }} />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AnimatePresence mode="wait">
                    {view === "chat" ? (
                      <motion.button
                        key="back"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        onClick={() => setView("menu")}
                        className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                        aria-label="Back to menu"
                      >
                        <ChevronLeft size={16} className="text-white" />
                      </motion.button>
                    ) : (
                      <motion.div
                        key="avatar"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="relative w-9 h-9 rounded-full bg-white/20 flex items-center justify-center"
                      >
                        <MessageCircle size={18} className="text-white" />
                        <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#2563EB]" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div>
                    <p className="text-white font-bold text-sm leading-tight">
                      {view === "chat" ? "Live Chat" : "MobileSentrix Support"}
                    </p>
                    <p className="text-blue-200 text-xs flex items-center gap-1 mt-0.5">
                      {view === "chat" ? (
                        <><Wifi size={10} /> Online · Replies in ~2 min</>
                      ) : (
                        <><Clock3 size={10} /> Mon–Fri 9am–6pm GMT</>
                      )}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => { setOpen(false); setView("menu"); }}
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                  aria-label="Close support widget"
                >
                  <X size={15} className="text-white" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="bg-white">
              <AnimatePresence mode="wait">
                {view === "menu" ? (
                  /* ── Contact Menu ─────────────────────────── */
                  <motion.div
                    key="menu"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.18 }}
                    className="p-4 space-y-2.5"
                  >
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3 px-0.5">
                      Choose how to reach us
                    </p>

                    {/* Live Chat */}
                    <MenuButton
                      onClick={() => setView("chat")}
                      icon={<MessageSquare size={18} className="text-blue-600" />}
                      iconBg="bg-blue-50"
                      label="Live Chat"
                      sub="Chat with our team now"
                      badge="Online"
                      badgeColor="bg-emerald-500"
                    />

                    {/* WhatsApp */}
                    <MenuButton
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WA_MESSAGE}`}
                      icon={<span className="text-[#25D366]"><WaIcon size={18} /></span>}
                      iconBg="bg-green-50"
                      label="WhatsApp"
                      sub="Fastest response · usually <5 min"
                    />

                    {/* Call */}
                    <MenuButton
                      href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                      icon={<Phone size={18} className="text-violet-600" />}
                      iconBg="bg-violet-50"
                      label="Call Support"
                      sub={PHONE_NUMBER}
                    />

                    {/* Email */}
                    <MenuButton
                      href={`mailto:${SUPPORT_EMAIL}?subject=Support%20Enquiry`}
                      icon={<Mail size={18} className="text-amber-600" />}
                      iconBg="bg-amber-50"
                      label="Email Support"
                      sub={SUPPORT_EMAIL}
                    />

                    <p className="text-center text-[11px] text-gray-300 pt-1">
                      Average response under 2 hrs
                    </p>
                  </motion.div>
                ) : (
                  /* ── Chat Panel ───────────────────────────── */
                  <motion.div
                    key="chat"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-col"
                    style={{ height: "340px" }}
                  >
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-[#f8fafc]">
                      {messages.map((msg) => (
                        <motion.div
                          key={msg.id}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"} gap-2`}
                        >
                          {msg.from === "bot" && (
                            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                              <MessageCircle size={12} className="text-white" />
                            </div>
                          )}
                          <div className={`max-w-[78%] ${msg.from === "user" ? "" : ""}`}>
                            <div
                              className={`px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                                msg.from === "user"
                                  ? "bg-blue-600 text-white rounded-br-sm"
                                  : "bg-white text-gray-800 border border-gray-100 shadow-sm rounded-bl-sm"
                              }`}
                            >
                              {msg.from === "bot" ? renderText(msg.text) : msg.text}
                            </div>
                            <p className={`text-[10px] text-gray-400 mt-0.5 ${msg.from === "user" ? "text-right" : "text-left pl-1"}`}>
                              {msg.time}
                            </p>
                          </div>
                        </motion.div>
                      ))}

                      {/* Typing indicator */}
                      <AnimatePresence>
                        {typing && (
                          <motion.div
                            key="typing"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="flex gap-2 items-end"
                          >
                            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                              <MessageCircle size={12} className="text-white" />
                            </div>
                            <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-sm px-3.5 py-2.5 flex gap-1 items-center">
                              {[0, 1, 2].map((i) => (
                                <motion.span
                                  key={i}
                                  className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block"
                                  animate={{ y: [0, -4, 0] }}
                                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                                />
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div ref={endRef} />
                    </div>

                    {/* Quick questions */}
                    <div className="px-3 py-2 bg-white border-t border-gray-100 flex gap-1.5 overflow-x-auto scrollbar-hide">
                      {QUICK_QUESTIONS.map((q) => (
                        <button
                          key={q}
                          onClick={() => sendMessage(q)}
                          className="shrink-0 text-[11px] font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-full px-2.5 py-1 transition-colors whitespace-nowrap"
                        >
                          {q}
                        </button>
                      ))}
                    </div>

                    {/* Input */}
                    <div className="px-3 py-2.5 bg-white border-t border-gray-100 flex gap-2 items-center">
                      <input
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKey}
                        placeholder="Type a message…"
                        className="flex-1 text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all placeholder-gray-400"
                      />
                      <button
                        onClick={handleSend}
                        disabled={!input.trim()}
                        className="w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors shrink-0"
                        aria-label="Send message"
                      >
                        <Send size={15} className="text-white" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FAB (Floating Action Button) ───────────────────────────────────── */}
      <div className="fixed z-[9999] bottom-5 right-4 sm:right-6 flex flex-col items-end gap-2">
        {/* "Need help?" label — shown before first open */}
        <AnimatePresence>
          {!badgeSeen && !open && (
            <motion.div
              key="badge"
              initial={{ opacity: 0, x: 16, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 16, scale: 0.9 }}
              transition={{ delay: 2, type: "spring", stiffness: 300, damping: 24 }}
              className="bg-white border border-gray-100 shadow-[0_8px_32px_-8px_rgba(10,15,44,0.18)] rounded-2xl px-3.5 py-2 flex items-center gap-2 cursor-pointer select-none"
              onClick={handleOpen}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="text-sm font-semibold text-gray-800 whitespace-nowrap">Need help?</span>
              <X
                size={13}
                className="text-gray-400 hover:text-gray-600 ml-1"
                onClick={(e) => { e.stopPropagation(); setBadgeSeen(true); }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main FAB */}
        <motion.button
          onClick={() => (open ? setOpen(false) : handleOpen())}
          className="relative w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 shadow-[0_8px_32px_-8px_rgba(37,99,235,0.65)] hover:shadow-[0_12px_40px_-8px_rgba(37,99,235,0.75)] flex items-center justify-center transition-shadow"
          whileTap={{ scale: 0.93 }}
          whileHover={{ scale: 1.06 }}
          aria-label={open ? "Close support" : "Open support"}
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
                <X size={22} className="text-white" />
              </motion.div>
            ) : (
              <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}>
                <MessageCircle size={22} className="text-white" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Unread dot */}
          {!badgeSeen && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-white text-white text-[9px] font-bold flex items-center justify-center">
              1
            </span>
          )}
        </motion.button>
      </div>
    </>
  );
}

// ─── Menu button sub-component ────────────────────────────────────────────────
interface MenuButtonProps {
  onClick?: () => void;
  href?: string;
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  sub: string;
  badge?: string;
  badgeColor?: string;
}

function MenuButton({ onClick, href, icon, iconBg, label, sub, badge, badgeColor }: MenuButtonProps) {
  const inner = (
    <div className="flex items-center gap-3 w-full p-3 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/40 transition-all group cursor-pointer">
      <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center shrink-0`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0 text-left">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">{label}</span>
          {badge && (
            <span className={`text-[10px] font-bold text-white px-1.5 py-0.5 rounded-full ${badgeColor}`}>
              {badge}
            </span>
          )}
        </div>
        <p className="text-xs text-gray-500 truncate">{sub}</p>
      </div>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300 group-hover:text-blue-400 transition-colors shrink-0">
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </div>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return <button onClick={onClick} className="w-full">{inner}</button>;
}