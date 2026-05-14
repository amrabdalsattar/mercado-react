import { Link } from 'react-router-dom';
import { useAuthStore, useCartStore } from '../../store';

const Navbar = () => {
  const { user, isAuthenticated } = useAuthStore();
  const { items, openDrawer } = useCartStore();

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        {/* Brand */}
        <Link to="/" className="navbar-brand">
          Mercado
        </Link>

        {/* Search */}
        <div className="navbar-search hidden-mobile">
          <svg className="navbar-search-icon" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input type="text" placeholder="Search for products..." />
        </div>

        {/* Actions */}
        <div className="navbar-actions">
          <Link to="/products" className="navbar-link">Products</Link>

          <button onClick={openDrawer} className="navbar-cart-btn" aria-label="Cart">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartCount > 0 && <span className="navbar-cart-badge">{cartCount}</span>}
          </button>

          {isAuthenticated ? (
            <Link to="/profile" className="navbar-user">
              <div className="navbar-avatar">
                {user?.firstName?.[0] || 'U'}
              </div>
            </Link>
          ) : (
            <Link to="/login" className="navbar-link">Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
