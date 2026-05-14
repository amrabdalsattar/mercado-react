import { formatCurrency } from '../../utils/formatCurrency';
import { useCart } from '../../hooks/useCart';

const CartItem = ({ item }) => {
  const { updateCartItem, removeFromCart, isUpdating } = useCart();
  const product = item.product || {};
  const maxQty = product.stock ?? 99;

  const handleUpdate = (newQty) => {
    if (newQty < 1 || newQty > maxQty) return;
    updateCartItem({ productId: item.productId, quantity: newQty });
  };

  return (
    <div className="cart-item">
      <div className="cart-item-img-wrapper">
        {product.images?.[0] ? (
          <img src={product.images[0]} alt={product.name} className="cart-item-img" />
        ) : (
          <span style={{ fontSize: '1.5rem' }}>📦</span>
        )}
      </div>

      <div className="cart-item-info">
        <h4 className="cart-item-title">{product.name || 'Product'}</h4>
        <div className="cart-item-price">{formatCurrency(item.price)}</div>

        <div className="cart-item-actions">
          <div className="qty-stepper">
            <button 
              onClick={() => handleUpdate(item.quantity - 1)}
              disabled={isUpdating || item.quantity <= 1}
            >−</button>
            <span>{item.quantity}</span>
            <button 
              onClick={() => handleUpdate(item.quantity + 1)}
              disabled={isUpdating || item.quantity >= maxQty}
            >+</button>
          </div>
          
          <button 
            onClick={() => removeFromCart(item.productId)}
            disabled={isUpdating}
            className="btn-remove"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
