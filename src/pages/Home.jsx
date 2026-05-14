import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { getFeatured, getCategories } from '../api/products';
import PageWrapper from '../components/layout/PageWrapper';
import ProductGrid from '../components/product/ProductGrid';
import Spinner from '../components/ui/Spinner';
import Button from '../components/ui/Button';

/* ── Hero Banner ──────────────────────────────────────────── */
const HeroBanner = () => (
  <section className="relative overflow-hidden rounded-[var(--radius-lg)] bg-gradient-to-br from-[#1A1A1A] via-[#2D1A0E] to-[#E8450A] min-h-[400px] md:min-h-[480px] flex items-center mb-10">
    {/* Decorative circles */}
    <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[var(--color-brand)] opacity-20 -translate-y-1/2 translate-x-1/4" />
    <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-orange-300 opacity-10 translate-y-1/2 -translate-x-1/4" />

    <div className="relative z-10 px-8 md:px-16 py-12 max-w-xl">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="inline-block text-xs font-semibold tracking-widest text-orange-300 uppercase mb-4"
      >
        New arrivals are here
      </motion.span>
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-4xl md:text-5xl font-black text-white leading-tight mb-4"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Discover. Shop. <br />
        <span className="text-orange-300">Love it.</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-gray-300 text-base mb-8 leading-relaxed"
      >
        Premium products from top sellers, curated just for you.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex gap-3"
      >
        <Link to="/products">
          <Button variant="primary" size="lg">Shop Now</Button>
        </Link>
        <Link to="/products?sort=popular">
          <Button
            variant="secondary"
            size="lg"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            Popular
          </Button>
        </Link>
      </motion.div>
    </div>
  </section>
);

/* ── Category Pills ──────────────────────────────────────── */
const CategoryPills = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
    staleTime: 1000 * 60 * 5,
  });

  const categories = data?.categories ?? [];

  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
        Shop by Category
      </h2>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
        {isLoading
          ? [...Array(6)].map((_, i) => (
              <div key={i} className="skeleton flex-shrink-0 h-10 w-28 rounded-full" />
            ))
          : categories.map((cat) => (
              <Link
                key={cat._id}
                to={`/products?category=${cat.slug}`}
                className="flex-shrink-0 px-5 py-2 rounded-full border border-[var(--color-border)] bg-white text-sm font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-brand)] hover:text-white hover:border-[var(--color-brand)] transition-all whitespace-nowrap"
              >
                {cat.name}
              </Link>
            ))}
      </div>
    </section>
  );
};

/* ── Featured Products ───────────────────────────────────── */
const FeaturedSection = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['products', 'featured'],
    queryFn: getFeatured,
    staleTime: 1000 * 60 * 2,
  });

  const products = data?.products ?? data?.data ?? [];

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
          Featured Products
        </h2>
        <Link to="/products" className="text-sm text-[var(--color-brand)] font-medium hover:underline">
          View all →
        </Link>
      </div>

      {isError ? (
        <div className="rounded-[var(--radius-md)] bg-red-50 border border-red-200 p-6 text-center text-sm text-[var(--color-error)]">
          Failed to load featured products. Please try again.
        </div>
      ) : (
        <ProductGrid products={products} isLoading={isLoading} skeletonCount={8} />
      )}
    </section>
  );
};

/* ── Page ────────────────────────────────────────────────── */
const Home = () => (
  <PageWrapper title="Home" description="Discover premium products on Mercado, your go-to marketplace.">
    <HeroBanner />
    <CategoryPills />
    <FeaturedSection />
  </PageWrapper>
);

export default Home;
