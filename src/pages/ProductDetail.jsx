import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { getProductById } from '../api/products';
import { getReviews, submitReview } from '../api/reviews';
import { useCartStore } from '../store';
import { useCart } from '../hooks/useCart';
import { useAuthStore } from '../store';
import { formatCurrency } from '../utils/formatCurrency';
import { getErrorMessage } from '../utils/errorHandler';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Spinner from '../components/ui/Spinner';

/* ── Skeleton ──────────────────────────────────────────── */
const DetailSkeleton = () => (
  <div className="grid md:grid-cols-2 gap-10 animate-pulse">
    <div className="skeleton aspect-square rounded-[var(--radius-lg)]" />
    <div className="space-y-4">
      <div className="skeleton h-5 w-1/3 rounded" />
      <div className="skeleton h-8 w-3/4 rounded" />
      <div className="skeleton h-6 w-1/4 rounded" />
      <div className="skeleton h-20 rounded" />
      <div className="skeleton h-12 rounded-[var(--radius-md)]" />
    </div>
  </div>
);

/* ── Star Rating Display ─────────────────────────────────── */
const Stars = ({ rating, size = 'md' }) => {
  const sz = size === 'sm' ? 'w-3.5 h-3.5' : 'w-5 h-5';
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map((s) => (
        <svg key={s} className={`${sz} ${s <= Math.round(rating) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

/* ── Interactive Star Picker ──────────────────────────────── */
const StarPicker = ({ value, onChange }) => (
  <div className="flex gap-1">
    {[1,2,3,4,5].map((s) => (
      <button key={s} type="button" onClick={() => onChange(s)} className="p-0.5">
        <svg className={`w-6 h-6 ${s <= value ? 'text-amber-400' : 'text-gray-300'} hover:text-amber-400 transition-colors`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      </button>
    ))}
  </div>
);

/* ── Review Form ─────────────────────────────────────────── */
const ReviewForm = ({ productId }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: submitReview,
    onSuccess: () => {
      toast.success('Review submitted!');
      setComment('');
      setRating(5);
      queryClient.invalidateQueries({ queryKey: ['reviews', productId] });
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); mutation.mutate({ productId, rating, comment }); }}
      className="bg-[var(--color-surface)] rounded-[var(--radius-md)] p-5 space-y-4 mt-6"
    >
      <h3 className="font-semibold">Write a Review</h3>
      <div>
        <p className="text-sm text-[var(--color-text-muted)] mb-1.5">Your rating</p>
        <StarPicker value={rating} onChange={setRating} />
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your experience…"
        rows={3}
        required
        className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)] resize-none"
      />
      <Button type="submit" variant="primary" size="md" loading={mutation.isPending}>
        Submit Review
      </Button>
    </form>
  );
};

/* ── Reviews Tab ─────────────────────────────────────────── */
const ReviewsTab = ({ productId, isAuthenticated }) => {
  const { data, isLoading } = useQuery({
    queryKey: ['reviews', productId],
    queryFn: () => getReviews(productId),
  });
  const reviews = data?.reviews ?? data?.data ?? [];

  return (
    <div>
      {isLoading ? (
        <div className="space-y-3 mt-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="skeleton h-16 rounded-[var(--radius-md)]" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <p className="text-sm text-[var(--color-text-muted)] mt-4">No reviews yet. Be the first!</p>
      ) : (
        <div className="space-y-4 mt-4">
          {reviews.map((r) => (
            <div key={r._id} className="border-b border-[var(--color-border)] pb-4 last:border-0">
              <div className="flex items-center gap-3 mb-1.5">
                <div className="w-8 h-8 rounded-full bg-[var(--color-brand)] text-white text-xs font-bold flex items-center justify-center">
                  {r.user?.firstName?.[0] ?? 'U'}
                </div>
                <div>
                  <p className="text-sm font-medium">{r.user?.firstName} {r.user?.lastName}</p>
                  <Stars rating={r.rating} size="sm" />
                </div>
                <span className="ml-auto text-xs text-[var(--color-text-muted)]">
                  {new Date(r.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-[var(--color-text-muted)] pl-11">{r.comment}</p>
            </div>
          ))}
        </div>
      )}

      {isAuthenticated && <ReviewForm productId={productId} />}
      {!isAuthenticated && (
        <p className="text-sm text-[var(--color-text-muted)] mt-4">
          <Link to="/login" className="text-[var(--color-brand)] hover:underline">Sign in</Link> to leave a review.
        </p>
      )}
    </div>
  );
};

/* ── Page ────────────────────────────────────────────────── */
const ProductDetail = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('description');
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const { openDrawer } = useCartStore();
  const { addToCart, isAdding } = useCart();
  const { isAuthenticated } = useAuthStore();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductById(id),
  });

  const product = data?.product ?? data?.data ?? data;

  if (isLoading) {
    return (
      <PageWrapper title="Product">
        <DetailSkeleton />
      </PageWrapper>
    );
  }

  if (isError || !product) {
    return (
      <PageWrapper title="Not Found">
        <div className="text-center py-20">
          <p className="text-[var(--color-error)] text-lg font-medium mb-4">Product not found.</p>
          <Link to="/products"><Button variant="primary">Back to Products</Button></Link>
        </div>
      </PageWrapper>
    );
  }

  const images = product.images ?? [];
  const outOfStock = product.stock === 0;

  const handleAddToCart = () => {
    addToCart({ productId: product._id, quantity: qty, product });
    openDrawer();
  };

  return (
    <PageWrapper title={product.name}>
      {/* Breadcrumb */}
      <nav className="flex gap-2 text-xs text-[var(--color-text-muted)] mb-6">
        <Link to="/" className="hover:text-[var(--color-brand)]">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-[var(--color-brand)]">Products</Link>
        <span>/</span>
        <span className="text-[var(--color-text-primary)] truncate max-w-[200px]">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10 mb-12">
        {/* Gallery */}
        <div>
          <motion.div
            key={activeImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-square rounded-[var(--radius-lg)] overflow-hidden bg-[var(--color-surface)] mb-3"
          >
            {images[activeImage] ? (
              <img src={images[activeImage]} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl">📦</div>
            )}
          </motion.div>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={[
                    'flex-shrink-0 w-16 h-16 rounded-[var(--radius-sm)] overflow-hidden border-2 transition-all',
                    activeImage === i ? 'border-[var(--color-brand)]' : 'border-[var(--color-border)]',
                  ].join(' ')}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          {product.category?.name && (
            <p className="text-xs font-semibold text-[var(--color-brand)] uppercase tracking-wider mb-2">
              {product.category.name}
            </p>
          )}

          <h1 className="text-2xl md:text-3xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            {product.name}
          </h1>

          {/* Rating */}
          {product.rating != null && (
            <div className="flex items-center gap-2 mb-4">
              <Stars rating={product.rating} />
              <span className="text-sm text-[var(--color-text-muted)]">({product.reviewCount ?? 0} reviews)</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-3xl font-black text-[var(--color-brand)]">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-base text-[var(--color-text-muted)] line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Stock */}
          <div className="mb-5">
            {outOfStock ? (
              <Badge color="error">Out of Stock</Badge>
            ) : product.stock <= 5 ? (
              <Badge color="warning">Only {product.stock} left!</Badge>
            ) : (
              <Badge color="success">In Stock</Badge>
            )}
          </div>

          {/* Seller */}
          {product.seller?.name && (
            <p className="text-sm text-[var(--color-text-muted)] mb-6">
              Sold by <span className="font-medium text-[var(--color-text-primary)]">{product.seller.name}</span>
            </p>
          )}

          {/* Qty + Add to cart */}
          {!outOfStock && (
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center rounded-[var(--radius-md)] border border-[var(--color-border)]">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-lg hover:bg-[var(--color-surface)] rounded-l-[var(--radius-md)] transition-colors"
                >−</button>
                <span className="w-10 text-center font-medium text-sm">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  className="w-10 h-10 flex items-center justify-center text-lg hover:bg-[var(--color-surface)] rounded-r-[var(--radius-md)] transition-colors"
                >+</button>
              </div>
              <Button variant="primary" size="lg" onClick={handleAddToCart} loading={isAdding} className="flex-1">
                Add to Cart
              </Button>
            </div>
          )}

          {outOfStock && (
            <Button variant="secondary" size="lg" fullWidth disabled>
              Out of Stock
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-[var(--color-border)] mb-6">
        <div className="flex gap-6">
          {['description', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={[
                'pb-3 text-sm font-medium capitalize border-b-2 transition-colors -mb-px',
                activeTab === tab
                  ? 'border-[var(--color-brand)] text-[var(--color-brand)]'
                  : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]',
              ].join(' ')}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'description' && (
        <div className="prose max-w-none text-sm text-[var(--color-text-muted)] leading-relaxed">
          {product.description ?? 'No description available.'}
        </div>
      )}
      {activeTab === 'reviews' && (
        <ReviewsTab productId={id} isAuthenticated={isAuthenticated} />
      )}
    </PageWrapper>
  );
};

export default ProductDetail;
