import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Search, HelpCircle } from "lucide-react";
import { faqs } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);
  const [q, setQ] = useState("");

  const filtered = faqs.filter((f) => f.q.toLowerCase().includes(q.toLowerCase()) || f.a.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="container-page py-10 lg:py-16 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 flex items-center justify-center mb-5">
          <HelpCircle size={26} className="text-blue-600" />
        </div>
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">Frequently Asked Questions</h1>
        <p className="text-gray-500 mt-3">Answers to the questions our customers ask most.</p>
        <div className="relative max-w-md mx-auto mt-6">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            value={q}
            onChange={(e) => { setQ(e.target.value); setOpen(null); }}
            placeholder="Search FAQs…"
            className="w-full h-11 pl-10 pr-4 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-12">No FAQs match "{q}"</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((faq, i) => (
            <div key={i} className={cn("rounded-2xl border overflow-hidden transition-all", open === i ? "border-blue-200 bg-blue-50/30" : "border-gray-100 bg-white")}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
              >
                <span className={cn("text-sm font-semibold", open === i ? "text-blue-700" : "text-gray-900")}>{faq.q}</span>
                <ChevronDown size={16} className={cn("shrink-0 transition-transform text-gray-400", open === i && "rotate-180 text-blue-600")} />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      )}

      <div className="mt-12 rounded-2xl bg-[#0A0F2C] p-8 text-center">
        <h3 className="font-bold text-white text-lg mb-2">Still have a question?</h3>
        <p className="text-gray-400 text-sm mb-5">Our team responds within 2 business hours, Monday–Friday.</p>
        <a href="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition-colors">
          Contact support
        </a>
      </div>
    </div>
  );
}
