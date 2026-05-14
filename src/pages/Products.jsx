import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../api/products';
import PageWrapper from '../components/layout/PageWrapper';
import ProductGrid from '../components/product/ProductGrid';
import ProductFilters from '../components/product/ProductFilters';
import Sidebar from '../components/layout/Sidebar';
import { usePagination } from '../hooks/usePagination';
import Button from '../components/ui/Button';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { page, setPage } = usePagination();

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';

  const queryParams = {
    ...(search && { search }),
    ...(category && { category }),
    ...(sort && { sort }),
    ...(minPrice && { minPrice }),
    ...(maxPrice && { maxPrice }),
    page,
    limit: 12,
  };

  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: ['products', queryParams],
    queryFn: () => getProducts(queryParams),
    keepPreviousData: true,
  });

  const products = data?.products ?? data?.data?.products ?? data?.data ?? [];
  const totalPages = data?.totalPages ?? data?.meta?.totalPages ?? data?.data?.totalPages ?? data?.data?.meta?.totalPages ?? 1;
  const totalCount = data?.total ?? data?.meta?.total ?? data?.data?.total ?? data?.data?.meta?.total ?? products.length;

  const setCategory = (slug) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (slug) next.set('category', slug); else next.delete('category');
      next.delete('page');
      return next;
    });
  };

  return (
    <PageWrapper title="Products">
      <h1 className="page-title">
        {search ? `Results for "${search}"` : 'All Products'}
      </h1>

      <div className="products-layout">
        <div className="products-sidebar">
          <Sidebar selectedCategory={category} onSelect={setCategory} />
        </div>

        <div className="products-main">
          <ProductFilters resultCount={isLoading ? null : totalCount} />

          {isError ? (
            <div className="error-box">
              <p style={{ fontWeight: 500, marginBottom: '1rem' }}>Failed to load products.</p>
              <Button variant="primary" size="sm" onClick={() => window.location.reload()}>Retry</Button>
            </div>
          ) : (
            <div style={{ opacity: isFetching && !isLoading ? 0.6 : 1, transition: 'opacity 0.2s' }}>
              <ProductGrid
                products={products}
                isLoading={isLoading}
                emptyAction={() => setSearchParams({})}
                emptyActionLabel="Clear filters"
              />
            </div>
          )}

          {!isLoading && !isError && totalPages > 1 && (
            <div className="pagination">
              <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>
                ← Prev
              </Button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`pagination-btn ${page === i + 1 ? 'active' : ''}`}
                >
                  {i + 1}
                </button>
              ))}
              <Button variant="secondary" size="sm" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
                Next →
              </Button>
            </div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
};

export default Products;
