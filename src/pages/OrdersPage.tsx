import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Package, Truck, CheckCircle, RefreshCw, ExternalLink, ArrowRight, Search } from "lucide-react";
import type { LucideProps } from "lucide-react";
import { dummyOrders } from "@/lib/data";
import { useAuth } from "@/context/AuthContext";
import { fmt } from "@/lib/store";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { toast } from "sonner";

type IconComponent = React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>;
const statusConfig: Record<string, { color: string; Icon: IconComponent }> = {
  Delivered: { color: "bg-emerald-50 text-emerald-700 border-emerald-200", Icon: CheckCircle },
  Shipped:   { color: "bg-blue-50 text-blue-700 border-blue-200", Icon: Truck },
  Refunded:  { color: "bg-gray-100 text-gray-600 border-gray-200", Icon: RefreshCw },
  Processing:{ color: "bg-amber-50 text-amber-700 border-amber-200", Icon: Package },
};

export default function OrdersPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<"all" | "Delivered" | "Shipped" | "Refunded" | "Processing">("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!user) navigate("/login", { state: { from: "/orders" } });
  }, [user, navigate]);

  if (!user) return null;

  if (user.isGuest) {
    return (
      <div className="container-page py-24 text-center max-w-lg mx-auto">
        <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 flex items-center justify-center mb-6">
          <Package size={32} className="text-blue-500" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Order history</h1>
        <p className="text-gray-500 mt-3 mb-8">You need a full account to view your order history. Create one in seconds.</p>
        <div className="flex gap-3 justify-center">
          <Link to="/register" className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-sm flex items-center gap-2">
            Create account <ArrowRight size={14} />
          </Link>
          <Link to="/login" className="px-5 py-2.5 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors text-sm">
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  const filtered = dummyOrders.filter((o) => {
    const matchStatus = filter === "all" || o.status === filter;
    const matchSearch = !search || o.id.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="container-page py-10 lg:py-14 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">My Orders</h1>
        <p className="text-gray-500 mt-1">{dummyOrders.length} orders in your history</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search order ID…"
            className="h-9 pl-8 pr-4 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100" />
        </div>
        <div className="flex items-center gap-2">
          {(["all", "Delivered", "Shipped", "Processing", "Refunded"] as const).map((s) => (
            <button key={s} onClick={() => setFilter(s)}
              className={cn("h-9 px-3 rounded-xl text-xs font-semibold border transition-colors",
                filter === s ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200 hover:border-blue-300")}>
              {s === "all" ? "All" : s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <Package size={32} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">No orders match your filter.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order, i) => {
            const cfg = statusConfig[order.status] ?? statusConfig.Processing;
            return (
              <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                        <Package size={18} className="text-blue-600" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">{order.id}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{order.date} · {order.items} item{order.items !== 1 ? "s" : ""}</div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={cn("inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border", cfg.color)}>
                        <cfg.Icon size={11} />
                        {order.status}
                      </span>
                      <span className="font-bold text-gray-900 text-base">{fmt(order.total)}</span>
                    </div>
                  </div>

                  {order.tracking !== "—" && (
                    <div className="mt-4 flex items-center gap-2 text-xs text-gray-500 bg-gray-50 rounded-xl px-3 py-2.5">
                      <Truck size={13} className="text-blue-500 shrink-0" />
                      <span className="font-medium text-gray-700">Tracking:</span>
                      <span>{order.tracking}</span>
                      <a href="#" onClick={(e) => { e.preventDefault(); toast.info("Tracking would open DPD/Royal Mail"); }}
                        className="ml-auto text-blue-600 hover:text-blue-700 flex items-center gap-1 font-medium">
                        Track <ExternalLink size={11} />
                      </a>
                    </div>
                  )}
                </div>

                <div className="px-5 py-3 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between gap-3">
                  <div className="text-xs text-gray-500">
                    {order.status === "Delivered" && "Delivered successfully."}
                    {order.status === "Shipped" && "On its way — estimated delivery tomorrow."}
                    {order.status === "Refunded" && "This order has been refunded."}
                    {order.status === "Processing" && "Being prepared for dispatch."}
                  </div>
                  <div className="flex items-center gap-2">
                    {order.status === "Delivered" && (
                      <button onClick={() => toast.info("Return form requires backend integration")}
                        className="h-8 px-3 rounded-lg border border-gray-200 hover:bg-white text-xs font-medium text-gray-700 transition-colors">
                        Return item
                      </button>
                    )}
                    <button onClick={() => toast.info(`Order ${order.id} details`)}
                      className="h-8 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors">
                      View details
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
