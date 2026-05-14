import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../../store';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';
import CartItem from './CartItem';
import Button from '../ui/Button';
import EmptyState from '../ui/EmptyState';
import Spinner from '../ui/Spinner';

const CartDrawer = () => {
  const { isDrawerOpen, closeDrawer } = useCartStore();
  const { items, subtotal, discount, isLoading } = useCart();

  const total = subtotal - (discount ?? 0);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="cart-drawer-overlay"
            onClick={closeDrawer}
          />
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="cart-drawer"
          >
            <div className="cart-drawer-header">
              <h2 className="cart-drawer-title">Your Cart</h2>
              <button onClick={closeDrawer} className="cart-drawer-close">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="cart-drawer-body">
              {isLoading ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem 0' }}>
                  <Spinner size="lg" />
                </div>
              ) : items.length === 0 ? (
                <EmptyState
                  icon="🛒"
                  title="Your cart is empty"
                  action={closeDrawer}
                  actionLabel="Continue Shopping"
                />
              ) : (
                items.map((item) => (
                  <CartItem key={item._id ?? item.productId} item={item} />
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="cart-drawer-footer">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 700, fontSize: '1.125rem' }}>
                  <span>Subtotal</span>
                  <span style={{ color: 'var(--color-brand)' }}>{formatCurrency(total)}</span>
                </div>
                <Link to="/cart" onClick={closeDrawer} style={{ display: 'block', marginBottom: '0.5rem' }}>
                  <Button variant="secondary" fullWidth>View Cart</Button>
                </Link>
                <Link to="/checkout" onClick={closeDrawer} style={{ display: 'block' }}>
                  <Button variant="primary" fullWidth>Checkout</Button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
