import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { User, Package, Heart, MapPin, CreditCard, LogOut, ShoppingBag, Settings, ChevronRight, TrendingUp, Bell, Shield, Edit2, Save, X } from "lucide-react";
import { useShop, fmt, cartTotals } from "@/lib/store";
import { useAuth } from "@/context/AuthContext";
import { dummyOrders } from "@/lib/data";
import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const savedAddresses = [
  { id: 1, label: "Workshop (Default)", name: "Jamie Davies", line1: "Unit 4, Regent Industrial Estate", city: "Manchester", postcode: "M16 9AB", phone: "07700 900 123", default: true },
  { id: 2, label: "Home", name: "Jamie Davies", line1: "42 Elm Street", city: "Salford", postcode: "M5 4PU", phone: "07700 900 123", default: false },
];

export default function AccountPage() {
  const { user, isAuthenticated, logout } = useAuth();
  const cart = useShop((s) => s.cart);
  const wishlist = useShop((s) => s.wishlist);
  const { count, total } = cartTotals(cart);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"dashboard" | "addresses" | "settings">("dashboard");
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: user?.name ?? "", email: user?.email ?? "", phone: "07700 900 123" });

  useEffect(() => {
    if (!user) navigate("/login", { state: { from: "/account" } });
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => { logout(); navigate("/"); };

  const handleSaveProfile = () => {
    setEditingProfile(false);
    toast.success("Profile updated");
  };

  const recentOrders = dummyOrders.slice(0, 3);

  const navItems = [
    { key: "dashboard", Icon: User, label: "Dashboard" },
    { key: "addresses", Icon: MapPin, label: "Addresses" },
    { key: "settings", Icon: Settings, label: "Settings" },
  ] as const;

  return (
    <div className="container-page py-10 lg:py-14">
      <div className="grid lg:grid-cols-[280px_1fr] gap-10">
        {/* Sidebar */}
        <aside>
          <div className="rounded-2xl bg-white border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-bold text-lg shrink-0">
                {user.initials}
              </div>
              <div>
                <div className="font-semibold text-gray-900">{user.name}</div>
                <div className="text-xs text-gray-500">{user.email}</div>
              </div>
            </div>
            <div className="mt-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-blue-50 text-blue-700">
                {user.tier}
              </span>
              {user.isGuest && (
                <div className="mt-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  You're browsing as a guest.{" "}
                  <Link to="/register" className="font-semibold hover:underline">Create an account</Link>{" "}
                  to save your cart and access orders.
                </div>
              )}
            </div>
          </div>

          <nav className="mt-3 rounded-2xl bg-white border border-gray-100 overflow-hidden shadow-sm">
            {navItems.map(({ key, Icon, label }) => (
              <button key={key} onClick={() => setActiveTab(key)}
                className={cn("w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium transition-colors",
                  activeTab === key ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-50")}>
                <Icon size={16} />
                {label}
                <ChevronRight size={14} className="ml-auto opacity-40" />
              </button>
            ))}
            <Link to="/orders" className="flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors border-t border-gray-50">
              <Package size={16} />
              My Orders
              <ChevronRight size={14} className="ml-auto opacity-40" />
            </Link>
            <Link to="/wishlist" className="flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors border-t border-gray-50">
              <ShoppingBag size={16} />
              Wishlist
              <ChevronRight size={14} className="ml-auto opacity-40" />
            </Link>
            <button onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors border-t border-gray-100">
              <LogOut size={16} />
              Sign out
            </button>
          </nav>
        </aside>

        {/* Main content */}
        <main>
          {activeTab === "dashboard" && (
            <div>
              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { label: "Orders", value: dummyOrders.length, Icon: Package, color: "text-blue-600 bg-blue-50" },
                  { label: "Wishlist", value: wishlist.length, Icon: Heart, color: "text-rose-600 bg-rose-50" },
                  { label: "Cart items", value: count, Icon: ShoppingBag, color: "text-emerald-600 bg-emerald-50" },
                  { label: "Total spent", value: fmt(dummyOrders.reduce((s, o) => s + o.total, 0)), Icon: TrendingUp, color: "text-violet-600 bg-violet-50" },
                ].map(({ label, value, Icon, color }) => (
                  <div key={label} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                    <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center mb-3", color)}>
                      <Icon size={16} />
                    </div>
                    <div className="text-xl font-bold text-gray-900">{value}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{label}</div>
                  </div>
                ))}
              </div>

              {/* Profile card */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm mb-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-bold text-gray-900">Profile information</h2>
                  {!editingProfile ? (
                    <button onClick={() => setEditingProfile(true)} className="flex items-center gap-1.5 text-xs text-blue-600 font-semibold hover:text-blue-700">
                      <Edit2 size={12} /> Edit
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={handleSaveProfile} className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold hover:text-emerald-700">
                        <Save size={12} /> Save
                      </button>
                      <button onClick={() => setEditingProfile(false)} className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold hover:text-gray-700">
                        <X size={12} /> Cancel
                      </button>
                    </div>
                  )}
                </div>
                {editingProfile ? (
                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider block mb-1.5">Full name</span>
                        <input value={profileForm.name} onChange={(e) => setProfileForm((f) => ({ ...f, name: e.target.value }))} className="ms-input" />
                      </label>
                      <label className="block">
                        <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider block mb-1.5">Phone</span>
                        <input value={profileForm.phone} onChange={(e) => setProfileForm((f) => ({ ...f, phone: e.target.value }))} className="ms-input" />
                      </label>
                    </div>
                    <label className="block">
                      <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider block mb-1.5">Email</span>
                      <input value={profileForm.email} onChange={(e) => setProfileForm((f) => ({ ...f, email: e.target.value }))} type="email" className="ms-input" />
                    </label>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    {[
                      { label: "Name", value: user.name },
                      { label: "Email", value: user.email || "—" },
                      { label: "Phone", value: "07700 900 123" },
                      { label: "Account tier", value: user.tier },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{label}</div>
                        <div className="text-gray-900 font-medium">{value}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Recent orders */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-bold text-gray-900">Recent Orders</h2>
                  <Link to="/orders" className="text-xs text-blue-600 font-semibold hover:text-blue-700">View all</Link>
                </div>
                <div className="space-y-3">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
                          <Package size={14} className="text-blue-600" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{order.id}</div>
                          <div className="text-xs text-gray-500">{order.date} · {order.items} item{order.items !== 1 ? "s" : ""}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-gray-900">{fmt(order.total)}</div>
                        <span className={cn("text-[10px] font-bold uppercase px-2 py-0.5 rounded-full",
                          order.status === "Delivered" ? "bg-emerald-100 text-emerald-700" :
                          order.status === "Shipped" ? "bg-blue-100 text-blue-700" :
                          order.status === "Refunded" ? "bg-gray-100 text-gray-600" : "bg-amber-100 text-amber-700")}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "addresses" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Saved Addresses</h2>
                <button onClick={() => toast.info("Address form would open here")}
                  className="h-9 px-4 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors">
                  + Add address
                </button>
              </div>
              <div className="space-y-4">
                {savedAddresses.map((addr) => (
                  <div key={addr.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold text-gray-900">{addr.label}</span>
                          {addr.default && <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Default</span>}
                        </div>
                        <div className="text-sm text-gray-600 space-y-0.5">
                          <div>{addr.name}</div>
                          <div>{addr.line1}</div>
                          <div>{addr.city}, {addr.postcode}</div>
                          <div className="text-gray-400">{addr.phone}</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => toast.info("Edit address")} className="text-xs text-blue-600 font-semibold hover:text-blue-700">Edit</button>
                        {!addr.default && <button onClick={() => toast.info("Address removed")} className="text-xs text-red-500 font-semibold hover:text-red-700">Remove</button>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Account Settings</h2>
              <div className="space-y-5">
                <ToggleSetting label="Email notifications" desc="Order updates, dispatch confirmations, and delivery alerts" defaultVal={true} />
                <ToggleSetting label="Marketing emails" desc="New arrivals, deals of the week, and trade promotions" defaultVal={false} />
                <ToggleSetting label="SMS alerts" desc="Dispatch and delivery notifications via SMS" defaultVal={true} />
                <div className="pt-2">
                  <button onClick={() => toast.error("Password change would be handled by backend")}
                    className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700">
                    <Shield size={14} /> Change password
                  </button>
                </div>
                <div className="pt-1">
                  <button onClick={() => toast.error("Account deletion requires backend confirmation")}
                    className="text-sm font-semibold text-red-500 hover:text-red-700">
                    Delete account
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function ToggleSetting({ label, desc, defaultVal }: { label: string; desc: string; defaultVal: boolean }) {
  const [on, setOn] = useState(defaultVal);
  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
      <div>
        <div className="text-sm font-semibold text-gray-900">{label}</div>
        <div className="text-xs text-gray-500 mt-0.5">{desc}</div>
      </div>
      <button onClick={() => { setOn(!on); toast.success(on ? `${label} disabled` : `${label} enabled`); }}
        className={cn("relative w-11 h-6 rounded-full transition-colors", on ? "bg-blue-600" : "bg-gray-200")}>
        <span className={cn("absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform", on ? "translate-x-5" : "translate-x-0")} />
      </button>
    </div>
  );
}
