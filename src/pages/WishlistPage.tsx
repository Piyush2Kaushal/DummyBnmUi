import { Heart, ArrowRight, Trash2, ShoppingCart } from "lucide-react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { useShop } from "@/lib/store";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/shared/ProductCard";
import { useAuth } from "@/context/AuthContext";
import { useRegion } from "@/context/RegionContext";
import { toast } from "sonner";

export default function WishlistPage() {
  const { wishlist, toggleWish, addToCart } = useShop();
  const { user } = useAuth();
  const { fmtPrice } = useRegion();

  const wishedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleAddAll = () => {
    wishedProducts.filter((p) => p.inStock).forEach((p) => addToCart(p));
    toast.success("All in-stock items added to cart");
  };

  if (!user) {
    return (
      <div className="container-page py-24 text-center max-w-lg mx-auto">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-pink-50 flex items-center justify-center mb-5">
          <Heart size={28} className="text-pink-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Sign in to view your wishlist</h1>
        <p className="text-gray-500 text-sm mb-6">Save parts and tools across devices with a free account.</p>
        <div className="flex gap-3 justify-center">
          <Link to="/login" className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-xl text-sm hover:bg-blue-700 transition-colors">Sign in</Link>
          <Link to="/register" className="px-5 py-2.5 border border-gray-200 text-gray-700 font-semibold rounded-xl text-sm hover:bg-gray-50 transition-colors">Create account</Link>
        </div>
      </div>
    );
  }

  if (wishedProducts.length === 0) {
    return (
      <div className="container-page py-24 text-center max-w-lg mx-auto">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <div className="w-20 h-20 mx-auto rounded-full bg-pink-50 flex items-center justify-center mb-6">
            <Heart size={32} className="text-pink-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h1>
          <p className="text-gray-500 text-sm mb-8">Tap the heart icon on any product to save it here for later.</p>
          <Link to="/categories" className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors">
            Browse catalogue <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    );
  }

  const inStockCount = wishedProducts.filter((p) => p.inStock).length;

  return (
    <div className="container-page py-10 lg:py-14">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Your Wishlist</h1>
          <p className="text-gray-500 mt-1">{wishedProducts.length} saved item{wishedProducts.length !== 1 ? "s" : ""}</p>
        </div>
        {inStockCount > 0 && (
          <button onClick={handleAddAll}
            className="flex items-center gap-2 h-10 px-4 rounded-xl bg-[#0A0F2C] text-white text-sm font-semibold hover:bg-blue-700 transition-colors">
            <ShoppingCart size={14} /> Add all to cart ({inStockCount})
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <AnimatePresence>
          {wishedProducts.map((product, i) => (
            <motion.div key={product.id} layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              transition={{ delay: i * 0.05 }}
              className="relative group"
            >
              <ProductCard product={product} />
              <button
                onClick={() => { toggleWish(product.id); toast("Removed from wishlist"); }}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-rose-500 hover:bg-rose-50 transition-colors shadow-sm z-10 opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={13} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
