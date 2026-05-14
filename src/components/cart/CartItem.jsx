import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';
import { useCart } from '../../hooks/useCart';

const CartItem = ({ item }) => {
  const { updateItem, removeItem } = useCart();

  const product  = item.product ?? {};
  const qty      = item.quantity ?? 1;
  const price    = product.price ?? item.price ?? 0;
  const imageUrl = product.images?.[0];

  const changeQty = (delta) => {
    const next = qty + delta;
    if (next < 1) return;
    updateItem({ productId: product._id ?? item.productId, quantity: next });
  };

  return (
    <div className="flex gap-3 py-4 border-b border-[var(--color-border)] last:border-0">
      {/* Thumbnail */}
      <Link to={`/products/${product._id}`} className="flex-shrink-0">
        <div className="w-16 h-16 rounded-[var(--radius-sm)] bg-[var(--color-surface)] overflow-hidden">
          {imageUrl ? (
            <img src={imageUrl} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-2xl">📦</div>
          )}
        </div>
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <Link to={`/products/${product._id}`}>
          <p className="text-sm font-medium text-[var(--color-text-primary)] truncate hover:text-[var(--color-brand)] transition-colors">
            {product.name ?? item.name}
          </p>
        </Link>
        <p className="text-sm font-bold text-[var(--color-brand)] mt-0.5">
          {formatCurrency(price)}
        </p>

        {/* Qty controls */}
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center rounded-[var(--radius-sm)] border border-[var(--color-border)] overflow-hidden">
            <button
              onClick={() => changeQty(-1)}
              className="w-7 h-7 flex items-center justify-center text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] text-lg transition-colors"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-8 text-center text-sm font-medium">{qty}</span>
            <button
              onClick={() => changeQty(1)}
              className="w-7 h-7 flex items-center justify-center text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] text-lg transition-colors"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            onClick={() => removeItem(item._id ?? item.productId)}
            className="ml-auto text-xs text-[var(--color-text-muted)] hover:text-[var(--color-error)] transition-colors"
            aria-label="Remove item"
          >
            Remove
          </button>
        </div>
      </div>

      {/* Line total */}
      <div className="flex-shrink-0 text-right">
        <p className="text-sm font-semibold text-[var(--color-text-primary)]">
          {formatCurrency(price * qty)}
        </p>
      </div>
    </div>
  );
};

export default CartItem;
