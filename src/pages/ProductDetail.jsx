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
import { getCollection, getEntity } from '../utils/apiResponse';

const DetailSkeleton = () => (
  <div className="product-detail-page animate-pulse">
    <div className="skeleton h-6 w-48 rounded" />
    <div className="product-detail-hero">
      <div className="skeleton aspect-square rounded-[var(--radius-lg)]" />
      <div className="space-y-4">
        <div className="skeleton h-5 w-1/3 rounded" />
        <div className="skeleton h-12 w-4/5 rounded" />
        <div className="skeleton h-6 w-1/4 rounded" />
        <div className="skeleton h-24 rounded" />
        <div className="skeleton h-40 rounded-[var(--radius-lg)]" />
      </div>
    </div>
    <div className="skeleton h-64 rounded-[var(--radius-lg)]" />
  </div>
);

const Stars = ({ rating, size = 'md' }) => {
  const sz = size === 'sm' ? 'w-3.5 h-3.5' : 'w-5 h-5';
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} className={`${sz} ${s <= Math.round(rating) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

const StarPicker = ({ value, onChange }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map((s) => (
      <button key={s} type="button" onClick={() => onChange(s)} className="p-0.5">
        <svg className={`w-6 h-6 ${s <= value ? 'text-amber-400' : 'text-gray-300'} hover:text-amber-400 transition-colors`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      </button>
    ))}
  </div>
);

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
      className="product-detail-review-form"
    >
      <h3 className="product-detail-review-form-title">Write a Review</h3>
      <div>
        <p className="product-detail-review-label">Your rating</p>
        <StarPicker value={rating} onChange={setRating} />
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your experience…"
        rows={4}
        required
        className="product-detail-review-input"
      />
      <Button type="submit" variant="primary" size="md" loading={mutation.isPending}>
        Submit Review
      </Button>
    </form>
  );
};

const ReviewsTab = ({ productId, isAuthenticated }) => {
  const { data, isLoading } = useQuery({
    queryKey: ['reviews', productId],
    queryFn: () => getReviews(productId),
  });
  const reviews = getCollection(data, 'reviews');

  return (
    <div>
      {isLoading ? (
        <div className="space-y-3 mt-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="skeleton h-16 rounded-[var(--radius-md)]" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <p className="product-detail-empty-copy">No reviews yet. Be the first!</p>
      ) : (
        <div className="product-detail-reviews-list">
          {reviews.map((r) => (
            <article key={r._id} className="product-detail-review-card">
              <div className="product-detail-review-head">
                <div className="product-detail-review-avatar">
                  {r.user?.firstName?.[0] ?? 'U'}
                </div>
                <div>
                  <p className="product-detail-review-name">{r.user?.firstName} {r.user?.lastName}</p>
                  <Stars rating={r.rating} size="sm" />
                </div>
                <span className="product-detail-review-date">
                  {new Date(r.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="product-detail-review-comment">{r.comment}</p>
            </article>
          ))}
        </div>
      )}

      {isAuthenticated && <ReviewForm productId={productId} />}
      {!isAuthenticated && (
        <p className="product-detail-empty-copy">
          <Link to="/login" className="product-detail-inline-link">Sign in</Link> to leave a review.
        </p>
      )}
    </div>
  );
};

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

  const product = getEntity(data, 'product');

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

  const images = product.images?.length ? product.images : (product.coverImage ? [product.coverImage] : []);
  const outOfStock = product.stock === 0;
  const savings = product.originalPrice && product.originalPrice > product.price
    ? product.originalPrice - product.price
    : null;

  const handleAddToCart = () => {
    addToCart({ productId: product._id, quantity: qty, product });
    openDrawer();
  };

  return (
    <PageWrapper title={product.name}>
      <div className="product-detail-page">
        <nav className="product-detail-breadcrumb">
          <Link to="/" className="product-detail-breadcrumb-link">Home</Link>
          <span>/</span>
          <Link to="/products" className="product-detail-breadcrumb-link">Products</Link>
          <span>/</span>
          <span className="product-detail-breadcrumb-current">{product.name}</span>
        </nav>

        <section className="product-detail-hero">
          <div className="product-detail-gallery-card">
            <div className="product-detail-gallery-stack">
              {product.category?.name && (
                <span className="product-detail-category-chip">{product.category.name}</span>
              )}
              {product.isFeatured && (
                <span className="product-detail-feature-chip">Featured Pick</span>
              )}
            </div>

            <motion.div
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="product-detail-stage"
            >
              {images[activeImage] ? (
                <img src={images[activeImage]} alt={product.name} className="product-detail-stage-image" />
              ) : (
                <div className="product-detail-stage-empty">📦</div>
              )}
            </motion.div>

            {images.length > 1 && (
              <div className="product-detail-thumbs">
                {images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`product-detail-thumb ${activeImage === i ? 'is-active' : ''}`}
                  >
                    <img src={img} alt="" className="product-detail-thumb-image" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="product-detail-info">
            <div className="product-detail-headline">
              <div>
                <p className="product-detail-eyebrow">Curated Product</p>
                <h1 className="product-detail-title">{product.name}</h1>
              </div>
              {product.seller?.name && (
                <div className="product-detail-seller-card">
                  <span className="product-detail-seller-label">Seller</span>
                  <strong>{product.seller.name}</strong>
                </div>
              )}
            </div>

            {product.rating != null && (
              <div className="product-detail-rating">
                <Stars rating={product.rating} />
                <span>{Number(product.rating).toFixed(1)}</span>
                <span className="product-detail-rating-count">({product.reviewCount ?? 0} reviews)</span>
              </div>
            )}

            <div className="product-detail-price-card">
              <div className="product-detail-price-block">
                <span className="product-detail-price">{formatCurrency(product.price)}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="product-detail-original-price">
                    {formatCurrency(product.originalPrice)}
                  </span>
                )}
              </div>
              {savings && (
                <span className="product-detail-savings">
                  Save {formatCurrency(savings)}
                </span>
              )}
            </div>

            <div className="product-detail-status-row">
              {outOfStock ? (
                <Badge color="error" className="product-detail-status-badge">Out of Stock</Badge>
              ) : product.stock <= 5 ? (
                <Badge color="warning" className="product-detail-status-badge">Only {product.stock} left!</Badge>
              ) : (
                <Badge color="success" className="product-detail-status-badge">In Stock</Badge>
              )}
              <span className="product-detail-stock-note">
                {outOfStock ? 'Restocking soon' : `${product.stock} units available`}
              </span>
            </div>

            <p className="product-detail-description">
              {product.description ?? 'No description available.'}
            </p>

            <div className="product-detail-purchase-card">
              <div className="product-detail-purchase-head">
                <div>
                  <p className="product-detail-purchase-eyebrow">Purchase Options</p>
                  <h2 className="product-detail-purchase-title">Ready to add this item?</h2>
                </div>
              </div>

              {!outOfStock ? (
                <div className="product-detail-purchase-controls">
                  <div className="product-detail-qty">
                    <span className="product-detail-qty-label">Quantity</span>
                    <div className="product-detail-qty-control">
                      <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="product-detail-qty-btn">−</button>
                      <span className="product-detail-qty-value">{qty}</span>
                      <button type="button" onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="product-detail-qty-btn">+</button>
                    </div>
                  </div>

                  <div className="product-detail-action-group">
                    <Button variant="primary" size="lg" onClick={handleAddToCart} loading={isAdding} className="product-detail-add-btn">
                      Add to Cart
                    </Button>
                    <p className="product-detail-action-note">
                      Fast cart sync for guests and signed-in shoppers.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="product-detail-soldout">
                  <p>This item is currently unavailable.</p>
                  <Button variant="secondary" size="lg" fullWidth disabled>
                    Out of Stock
                  </Button>
                </div>
              )}

              <div className="product-detail-meta-grid">
                <div className="product-detail-meta-item">
                  <span>Category</span>
                  <strong>{product.category?.name ?? 'General'}</strong>
                </div>
                <div className="product-detail-meta-item">
                  <span>Seller</span>
                  <strong>{product.seller?.name ?? 'Mercado partner'}</strong>
                </div>
                <div className="product-detail-meta-item">
                  <span>Delivery</span>
                  <strong>Fast dispatch</strong>
                </div>
                <div className="product-detail-meta-item">
                  <span>Support</span>
                  <strong>Protected checkout</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="product-detail-lower">
          <div className="product-detail-tabs">
            {['description', 'reviews'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`product-detail-tab ${activeTab === tab ? 'is-active' : ''}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="product-detail-tab-panel">
            {activeTab === 'description' && (
              <div className="product-detail-description-panel">
                <div className="product-detail-section-head">
                  <p className="product-detail-section-eyebrow">Product Overview</p>
                  <h2>Why shoppers pick this item</h2>
                </div>
                <p>{product.description ?? 'No description available.'}</p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="product-detail-reviews-panel">
                <div className="product-detail-section-head">
                  <p className="product-detail-section-eyebrow">Customer Reviews</p>
                  <h2>What buyers are saying</h2>
                </div>
                <ReviewsTab productId={id} isAuthenticated={isAuthenticated} />
              </div>
            )}
          </div>
        </section>
      </div>
    </PageWrapper>
  );
};

export default ProductDetail;
