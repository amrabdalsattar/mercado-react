import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PrivateRoute, PublicOnlyRoute } from './RouteGuards';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import CartDrawer from '../components/cart/CartDrawer';
import Spinner from '../components/ui/Spinner';
import { Toaster } from 'react-hot-toast';

/* ── Lazy-loaded pages ─────────────────────────────────── */
const Home           = lazy(() => import('../pages/Home'));
const Products       = lazy(() => import('../pages/Products'));
const ProductDetail  = lazy(() => import('../pages/ProductDetail'));
const Cart           = lazy(() => import('../pages/Cart'));
const Checkout       = lazy(() => import('../pages/Checkout'));
const OrderHistory   = lazy(() => import('../pages/OrderHistory'));
const OrderDetail    = lazy(() => import('../pages/OrderDetail'));
const Profile        = lazy(() => import('../pages/Profile'));
const Login          = lazy(() => import('../pages/Auth/Login'));
const Register       = lazy(() => import('../pages/Auth/Register'));
const ForgotPassword = lazy(() => import('../pages/Auth/ForgotPassword'));
const ResetPassword  = lazy(() => import('../pages/Auth/ResetPassword'));
const SellerDashboard = lazy(() => import('../pages/Seller/SellerDashboard'));
const SellerProducts  = lazy(() => import('../pages/Seller/SellerProducts'));

const PageLoader = () => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
    <Spinner size="lg" />
  </div>
);

const AppRouter = () => (
  <BrowserRouter>
    <Navbar />
    <CartDrawer />
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          fontFamily: 'var(--font-body)',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-dropdown)',
          fontSize: '0.875rem',
        },
        success: { iconTheme: { primary: 'var(--color-success)', secondary: '#fff' } },
        error:   { iconTheme: { primary: 'var(--color-error)',   secondary: '#fff' } },
      }}
    />

    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* ── Public ─────────────────────────────────────── */}
        <Route path="/"              element={<Home />} />
        <Route path="/products"      element={<Products />} />
        <Route path="/products/:id"  element={<ProductDetail />} />
        <Route path="/cart"          element={<Cart />} />

        {/* ── Public-only (redirect if authed) ───────────── */}
        <Route element={<PublicOnlyRoute />}>
          <Route path="/login"           element={<Login />} />
          <Route path="/register"        element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password"  element={<ResetPassword />} />
        </Route>

        {/* ── Protected ──────────────────────────────────── */}
        <Route element={<PrivateRoute />}>
          <Route path="/checkout"       element={<Checkout />} />
          <Route path="/orders"         element={<OrderHistory />} />
          <Route path="/orders/:id"     element={<OrderDetail />} />
          <Route path="/profile"        element={<Profile />} />
          <Route path="/seller/dashboard" element={<SellerDashboard />} />
          <Route path="/seller/products"  element={<SellerProducts />} />
        </Route>

        {/* ── 404 ────────────────────────────────────────── */}
        <Route path="*" element={
          <div style={{ textAlign: 'center', padding: '6rem 1rem' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', color: 'var(--color-brand)' }}>404</h1>
            <p style={{ color: 'var(--color-text-muted)', marginTop: '1rem' }}>Page not found.</p>
          </div>
        } />
      </Routes>
    </Suspense>

    <Footer />
  </BrowserRouter>
);

export default AppRouter;
