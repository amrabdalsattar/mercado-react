import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getOrders } from '../api/orders';
import { OrderCard } from '../components/order/OrderCard';
import PageWrapper from '../components/layout/PageWrapper';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import { getCollection } from '../utils/apiResponse';

const OrderSkeleton = () => (
  <div className="space-y-4">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="skeleton h-28 rounded-[var(--radius-md)]" />
    ))}
  </div>
);

const OrderHistory = () => {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['orders'],
    queryFn: getOrders,
  });

  const orders = getCollection(data, 'orders');

  return (
    <PageWrapper title="My Orders">
      <h1 className="text-2xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
        My Orders
      </h1>

      {isLoading ? (
        <OrderSkeleton />
      ) : isError ? (
        <div className="text-center py-12">
          <p className="text-[var(--color-error)] mb-4">Failed to load orders.</p>
          <Button variant="primary" size="sm" onClick={() => refetch()}>Retry</Button>
        </div>
      ) : orders.length === 0 ? (
        <EmptyState
          icon="📦"
          title="No orders yet"
          description="Place your first order and it will appear here."
          action={() => window.location.assign('/products')}
          actionLabel="Shop Now"
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {orders.map((order) => (
            <Link key={order._id} to={`/orders/${order._id}`}>
              <OrderCard order={order} />
            </Link>
          ))}
        </div>
      )}
    </PageWrapper>
  );
};

export default OrderHistory;
