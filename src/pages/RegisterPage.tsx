import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  Eye, EyeOff, ArrowRight, CheckCircle2, CheckCircle,
  Mail, Lock, User, Building2, Sparkles,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const perks = [
  "Trade pricing tiers — up to 30% off retail",
  "NET-30 invoicing for verified businesses",
  "Priority same-day dispatch",
  "Dedicated account manager",
  "Bulk order discounts",
  "Exclusive member deals & new arrivals",
];

export default function RegisterPage() {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "",
    password: "", businessName: "", agreed: false,
  });
  const [showPass, setShowPass]   = useState(false);
  const [loading, setLoading]     = useState(false);
  const [errors, setErrors]       = useState<Record<string, string>>({});
  const [touched, setTouched]     = useState<Record<string, boolean>>({});
  const { register } = useAuth();
  const navigate = useNavigate();

  const update = (field: string, value: string | boolean) =>
    setForm((f) => ({ ...f, [field]: value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = "First name is required";
    if (!form.lastName.trim())  e.lastName  = "Last name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 8) e.password = "Must be at least 8 characters";
    if (!form.agreed) e.agreed = "You must agree to continue";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleBlur = (field: string) => setTouched((t) => ({ ...t, [field]: true }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ firstName: true, lastName: true, email: true, password: true, agreed: true });
    if (!validate()) return;
    setLoading(true);
    try {
      await register({
        firstName: form.firstName, lastName: form.lastName,
        email: form.email, password: form.password,
        businessName: form.businessName,
      });
      toast.success("Account created!", { description: "Welcome to MobileSentrix." });
      navigate("/account");
    } catch {
      toast.error("Registration failed", { description: "Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const inputCls = (field: string) =>
    cn(
      "w-full h-12 pl-11 pr-4 rounded-xl border-2 bg-gray-50/80 text-[15px] text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400",
      touched[field] && errors[field]
        ? "border-red-400 bg-red-50/40 focus:border-red-400 focus:ring-4 focus:ring-red-100"
        : "border-gray-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100/70"
    );

  // Password strength
  const pwStrength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (p.length >= 12) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong", "Very strong"][pwStrength] ?? "";
  const strengthColor = ["", "bg-red-400", "bg-amber-400", "bg-yellow-400", "bg-emerald-400", "bg-emerald-500"][pwStrength] ?? "";
  const strengthText  = ["", "text-red-500", "text-amber-500", "text-yellow-600", "text-emerald-600", "text-emerald-600"][pwStrength] ?? "";

  return (
    <div className="min-h-[calc(100vh-130px)] grid lg:grid-cols-[1fr_560px] xl:grid-cols-[1fr_600px]">

      {/* ── Left: Perks panel ── */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50/40 px-12 xl:px-16 py-16 border-r border-gray-100 relative overflow-hidden">

        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-100/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="relative max-w-sm w-full">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-[12px] font-semibold mb-6">
            <Sparkles size={12} />
            Free to join — no credit card needed
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-3 leading-tight">
            Everything you get<br />as a member
          </h2>
          <p className="text-gray-500 text-[15px] leading-relaxed mb-8">
            Join thousands of repair professionals who trust MobileSentrix for quality parts and unbeatable pricing.
          </p>

          <div className="space-y-2.5">
            {perks.map((perk, i) => (
              <motion.div
                key={perk}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.3 }}
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-shadow"
              >
                <div className="w-7 h-7 rounded-lg bg-blue-600/10 flex items-center justify-center shrink-0">
                  <CheckCircle size={14} className="text-blue-600" />
                </div>
                <span className="text-[13px] font-medium text-gray-800">{perk}</span>
              </motion.div>
            ))}
          </div>

          {/* Trust badge */}
          <div className="mt-8 flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
              <CheckCircle2 size={20} className="text-emerald-600" />
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900">Verified UK Business</div>
              <div className="text-xs text-gray-500 mt-0.5">GDPR compliant · Secure payments · No spam</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right: Form ── */}
      <div className="flex justify-center px-6 py-10 lg:py-14 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-[500px]"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
              <span className="text-white text-xs font-extrabold">MS</span>
            </div>
            <span className="font-black text-[#0A0F2C] text-[17px]">
              Mobile<span className="text-blue-600">Sentrix</span>
            </span>
          </div>

          <div className="mb-7">
            <h1 className="text-2xl font-bold text-gray-900 mb-1.5">Create your account</h1>
            <p className="text-gray-500 text-[15px]">Faster checkout, order tracking, and trade pricing eligibility.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">

            {/* Name row */}
            <div className="grid grid-cols-2 gap-3">
              <InputField
                label="First name"
                error={touched.firstName ? errors.firstName : undefined}
              >
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    value={form.firstName}
                    onChange={(e) => { update("firstName", e.target.value); if (touched.firstName) validate(); }}
                    onBlur={() => handleBlur("firstName")}
                    placeholder="Jamie"
                    autoComplete="given-name"
                    className={inputCls("firstName")}
                  />
                </div>
              </InputField>
              <InputField
                label="Last name"
                error={touched.lastName ? errors.lastName : undefined}
              >
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    value={form.lastName}
                    onChange={(e) => { update("lastName", e.target.value); if (touched.lastName) validate(); }}
                    onBlur={() => handleBlur("lastName")}
                    placeholder="Davies"
                    autoComplete="family-name"
                    className={inputCls("lastName")}
                  />
                </div>
              </InputField>
            </div>

            {/* Email */}
            <InputField
              label="Email address"
              error={touched.email ? errors.email : undefined}
            >
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => { update("email", e.target.value); if (touched.email) validate(); }}
                  onBlur={() => handleBlur("email")}
                  placeholder="you@workshop.co.uk"
                  autoComplete="email"
                  className={inputCls("email")}
                />
              </div>
            </InputField>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-semibold text-gray-700 block">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input
                  type={showPass ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => { update("password", e.target.value); if (touched.password) validate(); }}
                  onBlur={() => handleBlur("password")}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  className={cn(inputCls("password"), "pr-11")}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors p-0.5"
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>

              {/* Strength bar */}
              {form.password.length > 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1.5">
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map((i) => (
                      <div
                        key={i}
                        className={cn(
                          "flex-1 h-1 rounded-full transition-all duration-300",
                          i <= pwStrength ? strengthColor : "bg-gray-200"
                        )}
                      />
                    ))}
                  </div>
                  <p className={cn("text-[11px] font-semibold", strengthText)}>{strengthLabel}</p>
                </motion.div>
              )}

              {touched.password && errors.password && (
                <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-500 flex items-center gap-1">
                  <span className="w-3.5 h-3.5 rounded-full bg-red-100 flex items-center justify-center shrink-0 text-[9px] font-bold">!</span>
                  {errors.password}
                </motion.p>
              )}
            </div>

            {/* Business name */}
            <InputField label="Business name" hint="Optional — for trade pricing eligibility">
              <div className="relative">
                <Building2 size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input
                  value={form.businessName}
                  onChange={(e) => update("businessName", e.target.value)}
                  placeholder="Your repair shop name"
                  autoComplete="organization"
                  className={cn(inputCls("businessName"), "border-dashed")}
                />
              </div>
            </InputField>

            {/* Terms */}
            <div className="space-y-1">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div
                  onClick={() => { update("agreed", !form.agreed); setTouched((t) => ({ ...t, agreed: true })); }}
                  className={cn(
                    "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all shrink-0 mt-0.5 cursor-pointer",
                    form.agreed ? "bg-blue-600 border-blue-600" : "border-gray-300 group-hover:border-gray-400"
                  )}
                >
                  {form.agreed && <CheckCircle2 size={12} className="text-white" />}
                </div>
                <span className="text-[13px] text-gray-600 leading-relaxed select-none">
                  I agree to the{" "}
                  <Link to="/terms" className="text-blue-600 hover:text-blue-700 font-medium" onClick={(e) => e.stopPropagation()}>
                    Terms of Service
                  </Link>
                  {" "}and{" "}
                  <Link to="/privacy" className="text-blue-600 hover:text-blue-700 font-medium" onClick={(e) => e.stopPropagation()}>
                    Privacy Policy
                  </Link>
                </span>
              </label>
              {touched.agreed && errors.agreed && (
                <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-500 ml-8 flex items-center gap-1">
                  <span className="w-3.5 h-3.5 rounded-full bg-red-100 flex items-center justify-center shrink-0 text-[9px] font-bold">!</span>
                  {errors.agreed}
                </motion.p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl bg-[#0A0F2C] hover:bg-[#131a3d] active:scale-[0.99] text-white font-semibold text-[15px] flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-60 shadow-lg shadow-[#0A0F2C]/20 mt-2"
            >
              {loading
                ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <><span>Create account</span><ArrowRight size={16} /></>
              }
            </button>

            <p className="text-center text-[13px] text-gray-500">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                Sign in
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

function InputField({
  label, error, hint, children,
}: {
  label: string; error?: string; hint?: string; children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="text-[13px] font-semibold text-gray-700">{label}</label>
        {hint && <span className="text-[11px] text-gray-400">{hint}</span>}
      </div>
      {children}
      {error && (
        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-500 flex items-center gap-1">
          <span className="w-3.5 h-3.5 rounded-full bg-red-100 flex items-center justify-center shrink-0 text-[9px] font-bold">!</span>
          {error}
        </motion.p>
      )}
    </div>
  );
}