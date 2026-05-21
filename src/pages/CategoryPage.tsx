import { useParams, Link, useNavigate } from "react-router";
import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { ChevronRight, SlidersHorizontal, Grid, List, X } from "lucide-react";
import { getCategory, getProductsByCategory } from "@/lib/data";
import { ProductCard } from "@/components/shared/ProductCard";
import { useShop, fmt } from "@/lib/store";
import { cn } from "@/lib/utils";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Best Rated" },
];

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = getCategory(slug ?? "");
  const allProducts = getProductsByCategory(slug ?? "");
  const { addToCart } = useShop();
  const navigate = useNavigate();

  const [sort, setSort] = useState("featured");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filterOpen, setFilterOpen] = useState(false);
  const [priceMax, setPriceMax] = useState(500);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [saleOnly, setSaleOnly] = useState(false);
  const [page, setPage] = useState(1);
  const PER_PAGE = 12;

  const filtered = useMemo(() => {
    let p = [...allProducts];
    if (inStockOnly) p = p.filter((x) => x.inStock);
    if (saleOnly) p = p.filter((x) => x.compareAt !== undefined);
    p = p.filter((x) => x.price <= priceMax);
    switch (sort) {
      case "price-asc": p.sort((a, b) => a.price - b.price); break;
      case "price-desc": p.sort((a, b) => b.price - a.price); break;
      case "rating": p.sort((a, b) => b.rating - a.rating); break;
    }
    return p;
  }, [allProducts, sort, inStockOnly, saleOnly, priceMax]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  if (!category) {
    return (
      <div className="container-page py-24 text-center">
        <p className="text-gray-500">Category not found.</p>
        <Link to="/categories" className="mt-4 inline-block text-blue-600 font-semibold hover:underline">Browse all categories</Link>
      </div>
    );
  }

  return (
    <div className="container-page py-8 lg:py-12">
      <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to="/categories" className="hover:text-blue-600 transition-colors">Categories</Link>
        <ChevronRight size={12} />
        <span className="text-gray-900 font-medium">{category.name}</span>
      </nav>

      <div className={`relative rounded-2xl overflow-hidden mb-8 bg-gradient-to-r ${category.accent} h-40 lg:h-48`}>
        <div className="absolute inset-0 opacity-20">
          <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
        </div>
        <div className="relative p-6 lg:p-8 flex flex-col justify-end h-full">
          <div className="text-4xl mb-2">{category.icon}</div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white">{category.name}</h1>
          <p className="text-white/80 text-sm mt-1">{category.tagline}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={cn("flex items-center gap-2 h-9 px-3.5 rounded-xl border text-sm font-medium transition-all",
              filterOpen ? "bg-blue-600 text-white border-blue-600" : "border-gray-200 text-gray-700 hover:border-gray-300"
            )}
          >
            <SlidersHorizontal size={14} />
            Filters
            {(inStockOnly || saleOnly) && (
              <span className="w-4 h-4 rounded-full bg-white/80 text-blue-600 text-[10px] font-bold grid place-items-center">
                {[inStockOnly, saleOnly].filter(Boolean).length}
              </span>
            )}
          </button>
          <span className="text-sm text-gray-500">{filtered.length} results</span>
        </div>
        <div className="flex items-center gap-2">
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-9 px-3 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:border-blue-400 cursor-pointer bg-white">
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <div className="flex border border-gray-200 rounded-xl overflow-hidden">
            {(["grid", "list"] as const).map((v) => (
              <button key={v} onClick={() => setView(v)} className={cn("w-9 h-9 flex items-center justify-center transition-colors", view === v ? "bg-blue-600 text-white" : "text-gray-500 hover:bg-gray-50")}>
                {v === "grid" ? <Grid size={14} /> : <List size={14} />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filterOpen && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-gray-200 bg-white p-5 mb-5 grid sm:grid-cols-3 gap-6"
        >
          <div>
            <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-3 block">
              Max price: <span className="text-blue-600">{fmt(priceMax)}</span>
            </label>
            <input type="range" min={10} max={500} value={priceMax} onChange={(e) => { setPriceMax(+e.target.value); setPage(1); }} className="w-full accent-blue-600" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-3">Availability</p>
            <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600">
              <input type="checkbox" checked={inStockOnly} onChange={(e) => { setInStockOnly(e.target.checked); setPage(1); }} className="w-4 h-4 accent-blue-600 rounded" />
              In stock only
            </label>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-3">Offers</p>
            <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600">
              <input type="checkbox" checked={saleOnly} onChange={(e) => { setSaleOnly(e.target.checked); setPage(1); }} className="w-4 h-4 accent-blue-600 rounded" />
              On sale only
            </label>
          </div>
        </motion.div>
      )}

      {(inStockOnly || saleOnly) && (
        <div className="flex flex-wrap gap-2 mb-4">
          {inStockOnly && <span className="flex items-center gap-1.5 text-xs font-medium bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full border border-blue-100">In stock only <button onClick={() => setInStockOnly(false)}><X size={11} /></button></span>}
          {saleOnly && <span className="flex items-center gap-1.5 text-xs font-medium bg-red-50 text-red-600 px-3 py-1.5 rounded-full border border-red-100">On sale <button onClick={() => setSaleOnly(false)}><X size={11} /></button></span>}
        </div>
      )}

      {paginated.length === 0 ? (
        <div className="py-24 text-center">
          <p className="text-gray-500">No products match your filters.</p>
          <button onClick={() => { setInStockOnly(false); setSaleOnly(false); setPriceMax(500); }} className="mt-3 text-sm text-blue-600 hover:underline">Clear filters</button>
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
          {paginated.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {paginated.map((p) => (
            <Link key={p.id} to={`/product/${p.slug}`}
              className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 hover:shadow-md hover:border-blue-100 transition-all group"
            >
              <div className={cn("w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-gradient-to-br", p.gradient)}>
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-blue-600 mb-0.5">{p.brand}</div>
                <h3 className="text-sm font-semibold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">{p.name}</h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-1">{p.shortDescription}</p>
                <div className="text-[11px] text-emerald-600 mt-1.5 font-medium">{p.inStock ? "✓ In stock" : "Out of stock"}</div>
              </div>
              <div className="flex flex-col items-end justify-between shrink-0">
                <div>
                  <div className="font-bold text-gray-900">{fmt(p.price)}</div>
                  {p.compareAt && <div className="text-xs text-gray-400 line-through text-right">{fmt(p.compareAt)}</div>}
                </div>
                <button onClick={(e) => { e.preventDefault(); addToCart(p); }} disabled={!p.inStock}
                  className="h-8 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors disabled:opacity-40"
                >
                  {p.inStock ? "Add to cart" : "Sold out"}
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
            className="h-9 px-4 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 transition-colors"
          >Prev</button>
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((n) => Math.abs(n - page) <= 2)
            .map((n) => (
              <button key={n} onClick={() => setPage(n)}
                className={cn("w-9 h-9 rounded-xl text-sm font-semibold transition-colors",
                  n === page ? "bg-blue-600 text-white" : "border border-gray-200 text-gray-700 hover:bg-gray-50"
                )}
              >{n}</button>
            ))}
          <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
            className="h-9 px-4 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 transition-colors"
          >Next</button>
        </div>
      )}
    </div>
  );
}
