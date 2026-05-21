import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageSquare, Building } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "general", message: "", phone: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setSent(true);
    setLoading(false);
  };

  return (
    <div className="container-page py-10 lg:py-16">
      <div className="text-center mb-12">
        <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">Get in Touch</div>
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">Contact Us</h1>
        <p className="text-gray-500 mt-3 max-w-lg mx-auto">Our team of repair industry experts are here Monday–Friday, 9am–6pm. Average response time is under 2 hours.</p>
      </div>

      <div className="grid lg:grid-cols-[1fr_420px] gap-10">
        {/* Info */}
        <div>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              { Icon: Phone, label: "Phone", value: "+44 (0) 161 555 0188", sub: "Mon–Fri 9am–6pm" },
              { Icon: Mail, label: "Email", value: "hello@mobilesentrix.co.uk", sub: "Reply within 2 hrs" },
              { Icon: MapPin, label: "Address", value: "Unit 7, Trafford Park", sub: "Manchester, M17 1RB" },
              { Icon: Clock, label: "Hours", value: "Mon–Fri: 9am–6pm", sub: "Sat: 10am–2pm" },
            ].map(({ Icon, label, value, sub }) => (
              <div key={label} className="flex gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-blue-600" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">{label}</div>
                  <div className="text-sm font-semibold text-gray-900">{value}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#0A0F2C] p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
              <Building size={20} className="text-blue-400" />
              <h3 className="font-bold">Trade account enquiries</h3>
            </div>
            <p className="text-gray-300 text-sm mb-4 leading-relaxed">Interested in a trade account? Our wholesale team will get you set up with the right tier, credit terms, and dedicated support within 24 hours.</p>
            <div className="text-sm font-semibold text-blue-300">trade@mobilesentrix.co.uk</div>
          </div>
        </div>

        {/* Form */}
        <div>
          {sent ? (
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="h-full flex flex-col items-center justify-center text-center p-8 rounded-2xl border border-gray-100 bg-white"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-5">
                <CheckCircle size={32} className="text-emerald-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Message sent!</h3>
              <p className="text-gray-500 text-sm">We'll get back to you within 2 business hours.</p>
              <button onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "general", message: "", phone: "" }); }}
                className="mt-6 text-sm text-blue-600 hover:underline font-medium"
              >Send another message</button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-2xl border border-gray-100 bg-white shadow-sm p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare size={18} className="text-blue-600" />
                <h3 className="font-bold text-gray-900">Send a message</h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Full name">
                  <input value={form.name} onChange={(e) => update("name", e.target.value)} required className="ms-input" />
                </Field>
                <Field label="Email">
                  <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} required className="ms-input" />
                </Field>
              </div>
              <Field label="Phone (optional)">
                <input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="ms-input" />
              </Field>
              <Field label="Subject">
                <select value={form.subject} onChange={(e) => update("subject", e.target.value)} className="ms-input select-ms">
                  <option value="general">General enquiry</option>
                  <option value="trade">Trade account application</option>
                  <option value="order">Order / delivery issue</option>
                  <option value="returns">Returns & warranty</option>
                  <option value="technical">Technical support</option>
                  <option value="bulk">Bulk order pricing</option>
                </select>
              </Field>
              <Field label="Message">
                <textarea value={form.message} onChange={(e) => update("message", e.target.value)} required rows={4} className="ms-input" style={{ height: "auto" }} />
              </Field>
              <button type="submit" disabled={loading}
                className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
              >
                {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Send size={16} /> Send message</>}
              </button>
            </form>
          )}
        </div>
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
