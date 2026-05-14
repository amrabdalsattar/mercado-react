import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import EmptyState from '../ui/EmptyState';

/* ── Skeleton card ───────────────────────────────────────── */
const SkeletonCard = () => (
  <div className="bg-white rounded-[var(--radius-md)] shadow-[var(--shadow-card)] overflow-hidden">
    <div className="skeleton aspect-[4/3]" />
    <div className="p-4 space-y-3">
      <div className="skeleton h-3 w-1/3 rounded" />
      <div className="skeleton h-4 w-3/4 rounded" />
      <div className="skeleton h-4 w-1/2 rounded" />
      <div className="skeleton h-8 rounded-[var(--radius-md)] mt-2" />
    </div>
  </div>
);

/* ── Container animation ─────────────────────────────────── */
const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const ProductGrid = ({ products = [], isLoading = false, skeletonCount = 12, emptyTitle, emptyDescription, emptyAction, emptyActionLabel }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {[...Array(skeletonCount)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (!products.length) {
    return (
      <EmptyState
        icon="🔍"
        title={emptyTitle ?? 'No products found'}
        description={emptyDescription ?? 'Try adjusting your search or filters.'}
        action={emptyAction}
        actionLabel={emptyActionLabel ?? 'Clear Filters'}
      />
    );
  }

  return (
    <motion.div
      variants={gridVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
    >
      {products.map((product) => (
        <motion.div key={product._id} variants={cardVariants}>
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ProductGrid;
