import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-grid">
      <div>
        <Link to="/" className="footer-brand">Mercado</Link>
        <p className="footer-desc">
          Your premium destination for the best products, delivered directly to your door.
        </p>
      </div>

      <div>
        <h4 className="footer-title">Shop</h4>
        <ul className="footer-list">
          <li><Link to="/products" className="footer-link">All Products</Link></li>
          <li><Link to="/products?category=electronics" className="footer-link">Electronics</Link></li>
          <li><Link to="/products?category=fashion" className="footer-link">Fashion</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="footer-title">Account</h4>
        <ul className="footer-list">
          <li><Link to="/profile" className="footer-link">My Profile</Link></li>
          <li><Link to="/orders" className="footer-link">Order History</Link></li>
          <li><Link to="/seller" className="footer-link">Seller Dashboard</Link></li>
        </ul>
      </div>
    </div>
    
    <div className="container">
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Mercado. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
