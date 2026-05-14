import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import EmptyState from '../ui/EmptyState';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const ProductGrid = ({ products, isLoading, skeletonCount = 8, emptyAction, emptyActionLabel }) => {
  if (isLoading) {
    return (
      <div className="product-grid">
        {[...Array(skeletonCount)].map((_, i) => (
          <div key={i} className="skeleton" style={{ height: '320px', borderRadius: 'var(--radius-lg)' }} />
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <EmptyState
        icon="🔍"
        title="No products found"
        description="We couldn't find any products matching your criteria."
        action={emptyAction}
        actionLabel={emptyActionLabel}
      />
    );
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="product-grid">
      {products.map((product) => (
        <motion.div key={product._id} variants={item}>
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ProductGrid;
