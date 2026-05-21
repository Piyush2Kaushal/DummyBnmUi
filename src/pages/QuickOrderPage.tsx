import { useState, useCallback } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Zap, Plus, Trash2, ShoppingCart, AlertCircle, CheckCircle2,
  PackageX, Search, Info, Upload, X, ClipboardList, ArrowRight, RotateCcw,
} from "lucide-react";
import { toast } from "sonner";
import { products } from "@/lib/data";
import { useShop } from "@/lib/store";
import { useRegion } from "@/context/RegionContext";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/data";

type RowStatus = "idle" | "valid" | "invalid-sku" | "out-of-stock" | "qty-error";

interface OrderRow {
  id: string;
  sku: string;
  qty: string;
  status: RowStatus;
  product: Product | null;
}

function skuToProduct(sku: string): Product | null {
  const clean = sku.trim().toUpperCase();
  if (!clean) return null;
  return (
    products.find((p) => {
      const spec = p.specs.find((s) => s.label === "SKU");
      return spec && spec.value.toUpperCase() === clean;
    }) ?? null
  );
}

function validateRow(row: OrderRow): RowStatus {
  if (!row.sku.trim() && !row.qty.trim()) return "idle";
  if (!row.sku.trim()) return "idle";
  const product = skuToProduct(row.sku);
  if (!product) return "invalid-sku";
  if (!product.inStock || product.stockCount === 0) return "out-of-stock";
  const q = parseInt(row.qty, 10);
  if (!row.qty.trim() || isNaN(q) || q < 1) return "qty-error";
  if (q > product.stockCount) return "qty-error";
  return "valid";
}

function makeRow(): OrderRow {
  return { id: crypto.randomUUID(), sku: "", qty: "1", status: "idle", product: null };
}

const STATUS_CONFIG: Record<RowStatus, { label: string; color: string; icon: React.ReactNode }> = {
  idle: { label: "", color: "text-gray-400", icon: null },
  valid: { label: "Ready", color: "text-emerald-600", icon: <CheckCircle2 size={14} /> },
  "invalid-sku": { label: "SKU not found", color: "text-red-500", icon: <AlertCircle size={14} /> },
  "out-of-stock": { label: "Out of stock", color: "text-amber-500", icon: <PackageX size={14} /> },
  "qty-error": { label: "Invalid qty", color: "text-red-500", icon: <AlertCircle size={14} /> },
};

// Sample SKUs from data
const sampleSkus = products.filter((p) => p.inStock).slice(0, 8).map((p) => {
  const spec = p.specs.find((s) => s.label === "SKU");
  return spec?.value ?? "";
}).filter(Boolean);

export default function QuickOrderPage() {
  const [rows, setRows] = useState<OrderRow[]>([makeRow(), makeRow(), makeRow()]);
  const { addToCart } = useShop();
  const { fmtPrice } = useRegion();
  const navigate = useNavigate();

  const updateRow = useCallback((id: string, field: "sku" | "qty", value: string) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const updated = { ...r, [field]: value };
        const product = skuToProduct(field === "sku" ? value : updated.sku);
        updated.product = product;
        updated.status = validateRow({ ...updated });
        return updated;
      })
    );
  }, []);

  const removeRow = (id: string) => setRows((prev) => prev.filter((r) => r.id !== id));
  const addRow = () => setRows((prev) => [...prev, makeRow()]);
  const resetRows = () => setRows([makeRow(), makeRow(), makeRow()]);

  const validRows = rows.filter((r) => r.status === "valid" && r.product);
  const totalItems = validRows.reduce((s, r) => s + parseInt(r.qty, 10), 0);

  const handleAddToCart = () => {
    if (validRows.length === 0) {
      toast.error("No valid items to add", { description: "Please enter valid SKUs with quantities." });
      return;
    }
    validRows.forEach((r) => {
      if (r.product) addToCart(r.product, parseInt(r.qty, 10));
    });
    toast.success(`${totalItems} item${totalItems !== 1 ? "s" : ""} added to cart`, {
      action: { label: "View Cart", onClick: () => navigate("/cart") },
    });
    resetRows();
  };

  const handlePasteCSV = (raw: string) => {
    const lines = raw.trim().split("\n").filter(Boolean);
    const parsed: OrderRow[] = lines.map((line) => {
      const [sku, qty] = line.split(/[,\t]/).map((s) => s.trim());
      const row = makeRow();
      row.sku = sku ?? "";
      row.qty = qty ?? "1";
      const product = skuToProduct(row.sku);
      row.product = product;
      row.status = validateRow({ ...row });
      return row;
    });
    setRows(parsed.length > 0 ? parsed : [makeRow()]);
    toast.success(`Parsed ${parsed.length} row${parsed.length !== 1 ? "s" : ""}`, { description: "Review and add to cart." });
  };

  return (
    <div className="container-page py-10 lg:py-14 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
            <Zap size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Quick Order</h1>
            <p className="text-sm text-gray-500">Enter SKUs directly for fast bulk ordering.</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_280px] gap-8">
        {/* Main table */}
        <div>
          {/* Sample SKUs hint */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 mb-5 flex items-start gap-2.5 text-xs text-blue-700">
            <Info size={14} className="shrink-0 mt-0.5" />
            <div>
              <strong>Sample SKUs to try:</strong>{" "}
              {sampleSkus.slice(0, 4).map((s, i) => (
                <span key={s}>
                  <button onClick={() => { const r = rows[i] ?? rows[0]; updateRow(r.id, "sku", s); }} className="font-mono underline hover:no-underline cursor-pointer">{s}</button>
                  {i < 3 ? ", " : ""}
                </span>
              ))}
            </div>
          </div>

          {/* CSV paste area */}
          <div className="mb-5">
            <label className="block">
              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 block">Paste CSV (SKU, qty per line)</span>
              <div className="relative">
                <textarea
                  placeholder={`MS-IPH-1000, 2\nMS-SAM-1001, 5\nMS-TOO-1002, 1`}
                  rows={3}
                  className="ms-input resize-none text-xs font-mono"
                  onChange={(e) => {
                    const val = e.target.value.trim();
                    if (val && val.includes("\n")) handlePasteCSV(val);
                  }}
                />
              </div>
            </label>
          </div>

          {/* Row table header */}
          <div className="grid grid-cols-[1fr_100px_140px_36px] gap-3 mb-2 px-1">
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">SKU</span>
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Qty</span>
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Status</span>
            <span />
          </div>

          <div className="space-y-2">
            <AnimatePresence>
              {rows.map((row, idx) => {
                const cfg = STATUS_CONFIG[row.status];
                return (
                  <motion.div
                    key={row.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-[1fr_100px_140px_36px] gap-3 items-center"
                  >
                    <div className="relative">
                      <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                      <input
                        value={row.sku}
                        onChange={(e) => updateRow(row.id, "sku", e.target.value.toUpperCase())}
                        placeholder={`SKU ${idx + 1}`}
                        className={cn(
                          "ms-input pl-8 font-mono text-sm uppercase",
                          row.status === "valid" && "border-emerald-400 bg-emerald-50/30",
                          (row.status === "invalid-sku" || row.status === "qty-error") && "border-red-400 bg-red-50/30",
                          row.status === "out-of-stock" && "border-amber-400 bg-amber-50/30"
                        )}
                      />
                    </div>
                    <input
                      type="number"
                      min={1}
                      value={row.qty}
                      onChange={(e) => updateRow(row.id, "qty", e.target.value)}
                      className="ms-input text-center"
                    />
                    <div className={cn("flex items-center gap-1.5 text-xs font-semibold", cfg.color)}>
                      {cfg.icon}
                      {cfg.label}
                      {row.status === "valid" && row.product && (
                        <span className="text-gray-400 font-normal truncate text-[10px]">{row.product.name.split(" ").slice(0, 3).join(" ")}</span>
                      )}
                    </div>
                    <button
                      onClick={() => removeRow(row.id)}
                      disabled={rows.length <= 1}
                      className="w-9 h-9 rounded-xl border border-gray-200 hover:bg-red-50 hover:border-red-300 text-gray-400 hover:text-red-500 flex items-center justify-center transition-all disabled:opacity-30"
                    >
                      <Trash2 size={13} />
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-3 mt-4">
            <button onClick={addRow} className="flex items-center gap-2 h-9 px-4 rounded-xl border border-dashed border-gray-300 text-sm text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors">
              <Plus size={14} /> Add row
            </button>
            <button onClick={resetRows} className="flex items-center gap-2 h-9 px-3 rounded-xl text-sm text-gray-400 hover:text-gray-600 transition-colors">
              <RotateCcw size={13} /> Reset
            </button>
          </div>
        </div>

        {/* Summary sidebar */}
        <aside>
          <div className="sticky top-28 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4">Order Summary</h3>
            {validRows.length === 0 ? (
              <div className="text-center py-6 text-gray-400 text-sm">
                <ClipboardList size={28} className="mx-auto mb-2 opacity-40" />
                No valid items yet
              </div>
            ) : (
              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                {validRows.map((r) => r.product && (
                  <div key={r.id} className="flex items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <div className="font-medium text-gray-900 truncate">{r.product.name}</div>
                      <div className="text-gray-400">×{r.qty}</div>
                    </div>
                    <span className="font-semibold text-gray-900 shrink-0">
                      {fmtPrice(r.product.price * parseInt(r.qty, 10))}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <div className="border-t border-gray-100 pt-3 mb-4 space-y-1 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Items</span><span>{validRows.length} SKUs</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Units</span><span>{totalItems}</span>
              </div>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={validRows.length === 0}
              className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ShoppingCart size={15} />
              Add to cart
              {validRows.length > 0 && <span className="ml-1 bg-blue-500 rounded-full px-1.5 text-[11px]">{validRows.length}</span>}
            </button>
            {validRows.length > 0 && (
              <button onClick={() => { handleAddToCart(); setTimeout(() => navigate("/checkout"), 300); }}
                className="w-full mt-2 h-10 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold text-sm flex items-center justify-center gap-2 transition-colors">
                Checkout now <ArrowRight size={14} />
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
