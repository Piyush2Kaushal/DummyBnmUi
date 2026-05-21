import { Link } from "react-router";
import { Heart, ShoppingCart, Star, Eye } from "lucide-react";
import { motion } from "motion/react";
import { useShop } from "@/lib/store";
import { useRegion } from "@/context/RegionContext";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import type { Product } from "@/lib/data";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
}

const badgeColors: Record<string, string> = {
  "Best Seller": "bg-blue-600",
  "New": "bg-emerald-600",
  "Sale": "bg-red-500",
  "Pro": "bg-violet-600",
};

export function ProductCard({ product, className }: ProductCardProps) {
  const { addToCart, toggleWish, isWished } = useShop();
  const wished = isWished(product.id);
  const { user } = useAuth();
  const navigate = useNavigate();
  const { fmtPrice } = useRegion();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!product.inStock) return;
    addToCart(product);
    toast.success("Added to cart", {
      description: product.name,
      action: { label: "View Cart", onClick: () => navigate("/cart") },
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
      return;
    }
    toggleWish(product.id);
    toast(wished ? "Removed from wishlist" : "Added to wishlist", {
      description: product.name,
    });
  };

  const discount = product.compareAt
    ? Math.round((1 - product.price / product.compareAt) * 100)
    : 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group relative bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.10)] transition-shadow",
        className
      )}
    >
      <Link to={`/product/${product.slug}`} className="block">
        {/* Image */}
        <div className={`relative aspect-square overflow-hidden bg-gradient-to-br ${product.gradient}`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Badge */}
          {product.badge && (
            <span className={cn(
              "absolute top-3 left-3 text-[11px] font-bold text-white px-2.5 py-1 rounded-full",
              badgeColors[product.badge] ?? "bg-gray-700"
            )}>
              {product.badge}
            </span>
          )}

          {/* Discount */}
          {discount > 0 && (
            <span className="absolute top-3 right-3 text-[11px] font-bold text-white bg-red-500 px-2 py-1 rounded-full">
              -{discount}%
            </span>
          )}

          {/* Hover actions */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1 h-9 rounded-lg bg-white hover:bg-blue-600 hover:text-white text-gray-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart size={13} />
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </button>
            <Link
              to={`/product/${product.slug}`}
              className="w-9 h-9 rounded-lg bg-white hover:bg-gray-50 flex items-center justify-center shadow-sm transition-all"
              onClick={(e) => e.stopPropagation()}
            >
              <Eye size={14} className="text-gray-600" />
            </Link>
          </div>
        </div>

        {/* Details */}
        <div className="p-4">
          <div className="text-[11px] font-semibold text-blue-600 uppercase tracking-wider mb-1">{product.brand}</div>
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  size={11}
                  className={i <= Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "text-gray-200 fill-gray-200"}
                />
              ))}
            </div>
            <span className="text-[11px] text-gray-500">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mt-3">
            <span className="text-base font-bold text-gray-900">{fmtPrice(product.price)}</span>
            {product.compareAt && (
              <span className="text-sm text-gray-400 line-through">{fmtPrice(product.compareAt)}</span>
            )}
          </div>

          {/* Stock status */}
          <div className="mt-1.5">
            {product.inStock ? (
              <span className="text-[11px] font-medium text-emerald-600">
                ✓ In stock — {product.stockCount < 10 ? `Only ${product.stockCount} left` : "Ready to ship"}
              </span>
            ) : (
              <span className="text-[11px] text-gray-400">Out of stock</span>
            )}
          </div>
        </div>
      </Link>

      {/* Wishlist button — only for authenticated (non-guest) users */}
      {user && !user.isGuest && (
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 group/wish w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm shadow-sm flex items-center justify-center hover:bg-white transition-all z-10 opacity-0 group-hover:opacity-100"
        >
          <Heart
            size={15}
            className={cn(
              "transition-colors",
              wished ? "fill-rose-500 text-rose-500" : "text-gray-500 group-hover/wish:text-rose-400"
            )}
          />
        </button>
      )}
    </motion.div>
  );
}