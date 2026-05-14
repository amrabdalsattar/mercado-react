import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

const ProductCard = ({ product }) => {
  const { addToCart, isAdding } = useCart();
  const outOfStock = product.stock === 0;

  return (
    <motion.div layout className="product-card">
      <Link to={`/products/${product._id}`} className="product-card-img-wrapper">
        <div className="product-card-badges">
          {outOfStock && <Badge color="error">Out of Stock</Badge>}
          {product.stock > 0 && product.stock <= 5 && <Badge color="warning">Only {product.stock} left</Badge>}
        </div>
        
        {product.images?.[0] ? (
          <img src={product.images[0]} alt={product.name} className="product-card-img" loading="lazy" />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>📦</div>
        )}
      </Link>

      <div className="product-card-body">
        <div className="product-card-category">{product.category?.name || 'Uncategorized'}</div>
        <Link to={`/products/${product._id}`} className="product-card-title">
          {product.name}
        </Link>
        
        <div className="product-card-footer">
          <span className="product-card-price">{formatCurrency(product.price)}</span>
          <Button
            variant="primary"
            size="sm"
            onClick={() => addToCart({ productId: product._id, quantity: 1, product })}
            loading={isAdding}
            disabled={outOfStock}
          >
            {outOfStock ? 'Out' : 'Add'}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
