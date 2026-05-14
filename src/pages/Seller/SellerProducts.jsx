import { useQuery } from '@tanstack/react-query';
import { getSellerProducts } from '../../api/seller';
import { formatCurrency } from '../../utils/formatCurrency';
import PageWrapper from '../../components/layout/PageWrapper';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { getCollection } from '../../utils/apiResponse';

const SkeletonRow = () => (
  <tr className="border-b border-[var(--color-border)]">
    {[...Array(5)].map((_, i) => (
      <td key={i} className="py-3 px-4"><div className="skeleton h-4 rounded" /></td>
    ))}
  </tr>
);

const SellerProducts = () => {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['seller-products'],
    queryFn: getSellerProducts,
  });

  const products = getCollection(data, 'products');

  return (
    <PageWrapper title="My Listings">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>My Listings</h1>
      </div>

      <div className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] overflow-hidden">
        {isError ? (
          <div className="text-center p-12">
            <p className="text-[var(--color-error)] mb-4">Failed to load products.</p>
            <Button variant="primary" size="sm" onClick={() => refetch()}>Retry</Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[var(--color-surface)]">
                <tr>
                  <th className="text-left py-3 px-4 text-[var(--color-text-muted)] font-medium text-xs uppercase tracking-wider">Product</th>
                  <th className="text-left py-3 px-4 text-[var(--color-text-muted)] font-medium text-xs uppercase tracking-wider">Category</th>
                  <th className="text-left py-3 px-4 text-[var(--color-text-muted)] font-medium text-xs uppercase tracking-wider">Price</th>
                  <th className="text-left py-3 px-4 text-[var(--color-text-muted)] font-medium text-xs uppercase tracking-wider">Stock</th>
                  <th className="text-left py-3 px-4 text-[var(--color-text-muted)] font-medium text-xs uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {isLoading
                  ? [...Array(6)].map((_, i) => <SkeletonRow key={i} />)
                  : products.length === 0
                    ? (
                      <tr><td colSpan={5}>
                        <EmptyState icon="🛍️" title="No products yet" description="Your listings will appear here." />
                      </td></tr>
                    )
                    : products.map((p) => (
                      <tr key={p._id} className="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-surface)] transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-[var(--color-surface)] overflow-hidden flex-shrink-0">
                              {p.images?.[0]
                                ? <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                                : <div className="w-full h-full flex items-center justify-center text-lg">📦</div>
                              }
                            </div>
                            <span className="font-medium truncate max-w-[180px]">{p.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[var(--color-text-muted)]">{p.category?.name ?? '—'}</td>
                        <td className="py-3 px-4 font-semibold text-[var(--color-brand)]">{formatCurrency(p.price)}</td>
                        <td className="py-3 px-4">{p.stock ?? 0}</td>
                        <td className="py-3 px-4">
                          <Badge color={p.stock > 0 ? 'success' : 'error'}>
                            {p.stock > 0 ? 'Active' : 'Out of Stock'}
                          </Badge>
                        </td>
                      </tr>
                    ))
                }
              </tbody>
            </table>
          </div>
        )}
      </div>
    </PageWrapper>
  );
};

export default SellerProducts;
