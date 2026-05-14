import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../../store';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';
import CartItem from './CartItem';
import Button from '../ui/Button';
import Spinner from '../ui/Spinner';
import EmptyState from '../ui/EmptyState';

const CartDrawer = () => {
  const { isOpen, closeDrawer } = useCartStore();
  const { items, subtotal, discount, isLoading } = useCart();
  const overlayRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') closeDrawer(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [closeDrawer]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const total = subtotal - (discount ?? 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            ref={overlayRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={closeDrawer}
          />

          {/* Drawer panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-white flex flex-col shadow-[var(--shadow-dropdown)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-border)]">
              <h2 className="text-lg font-bold font-[var(--font-display)]">
                Your Cart
                {items.length > 0 && (
                  <span className="ml-2 text-sm font-normal text-[var(--color-text-muted)]">
                    ({items.length} {items.length === 1 ? 'item' : 'items'})
                  </span>
                )}
              </h2>
              <button
                onClick={closeDrawer}
                className="p-2 rounded-full hover:bg-[var(--color-surface)] text-[var(--color-text-muted)] transition-colors"
                aria-label="Close cart"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6">
              {isLoading ? (
                <div className="flex items-center justify-center h-48">
                  <Spinner size="lg" />
                </div>
              ) : items.length === 0 ? (
                <EmptyState
                  icon="🛒"
                  title="Your cart is empty"
                  description="Add something from the shop to get started."
                  action={closeDrawer}
                  actionLabel="Continue Shopping"
                />
              ) : (
                <div>
                  {items.map((item) => (
                    <CartItem key={item._id ?? item.productId} item={item} />
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[var(--color-border)] space-y-4">
                {/* Subtotal */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm text-[var(--color-text-muted)]">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-[var(--color-success)]">
                      <span>Discount</span>
                      <span>-{formatCurrency(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-base text-[var(--color-text-primary)] pt-1">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <Link to="/checkout" onClick={closeDrawer}>
                    <Button variant="primary" size="lg" fullWidth>
                      Checkout
                    </Button>
                  </Link>
                  <Link to="/cart" onClick={closeDrawer}>
                    <Button variant="secondary" size="md" fullWidth>
                      View Full Cart
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
