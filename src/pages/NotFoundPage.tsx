import { Link } from "react-router";
import { ArrowLeft, Home, Search } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
      <div className="text-center px-4">
        <div className="text-8xl font-black text-gray-100 mb-2 select-none">404</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Page not found</h1>
        <p className="text-gray-500 text-sm mb-8 max-w-xs mx-auto">The page you're looking for has moved, been removed, or doesn't exist.</p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Link to="/" className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0A0F2C] text-white font-semibold rounded-xl hover:bg-[#0A0F2C]/90 transition-colors text-sm">
            <Home size={15} /> Back to home
          </Link>
          <Link to="/categories" className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors text-sm">
            <Search size={15} /> Browse products
          </Link>
        </div>
      </div>
    </div>
  );
}
