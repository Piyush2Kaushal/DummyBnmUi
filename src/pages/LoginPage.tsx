import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";
import {
  Eye, EyeOff, ArrowRight, Shield, Truck, Tag, Users,
  Mail, Lock, CheckCircle2, Zap, Star,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [errors, setErrors]     = useState<Record<string, string>>({});
  const [touched, setTouched]   = useState<Record<string, boolean>>({});

  const { login, loginAsGuest } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const from      = (location.state as { from?: string })?.from ?? "/account";

  const validate = () => {
    const e: Record<string, string> = {};
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleBlur = (field: string) => setTouched((t) => ({ ...t, [field]: true }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!validate()) return;
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Welcome back!", { description: "You're now signed in." });
      navigate(from, { replace: true });
    } catch {
      toast.error("Sign in failed", { description: "Please check your credentials." });
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = () => {
    loginAsGuest();
    toast.success("Browsing as guest", { description: "Sign in anytime for full access." });
    navigate("/");
  };

  const inputCls = (field: string) =>
    cn(
      "w-full h-12 pl-11 pr-4 rounded-xl border-2 bg-gray-50/80 text-[15px] text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400",
      touched[field] && errors[field]
        ? "border-red-400 bg-red-50/40 focus:border-red-400 focus:ring-4 focus:ring-red-100"
        : "border-gray-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100/70"
    );

  return (
    <div className="min-h-[calc(100vh-130px)] grid lg:grid-cols-[1fr_560px] xl:grid-cols-[1fr_600px]">

      {/* ── Left: Benefits panel ── */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-gradient-to-br from-[#060B1F] via-[#0A1640] to-[#071130] px-12 xl:px-16 py-16 relative overflow-hidden">

        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.04]"
            style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "48px 48px" }}
          />
        </div>

        <div className="relative max-w-sm w-full">
          {/* Logo mark */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <span className="text-white text-sm font-extrabold tracking-tight">MS</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-black text-[18px] tracking-tight">
                Mobile<span className="text-blue-400">Sentrix</span>
              </span>
              <span className="text-gray-500 text-[10px] font-medium tracking-widest uppercase mt-0.5">UK's #1 Parts Supplier</span>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white mb-3 leading-tight">
            Join 10,000+<br />repair professionals
          </h2>
          <p className="text-gray-400 text-[15px] leading-relaxed mb-10">
            Access trade pricing, manage orders, track deliveries — all from one dashboard.
          </p>

          <div className="space-y-3">
            {[
              { Icon: Tag,    text: "Trade pricing tiers — up to 30% off retail",  color: "text-blue-400",    bg: "bg-blue-500/15" },
              { Icon: Truck,  text: "NET-30 invoicing for verified businesses",      color: "text-emerald-400", bg: "bg-emerald-500/15" },
              { Icon: Shield, text: "12-month warranty on every part",               color: "text-violet-400",  bg: "bg-violet-500/15" },
              { Icon: Users,  text: "Dedicated account manager for trade accounts",  color: "text-amber-400",   bg: "bg-amber-500/15" },
            ].map(({ Icon, text, color, bg }) => (
              <div key={text} className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.07] backdrop-blur-sm">
                <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0", bg)}>
                  <Icon size={15} className={color} />
                </div>
                <span className="text-sm text-gray-300 leading-snug">{text}</span>
              </div>
            ))}
          </div>

          {/* Social proof */}
          <div className="mt-10 flex items-center gap-3 p-4 rounded-xl bg-white/[0.04] border border-white/[0.07]">
            <div className="flex -space-x-2">
              {["JD", "KM", "TP", "AL"].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 border-2 border-[#0A1640] flex items-center justify-center text-[10px] font-bold text-white shrink-0">{i}</div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 mb-0.5">
                {[1,2,3,4,5].map(i => <Star key={i} size={11} className="fill-amber-400 text-amber-400" />)}
              </div>
              <div className="text-xs text-gray-400">Trusted by repair shops nationwide</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right: Form ── */}
      <div className="flex  justify-center px-6 py-12 lg:py-16 bg-white lg:border-l lg:border-gray-100">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-[460px]"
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

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-1.5">Welcome back</h1>
            <p className="text-gray-500 text-[15px]">Sign in to your MobileSentrix account</p>
          </div>

         

          <form onSubmit={handleSubmit} noValidate className="space-y-4">

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-semibold text-gray-700 block">Email address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (touched.email) validate(); }}
                  onBlur={() => handleBlur("email")}
                  placeholder="you@workshop.co.uk"
                  autoComplete="email"
                  className={inputCls("email")}
                />
              </div>
              {touched.email && errors.email && (
                <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-500 flex items-center gap-1">
                  <span className="w-3.5 h-3.5 rounded-full bg-red-100 flex items-center justify-center shrink-0 text-[9px] font-bold">!</span>
                  {errors.email}
                </motion.p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[13px] font-semibold text-gray-700">Password</label>
                <a href="#" className="text-[12px] text-blue-600 hover:text-blue-700 font-medium transition-colors">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); if (touched.password) validate(); }}
                  onBlur={() => handleBlur("password")}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className={cn(inputCls("password"), "pr-11")}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors p-0.5"
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {touched.password && errors.password && (
                <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-500 flex items-center gap-1">
                  <span className="w-3.5 h-3.5 rounded-full bg-red-100 flex items-center justify-center shrink-0 text-[9px] font-bold">!</span>
                  {errors.password}
                </motion.p>
              )}
            </div>

            {/* Remember me */}
            <label className="flex items-center gap-2.5 cursor-pointer group">
              <div
                onClick={() => setRemember(!remember)}
                className={cn(
                  "w-4.5 h-4.5 rounded-md border-2 flex items-center justify-center transition-all shrink-0 cursor-pointer",
                  remember ? "bg-blue-600 border-blue-600" : "border-gray-300 group-hover:border-gray-400"
                )}
              >
                {remember && <CheckCircle2 size={11} className="text-white" />}
              </div>
              <span className="text-[13px] text-gray-600 select-none">Keep me signed in</span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl bg-[#0A0F2C] hover:bg-[#131a3d] active:scale-[0.99] text-white font-semibold text-[15px] flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-60 shadow-lg shadow-[#0A0F2C]/20 mt-2"
            >
              {loading
                ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <><span>Sign in</span><ArrowRight size={16} /></>
              }
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-400 font-medium">or</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Social buttons */}
            <div className="grid grid-cols-2 gap-3">
              <SocialBtn label="Google" icon={
                <svg viewBox="0 0 24 24" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              } />
              <SocialBtn label="Apple" icon={
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-gray-800" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
              } />
            </div>

            {/* Guest */}
            <button
              type="button"
              onClick={handleGuest}
              className="w-full h-11 rounded-xl border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-600 font-medium text-[14px] transition-all duration-200"
            >
              Continue as guest
            </button>

            <p className="text-center text-[13px] text-gray-500">
              New to MobileSentrix?{" "}
              <Link to="/register" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                Create a free account
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

function SocialBtn({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <button
      type="button"
      className="h-11 rounded-xl border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 font-medium text-[13px] transition-all duration-200 flex items-center justify-center gap-2.5"
    >
      {icon}
      {label}
    </button>
  );
}