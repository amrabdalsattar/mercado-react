import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-[var(--color-text-primary)] text-white mt-20">
    <div className="container py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
      {/* Brand */}
      <div className="col-span-2 md:col-span-1">
        <span className="text-2xl font-black font-[var(--font-display)] text-[var(--color-brand)]">
          Mercado
        </span>
        <p className="mt-3 text-sm text-gray-400 leading-relaxed max-w-[200px]">
          A premium marketplace for the products you love.
        </p>
      </div>

      {/* Shop */}
      <div>
        <h4 className="text-sm font-semibold mb-4 text-gray-200">Shop</h4>
        <ul className="space-y-2.5">
          {[
            { to: '/products', label: 'All Products' },
            { to: '/products?sort=newest', label: 'New Arrivals' },
            { to: '/products?sort=popular', label: 'Popular' },
          ].map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="text-sm text-gray-400 hover:text-white transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Account */}
      <div>
        <h4 className="text-sm font-semibold mb-4 text-gray-200">Account</h4>
        <ul className="space-y-2.5">
          {[
            { to: '/login',   label: 'Sign In' },
            { to: '/register',label: 'Register' },
            { to: '/orders',  label: 'My Orders' },
            { to: '/profile', label: 'My Profile' },
          ].map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="text-sm text-gray-400 hover:text-white transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Sell */}
      <div>
        <h4 className="text-sm font-semibold mb-4 text-gray-200">Sell</h4>
        <ul className="space-y-2.5">
          {[
            { to: '/seller/dashboard', label: 'Seller Dashboard' },
            { to: '/seller/products',  label: 'My Listings' },
          ].map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="text-sm text-gray-400 hover:text-white transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs text-gray-500">© {new Date().getFullYear()} Mercado. All rights reserved.</p>
        <p className="text-xs text-gray-500">Built with ❤️</p>
      </div>
    </div>
  </footer>
);

export default Footer;
