import { Routes, Route, Outlet, Navigate } from "react-router";
import { Suspense, lazy } from "react";
import { Toaster } from "sonner";
import { AuthProvider } from "@/context/AuthContext";
import { useAuth } from "@/context/AuthContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import SupportWidget from "@/components/shared/Supportwidget";
import { RegionProvider } from "@/context/RegionContext";
import LcdBuybackPage from "@/pages/LcdBuybackPage";
const HomePage       = lazy(() => import("@/pages/HomePage"));
const LoginPage      = lazy(() => import("@/pages/LoginPage"));
const RegisterPage   = lazy(() => import("@/pages/RegisterPage"));
const AccountPage    = lazy(() => import("@/pages/AccountPage"));
const CartPage       = lazy(() => import("@/pages/CartPage"));
const CheckoutPage   = lazy(() => import("@/pages/CheckoutPage"));
const WishlistPage   = lazy(() => import("@/pages/WishlistPage"));
const OrdersPage     = lazy(() => import("@/pages/OrdersPage"));
const CategoriesPage = lazy(() => import("@/pages/CategoriesPage"));
const CategoryPage   = lazy(() => import("@/pages/CategoryPage"));
const ProductPage    = lazy(() => import("@/pages/ProductPage"));
const SearchPage     = lazy(() => import("@/pages/SearchPage"));
const AboutPage      = lazy(() => import("@/pages/AboutPage"));
const ContactPage    = lazy(() => import("@/pages/ContactPage"));
const FAQPage        = lazy(() => import("@/pages/FAQPage"));
const BlogPage       = lazy(() => import("@/pages/BlogPage"));
const BlogPostPage   = lazy(() => import("@/pages/BlogPostPage"));
const QualityPage    = lazy(() => import("@/pages/QualityPage"));
const NotFoundPage   = lazy(() => import("@/pages/NotFoundPage"));
const QuickOrderPage = lazy(() => import("@/pages/QuickOrderPage"));
const PrivacyPolicyPage     = lazy(() => import("@/pages/PrivacyPolicyPage"));
const TermsOfServicePage    = lazy(() => import("@/pages/TermsOfServicePage"));
const ReturnPolicyPage      = lazy(() => import("@/pages/ReturnPolicyPage"));
const TrademarkDisclaimerPage = lazy(() => import("@/pages/TrademarkDisclaimerPage"));
const APIConsumersPage      = lazy(() => import("@/pages/APIConsumersPage"));


// Redirects guests and unauthenticated users away from protected pages
function ProtectedRoute() {
  const { user } = useAuth();
  if (!user || user.isGuest) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}

function PageLoader() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
      <div className="flex items-center gap-3 text-gray-400">
        <div className="w-5 h-5 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin" />
        <span className="text-sm">Loading…</span>
      </div>
    </div>
  );
}

function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <SupportWidget />
    </div>
  );
}

export default function App() {
  return (
        <RegionProvider>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{ classNames: { toast: "rounded-xl border border-gray-100 shadow-lg" } }}
          richColors
        />
        <Routes>
          <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="category/:slug" element={<CategoryPage />} />
          <Route path="product/:slug" element={<ProductPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="wishlist" element={<WishlistPage />} />
          </Route>
          <Route path="orders" element={<OrdersPage />} />
          <Route path="account" element={<AccountPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="lcd-buyback" element={<LcdBuybackPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="faq" element={<FAQPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<BlogPostPage />} />
          <Route path="quality" element={<QualityPage />} />
          <Route path="quick-order" element={<QuickOrderPage />} />
          <Route path="privacy" element={<PrivacyPolicyPage />} />
          <Route path="terms" element={<TermsOfServicePage />} />
          <Route path="return-policy" element={<ReturnPolicyPage />} />
          <Route path="trademark-disclaimer" element={<TrademarkDisclaimerPage />} />
          <Route path="api-consumers" element={<APIConsumersPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </AuthProvider>
    </RegionProvider>
  );
}