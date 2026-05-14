import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore, useCartStore } from '../../store';
import Button from '../ui/Button';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/products?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex-1 max-w-lg mx-4 hidden md:flex">
      <div className="relative w-full">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products…"
          className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 pr-12 text-sm text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)] focus:border-[var(--color-brand)] transition-all"
        />
        <button
          type="submit"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-brand)] transition-colors"
          aria-label="Search"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>
    </form>
  );
};

const CartButton = () => {
  const { itemCount, openDrawer } = useCartStore();

  return (
    <button
      onClick={openDrawer}
      className="relative p-2.5 rounded-[var(--radius-md)] hover:bg-[var(--color-surface)] text-[var(--color-text-primary)] transition-colors"
      aria-label={`Cart (${itemCount} items)`}
    >
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
      <AnimatePresence>
        {itemCount > 0 && (
          <motion.span
            key={itemCount}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute -top-1 -right-1 min-w-[1.25rem] h-5 bg-[var(--color-brand)] text-white text-xs font-bold rounded-full flex items-center justify-center px-1"
          >
            {itemCount > 99 ? '99+' : itemCount}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
};

const UserMenu = () => {
  const { isAuthenticated, user, logout } = useAuthStore();
  const [open, setOpen] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="flex items-center gap-2">
        <Link to="/login">
          <Button variant="ghost" size="sm">Sign in</Button>
        </Link>
        <Link to="/register" className="hidden sm:block">
          <Button variant="primary" size="sm">Get started</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-2 p-1.5 rounded-[var(--radius-md)] hover:bg-[var(--color-surface)] transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-[var(--color-brand)] text-white flex items-center justify-center text-sm font-semibold">
          {user?.firstName?.[0]?.toUpperCase() ?? 'U'}
        </div>
        <svg className="w-4 h-4 text-[var(--color-text-muted)] hidden sm:block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full mt-2 w-52 bg-white rounded-[var(--radius-md)] shadow-[var(--shadow-dropdown)] border border-[var(--color-border)] z-40 overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-[var(--color-border)]">
                <p className="text-sm font-semibold text-[var(--color-text-primary)] truncate">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-[var(--color-text-muted)] truncate">{user?.email}</p>
              </div>
              {[
                { to: '/profile',           label: 'My Profile' },
                { to: '/orders',            label: 'My Orders' },
                { to: '/seller/dashboard',  label: 'Seller Dashboard' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 text-sm text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-[var(--color-border)]">
                <button
                  onClick={() => { setOpen(false); logout(); }}
                  className="w-full text-left px-4 py-2.5 text-sm text-[var(--color-error)] hover:bg-red-50 transition-colors"
                >
                  Sign out
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      className={[
        'sticky top-0 z-40 bg-white transition-shadow duration-200',
        scrolled ? 'shadow-[var(--shadow-card)]' : 'border-b border-[var(--color-border)]',
      ].join(' ')}
    >
      <div className="container flex items-center gap-3 h-16">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
          <span className="text-2xl font-black font-[var(--font-display)] text-[var(--color-brand)]">
            Mercado
          </span>
        </Link>

        <SearchBar />

        <div className="flex items-center gap-1 ml-auto">
          <CartButton />
          <UserMenu />

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-[var(--radius-md)] hover:bg-[var(--color-surface)] ml-1"
            onClick={() => setMobileMenuOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-[var(--color-border)] bg-white"
          >
            <div className="container py-3 flex flex-col gap-1">
              {/* Mobile search */}
              <form
                className="flex mb-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const q = e.target.querySelector('input').value.trim();
                  if (q) { window.location.href = `/products?search=${encodeURIComponent(q)}`; }
                  setMobileMenuOpen(false);
                }}
              >
                <input
                  placeholder="Search…"
                  className="flex-1 rounded-[var(--radius-md)] border border-[var(--color-border)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)]"
                />
                <button type="submit" className="ml-2 px-4 py-2 bg-[var(--color-brand)] text-white rounded-[var(--radius-md)] text-sm font-medium">Go</button>
              </form>
              {['/products', '/orders', '/profile'].map((path) => (
                <NavLink
                  key={path}
                  to={path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-[var(--radius-sm)] text-sm font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] capitalize"
                >
                  {path.replace('/', '')}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
