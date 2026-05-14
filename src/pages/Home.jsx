import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { getFeatured, getCategories } from '../api/products';
import PageWrapper from '../components/layout/PageWrapper';
import ProductGrid from '../components/product/ProductGrid';
import Button from '../components/ui/Button';

const HeroBanner = () => (
  <section className="hero">
    <div className="hero-deco-1" />
    <div className="hero-deco-2" />
    <div className="hero-content">
      <motion.span
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="hero-subtitle"
      >
        New arrivals are here
      </motion.span>
      <motion.h1
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="hero-title"
      >
        Discover. Shop. <br /><span>Love it.</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="hero-desc"
      >
        Premium products from top sellers, curated just for you.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="hero-actions"
      >
        <Link to="/products"><Button variant="primary" size="lg">Shop Now</Button></Link>
        <Link to="/products?sort=popular"><Button variant="secondary" size="lg" style={{ borderColor: 'rgba(255,255,255,0.2)', color: '#fff' }}>Popular</Button></Link>
      </motion.div>
    </div>
  </section>
);

const CategoryPills = () => {
  const { data, isLoading } = useQuery({ queryKey: ['categories'], queryFn: getCategories, staleTime: 300000 });
  const categories = data?.categories ?? data?.data?.categories ?? data?.data ?? [];

  return (
    <section className="category-section">
      <h2 className="section-title">Shop by Category</h2>
      <div className="category-list">
        {isLoading
          ? [...Array(6)].map((_, i) => <div key={i} className="skeleton" style={{ height: '40px', width: '110px', borderRadius: '99px' }} />)
          : categories.map((cat) => (
              <Link key={cat._id} to={`/products?category=${cat.slug}`} className="category-pill">
                {cat.name}
              </Link>
            ))}
      </div>
    </section>
  );
};

const FeaturedSection = () => {
  const { data, isLoading, isError } = useQuery({ queryKey: ['products', 'featured'], queryFn: getFeatured, staleTime: 120000 });
  const products = data?.products ?? data?.data?.products ?? data?.data ?? [];

  return (
    <section>
      <div className="section-title">
        <h2>Featured Products</h2>
        <Link to="/products" className="section-link">View all →</Link>
      </div>
      {isError ? (
        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-error)' }}>Failed to load products.</div>
      ) : (
        <ProductGrid products={products} isLoading={isLoading} skeletonCount={8} />
      )}
    </section>
  );
};

const Home = () => (
  <PageWrapper title="Home">
    <HeroBanner />
    <CategoryPills />
    <FeaturedSection />
  </PageWrapper>
);

export default Home;
