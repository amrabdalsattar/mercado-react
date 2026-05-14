import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCartStore } from '../../store';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

const StarRating = ({ rating = 0 }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => (
      <svg
        key={star}
        className={`w-3.5 h-3.5 ${star <= Math.round(rating) ? 'text-amber-400' : 'text-gray-200'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const ProductCard = ({ product }) => {
  const { openDrawer } = useCartStore();
  const { addToCart, isAdding } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart({ productId: product._id, quantity: 1, product });
    openDrawer();
  };

  const outOfStock = product.stock === 0;
  const discount = product.originalPrice && product.price < product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative bg-[var(--color-card)] rounded-[var(--radius-md)] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] overflow-hidden transition-shadow duration-300"
    >
      <Link to={`/products/${product._id}`} className="block">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-surface)]">
          {product.images?.[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl text-[var(--color-border)]">
              📦
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {outOfStock && <Badge color="error">Out of Stock</Badge>}
            {discount && !outOfStock && <Badge color="success">-{discount}%</Badge>}
          </div>
        </div>

        {/* Body */}
        <div className="p-4">
          <p className="text-xs text-[var(--color-text-muted)] mb-1 truncate">
            {product.category?.name ?? product.seller?.name ?? ''}
          </p>
          <h3 className="text-sm font-semibold text-[var(--color-text-primary)] line-clamp-2 leading-snug mb-2 group-hover:text-[var(--color-brand)] transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          {product.rating != null && (
            <div className="flex items-center gap-1.5 mb-3">
              <StarRating rating={product.rating} />
              <span className="text-xs text-[var(--color-text-muted)]">
                ({product.reviewCount ?? 0})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-[var(--color-brand)]">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-[var(--color-text-muted)] line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Quick Add */}
      <div className="px-4 pb-4">
        <Button
          variant="primary"
          size="sm"
          fullWidth
          disabled={outOfStock}
          loading={isAdding}
          onClick={handleAddToCart}
          aria-label={`Add ${product.name} to cart`}
        >
          {outOfStock ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </div>
    </motion.article>
  );
};

export default ProductCard;
