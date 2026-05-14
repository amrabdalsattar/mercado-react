import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { formatCurrency } from '../utils/formatCurrency';
import PageWrapper from '../components/layout/PageWrapper';
import CartItem from '../components/cart/CartItem';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';

const Cart = () => {
  const { items, subtotal, discount, isLoading } = useCart();
  const total = subtotal - (discount ?? 0);

  return (
    <PageWrapper title="Your Cart">
      <h1 className="text-2xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
        Shopping Cart
      </h1>

      {isLoading ? (
        <div className="flex justify-center py-20"><Spinner size="xl" /></div>
      ) : items.length === 0 ? (
        <EmptyState
          icon="🛒"
          title="Your cart is empty"
          description="You haven't added anything yet."
          action={() => window.location.assign('/products')}
          actionLabel="Start Shopping"
        />
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] p-6">
            <h2 className="font-semibold mb-4 text-[var(--color-text-muted)] text-sm uppercase tracking-wider">
              {items.length} {items.length === 1 ? 'Item' : 'Items'}
            </h2>
            {items.map((item) => (
              <CartItem key={item._id ?? item.productId} item={item} />
            ))}
          </div>

          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] p-6 sticky top-24">
              <h2 className="font-bold text-lg mb-5" style={{ fontFamily: 'var(--font-display)' }}>
                Order Summary
              </h2>
              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-text-muted)]">Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-[var(--color-success)]">
                    <span>Discount</span>
                    <span>−{formatCurrency(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-text-muted)]">Shipping</span>
                  <span className="text-[var(--color-success)]">Free</span>
                </div>
                <div className="border-t border-[var(--color-border)] pt-3 flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span className="text-[var(--color-brand)]">{formatCurrency(total)}</span>
                </div>
              </div>
              <Link to="/checkout">
                <Button variant="primary" size="lg" fullWidth>Proceed to Checkout</Button>
              </Link>
              <Link to="/products" className="block mt-3">
                <Button variant="secondary" size="md" fullWidth>Continue Shopping</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </PageWrapper>
  );
};

export default Cart;
