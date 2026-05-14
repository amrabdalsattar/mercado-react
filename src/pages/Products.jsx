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

  const search   = searchParams.get('search')   || '';
  const category = searchParams.get('category') || '';
  const sort     = searchParams.get('sort')     || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';

  const queryParams = {
    ...(search    && { search }),
    ...(category  && { category }),
    ...(sort      && { sort }),
    ...(minPrice  && { minPrice }),
    ...(maxPrice  && { maxPrice }),
    page,
    limit: 12,
  };

  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: ['products', queryParams],
    queryFn: () => getProducts(queryParams),
    keepPreviousData: true,
  });

  const products   = data?.products ?? data?.data ?? [];
  const totalPages = data?.totalPages ?? 1;
  const totalCount = data?.total ?? products.length;

  const setCategory = (slug) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (slug) next.set('category', slug); else next.delete('category');
      next.delete('page');
      return next;
    });
  };

  return (
    <PageWrapper title="Products" description="Browse all products on Mercado.">
      <div className="mb-6">
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
          {search ? `Results for "${search}"` : 'All Products'}
        </h1>
      </div>

      <div className="flex gap-8">
        {/* Sidebar */}
        <div className="hidden lg:block w-52 flex-shrink-0">
          <Sidebar selectedCategory={category} onSelect={setCategory} />
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Filters bar */}
          <div className="mb-6">
            <ProductFilters resultCount={isLoading ? null : totalCount} />
          </div>

          {isError ? (
            <div className="rounded-[var(--radius-md)] bg-red-50 border border-red-200 p-8 text-center">
              <p className="text-[var(--color-error)] font-medium mb-4">Failed to load products.</p>
              <Button variant="primary" size="sm" onClick={() => window.location.reload()}>
                Retry
              </Button>
            </div>
          ) : (
            <div className={isFetching && !isLoading ? 'opacity-60 pointer-events-none transition-opacity' : ''}>
              <ProductGrid
                products={products}
                isLoading={isLoading}
                emptyAction={() => setSearchParams({})}
                emptyActionLabel="Clear filters"
              />
            </div>
          )}

          {/* Pagination */}
          {!isLoading && !isError && totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>
                ← Prev
              </Button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={[
                    'w-9 h-9 rounded-[var(--radius-sm)] text-sm font-medium transition-colors',
                    page === i + 1
                      ? 'bg-[var(--color-brand)] text-white'
                      : 'bg-white border border-[var(--color-border)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface)]',
                  ].join(' ')}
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
