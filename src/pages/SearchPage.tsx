import { useState, useMemo, useEffect } from "react";
import { useSearchParams, Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Search, SlidersHorizontal, X, Grid, List } from "lucide-react";
import { products, categories } from "@/lib/data";
import { ProductCard } from "@/components/shared/ProductCard";
import { cn } from "@/lib/utils";

const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Best Rated" },
];

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const [sort, setSort] = useState("relevance");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [saleOnly, setSaleOnly] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filterOpen, setFilterOpen] = useState(false);
  const [localQ, setLocalQ] = useState(q);

  useEffect(() => { setLocalQ(q); }, [q]);

  const results = useMemo(() => {
    if (!q.trim()) return [];
    const lower = q.toLowerCase();
    let found = products.filter((p) =>
      p.name.toLowerCase().includes(lower) ||
      p.brand.toLowerCase().includes(lower) ||
      p.category.toLowerCase().includes(lower) ||
      p.shortDescription.toLowerCase().includes(lower) ||
      p.compatibility.some((c) => c.toLowerCase().includes(lower))
    );
    if (inStockOnly) found = found.filter((p) => p.inStock);
    if (saleOnly) found = found.filter((p) => p.compareAt !== undefined);
    if (selectedCategory !== "all") found = found.filter((p) => p.category === selectedCategory);
    switch (sort) {
      case "price-asc": found.sort((a, b) => a.price - b.price); break;
      case "price-desc": found.sort((a, b) => b.price - a.price); break;
      case "rating": found.sort((a, b) => b.rating - a.rating); break;
    }
    return found;
  }, [q, sort, inStockOnly, saleOnly, selectedCategory]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (localQ.trim()) setParams({ q: localQ.trim() });
  };

  const catCounts = useMemo(() => {
    if (!q.trim()) return {};
    const lower = q.toLowerCase();
    const base = products.filter((p) =>
      p.name.toLowerCase().includes(lower) ||
      p.brand.toLowerCase().includes(lower) ||
      p.shortDescription.toLowerCase().includes(lower)
    );
    return base.reduce<Record<string, number>>((acc, p) => {
      acc[p.category] = (acc[p.category] ?? 0) + 1;
      return acc;
    }, {});
  }, [q]);

  const activeCategories = categories.filter((c) => (catCounts[c.slug] ?? 0) > 0);

  return (
    <div className="container-page py-8 lg:py-12">
      {/* Search bar */}
      <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          value={localQ}
          onChange={(e) => setLocalQ(e.target.value)}
          placeholder="Search 50,000+ parts, tools & accessories…"
          className="w-full h-14 pl-12 pr-36 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none text-base bg-white shadow-sm"
        />
        <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 px-5 rounded-xl bg-[#0A0F2C] text-white font-semibold text-sm hover:bg-blue-700 transition-colors">
          Search
        </button>
      </form>

      {!q.trim() ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 flex items-center justify-center mb-5">
            <Search size={28} className="text-blue-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Search our catalogue</h2>
          <p className="text-gray-500 text-sm max-w-sm mx-auto mb-8">Find parts by device name, brand, SKU, or category.</p>
          <div className="flex flex-wrap justify-center gap-2">
            {["iPhone 15 screen", "Samsung battery", "Soldering station", "Pentalobe screwdriver", "iPad digitizer"].map((s) => (
              <button key={s} onClick={() => { setLocalQ(s); setParams({ q: s }); }}
                className="text-sm px-4 py-2 rounded-full bg-gray-100 hover:bg-blue-50 hover:text-blue-700 text-gray-600 border border-gray-200 hover:border-blue-200 transition-all">
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          {/* Results header */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                {results.length > 0 ? `${results.length} results for` : "No results for"}{" "}
                <span className="text-blue-600">"{q}"</span>
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <select value={sort} onChange={(e) => setSort(e.target.value)}
                className="h-9 pl-3 pr-8 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 outline-none focus:border-blue-400 bg-white cursor-pointer">
                {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <button onClick={() => setFilterOpen(!filterOpen)}
                className={cn("h-9 px-3 rounded-xl border text-sm font-medium flex items-center gap-1.5 transition-colors",
                  filterOpen ? "border-blue-500 bg-blue-50 text-blue-700" : "border-gray-200 text-gray-600 hover:border-gray-300")}>
                <SlidersHorizontal size={14} /> Filters
              </button>
              <div className="hidden sm:flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button onClick={() => setView("grid")} className={cn("w-9 h-9 flex items-center justify-center transition-colors", view === "grid" ? "bg-blue-600 text-white" : "text-gray-500 hover:bg-gray-50")}>
                  <Grid size={14} />
                </button>
                <button onClick={() => setView("list")} className={cn("w-9 h-9 flex items-center justify-center transition-colors", view === "list" ? "bg-blue-600 text-white" : "text-gray-500 hover:bg-gray-50")}>
                  <List size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Filter panel */}
          <AnimatePresence>
            {filterOpen && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mb-6">
                <div className="bg-gray-50 rounded-2xl border border-gray-200 p-5">
                  <div className="flex flex-wrap gap-6">
                    <div>
                      <div className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Category</div>
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => setSelectedCategory("all")}
                          className={cn("text-xs px-3 py-1.5 rounded-full border font-medium transition-all",
                            selectedCategory === "all" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200 hover:border-blue-300")}>
                          All ({Object.values(catCounts).reduce((a, b) => a + b, 0)})
                        </button>
                        {activeCategories.map((c) => (
                          <button key={c.slug} onClick={() => setSelectedCategory(c.slug === selectedCategory ? "all" : c.slug)}
                            className={cn("text-xs px-3 py-1.5 rounded-full border font-medium transition-all",
                              selectedCategory === c.slug ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200 hover:border-blue-300")}>
                            {c.name} ({catCounts[c.slug] ?? 0})
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-end gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} className="w-4 h-4 rounded accent-blue-600" />
                        <span className="text-sm text-gray-700 font-medium">In stock only</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={saleOnly} onChange={(e) => setSaleOnly(e.target.checked)} className="w-4 h-4 rounded accent-blue-600" />
                        <span className="text-sm text-gray-700 font-medium">On sale</span>
                      </label>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {results.length === 0 ? (
            <div className="py-20 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gray-100 flex items-center justify-center mb-5">
                <X size={28} className="text-gray-400" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">No results found</h2>
              <p className="text-gray-500 text-sm mb-6">Try different keywords or browse by category.</p>
              <Link to="/categories" className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-xl text-sm hover:bg-blue-700 transition-colors">
                Browse all categories
              </Link>
            </div>
          ) : (
            <div className={cn(
              view === "grid"
                ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                : "space-y-3"
            )}>
              {results.map((product, i) =>
                view === "grid" ? (
                  <motion.div key={product.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                    <ProductCard product={product} />
                  </motion.div>
                ) : (
                  <motion.div key={product.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}>
                    <Link to={`/product/${product.slug}`} className="flex items-center gap-4 bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md transition-shadow">
                      <div className={cn("w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-gradient-to-br", product.gradient)}>
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">{product.brand}</div>
                        <div className="font-semibold text-gray-900 truncate">{product.name}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{product.shortDescription.slice(0, 60)}…</div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="font-bold text-gray-900">£{product.price.toFixed(2)}</div>
                        {product.compareAt && <div className="text-xs text-gray-400 line-through">£{product.compareAt.toFixed(2)}</div>}
                        <div className="text-xs text-emerald-600 mt-1">{product.inStock ? "In stock" : "Out of stock"}</div>
                      </div>
                    </Link>
                  </motion.div>
                )
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
