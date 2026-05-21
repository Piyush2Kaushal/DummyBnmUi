import { useParams, Link, useNavigate } from "react-router";
import { useState } from "react";
import { motion } from "motion/react";
import {
  Star, Heart, ShoppingCart, Truck, Shield, RotateCcw,
  ChevronRight, Minus, Plus, Share2, Check, Package
} from "lucide-react";
import { getProduct, getProductsByCategory } from "@/lib/data";
import { useShop, fmt } from "@/lib/store";
import { useAuth } from "@/context/AuthContext";
import { ProductCard } from "@/components/shared/ProductCard";
import { ShippingCountdown } from "@/components/shared/ShippingCountdown";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProduct(slug ?? "");
  const { addToCart, toggleWish, isWished } = useShop();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<"desc" | "specs" | "reviews">("desc");
  const [addedAnim, setAddedAnim] = useState(false);

  if (!product) {
    return (
      <div className="container-page py-24 text-center">
        <p className="text-gray-500 text-lg mb-6">Product not found.</p>
        <Link to="/categories" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
          Browse categories
        </Link>
      </div>
    );
  }

  const wished = isWished(product.id);
  const related = getProductsByCategory(product.category).filter((p) => p.slug !== slug).slice(0, 4);
  const discount = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;

  const handleAddToCart = () => {
    if (!product.inStock) return;
    addToCart(product, qty);
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 1800);
    toast.success("Added to cart", {
      description: `${qty}× ${product.name}`,
      action: { label: "View Cart", onClick: () => navigate("/cart") },
    });
  };

  const handleWishlist = () => {
    if (!user) { navigate("/login"); return; }
    toggleWish(product.id);
    toast(wished ? "Removed from wishlist" : "Added to wishlist", { description: product.name });
  };

  return (
    <div className="container-page py-10 lg:py-14">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-8">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to="/categories" className="hover:text-blue-600 transition-colors">Categories</Link>
        <ChevronRight size={12} />
        <Link to={`/category/${product.category}`} className="hover:text-blue-600 transition-colors capitalize">{product.category.replace(/-/g, " ")}</Link>
        <ChevronRight size={12} />
        <span className="text-gray-900 font-medium truncate max-w-xs">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-[1fr_500px] gap-10 lg:gap-16">
        {/* Image */}
        <div>
          <div className={cn("relative rounded-3xl overflow-hidden aspect-square bg-gradient-to-br", product.gradient)}>
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              initial={{ scale: 1.05, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
            />
            {product.badge && (
              <span className={cn(
                "absolute top-4 left-4 text-sm font-bold text-white px-3 py-1.5 rounded-full",
                product.badge === "Sale" ? "bg-red-500" :
                product.badge === "New" ? "bg-emerald-600" :
                product.badge === "Best Seller" ? "bg-blue-600" : "bg-violet-600"
              )}>
                {product.badge}
              </span>
            )}
            {discount > 0 && (
              <span className="absolute top-4 right-4 text-sm font-bold text-white bg-red-500 px-2.5 py-1 rounded-full">
                -{discount}%
              </span>
            )}
          </div>
        </div>

        {/* Details */}
        <div>
          <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">{product.brand}</div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-tight">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mt-3">
            <div className="flex items-center gap-0.5">
              {[1,2,3,4,5].map((i) => (
                <Star key={i} size={15} className={i <= Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "text-gray-200 fill-gray-200"} />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
            <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mt-5">
            <span className="text-3xl font-bold text-gray-900">{fmt(product.price)}</span>
            {product.compareAt && (
              <>
                <span className="text-lg text-gray-400 line-through">{fmt(product.compareAt)}</span>
                <span className="text-sm font-bold text-white bg-red-500 px-2.5 py-1 rounded-lg">
                  Save {fmt(product.compareAt - product.price)}
                </span>
              </>
            )}
          </div>

          {/* Stock */}
          <div className="mt-2">
            {product.inStock ? (
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-600">
                <Check size={14} className="shrink-0" />
                In stock — {product.stockCount < 10 ? `Only ${product.stockCount} left` : `${product.stockCount} available`}
              </div>
            ) : (
              <div className="text-sm font-medium text-red-500">Out of stock</div>
            )}
          </div>

          <p className="mt-5 text-sm text-gray-600 leading-relaxed">{product.shortDescription}</p>

          {/* Compatibility */}
          {product.compatibility.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2 items-center">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Compatible with:</span>
              {product.compatibility.map((c) => (
                <span key={c} className="text-xs bg-blue-50 text-blue-700 border border-blue-100 rounded-full px-2.5 py-1 font-medium">{c}</span>
              ))}
            </div>
          )}

          {/* Quantity + Add */}
          <div className="mt-6 flex items-center gap-3">
            <div className="inline-flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-11 h-11 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600">
                <Minus size={15} />
              </button>
              <div className="w-12 text-center font-bold text-gray-900">{qty}</div>
              <button onClick={() => setQty((q) => q + 1)} className="w-11 h-11 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600">
                <Plus size={15} />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={cn(
                "flex-1 h-11 rounded-xl font-bold flex items-center justify-center gap-2 text-sm transition-all",
                addedAnim
                  ? "bg-emerald-600 text-white"
                  : "bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
              )}
            >
              {addedAnim ? <><Check size={16} /> Added!</> : <><ShoppingCart size={16} /> Add to cart</>}
            </button>

            {user && !user.isGuest && (
              <button
                onClick={handleWishlist}
                className={cn("w-11 h-11 rounded-xl border-2 flex items-center justify-center transition-all",
                  wished ? "border-rose-400 bg-rose-50" : "border-gray-200 hover:border-gray-300"
                )}
              >
                <Heart size={17} className={wished ? "fill-rose-500 text-rose-500" : "text-gray-500"} />
              </button>
            )}

            <button className="w-11 h-11 rounded-xl border-2 border-gray-200 hover:border-gray-300 flex items-center justify-center text-gray-500 transition-all">
              <Share2 size={16} />
            </button>
          </div>

          {/* Shipping Countdown */}
          <ShippingCountdown variant="inline" className="mt-5" />

          {/* Trust */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { Icon: Truck, text: "Next Day Delivery" },
              { Icon: Shield, text: "12-Month Warranty" },
              { Icon: RotateCcw, text: "Free Returns" },
            ].map(({ Icon, text }) => (
              <div key={text} className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-gray-50 text-center">
                <Icon size={18} className="text-blue-600" />
                <span className="text-[11px] font-semibold text-gray-600">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-14">
        <div className="flex gap-1 border-b border-gray-200 mb-6">
          {[
            { key: "desc", label: "Description" },
            { key: "specs", label: "Specifications" },
            { key: "reviews", label: `Reviews (${product.reviews})` },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key as typeof activeTab)}
              className={cn(
                "px-4 py-3 text-sm font-semibold border-b-2 transition-all",
                activeTab === t.key ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
          {activeTab === "desc" && (
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">What's included</h3>
                <ul className="space-y-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <Check size={14} className="text-emerald-500 mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === "specs" && (
            <div className="max-w-lg">
              <table className="w-full text-sm">
                <tbody>
                  {product.specs.map((s, i) => (
                    <tr key={s.label} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <td className="py-3 px-4 font-semibold text-gray-700 rounded-l-xl w-2/5">{s.label}</td>
                      <td className="py-3 px-4 text-gray-600 rounded-r-xl">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-4 max-w-2xl">
              {[
                { author: "James T.", rating: 5, date: "14 May 2026", text: "Perfect fit, excellent colour accuracy. Fitted in 25 minutes, customer couldn't tell the difference from the original screen." },
                { author: "Sarah M.", rating: 4, date: "2 May 2026", text: "Great quality for the price. Arrived next day as promised and the packaging was secure. Minor alignment issue but nothing that affected functionality." },
                { author: "Connor B.", rating: 5, date: "22 Apr 2026", text: "Third time ordering from MobileSentrix. Consistent quality every time. Would recommend to any phone repair professional." },
              ].map((r) => (
                <div key={r.author} className="rounded-2xl border border-gray-100 p-5 bg-white">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700">{r.author[0]}</div>
                      <span className="font-semibold text-sm text-gray-900">{r.author}</span>
                    </div>
                    <span className="text-xs text-gray-400">{r.date}</span>
                  </div>
                  <div className="flex gap-0.5 mb-2">
                    {[1,2,3,4,5].map((i) => (
                      <Star key={i} size={12} className={i <= r.rating ? "fill-amber-400 text-amber-400" : "text-gray-200 fill-gray-200"} />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">More from this category</h2>
            <Link to={`/category/${product.category}`} className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">
              View all <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}