import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getOrderById } from '../api/orders';
import { OrderTimeline } from '../components/order/OrderCard';
import { formatCurrency } from '../utils/formatCurrency';
import PageWrapper from '../components/layout/PageWrapper';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { ORDER_STATUSES } from '../constants';
import { getEntity } from '../utils/apiResponse';

const colorMap = {
  pending: 'warning', confirmed: 'info',
  shipped: 'gray', delivered: 'success', cancelled: 'error',
};

const OrderDetailSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="skeleton h-8 w-1/3 rounded" />
    <div className="skeleton h-40 rounded-[var(--radius-md)]" />
    <div className="skeleton h-60 rounded-[var(--radius-md)]" />
  </div>
);

const OrderDetail = () => {
  const { id } = useParams();
  const { data, isLoading, isError } = useQuery({
    queryKey: ['order', id],
    queryFn: () => getOrderById(id),
  });

  const order = getEntity(data, 'order');

  if (isLoading) return <PageWrapper title="Order"><OrderDetailSkeleton /></PageWrapper>;

  if (isError || !order) {
    return (
      <PageWrapper title="Order Not Found">
        <div className="text-center py-16">
          <p className="text-[var(--color-error)] mb-4">Order not found.</p>
          <Link to="/orders"><Button variant="primary">Back to Orders</Button></Link>
        </div>
      </PageWrapper>
    );
  }

  const statusInfo = ORDER_STATUSES[order.status] ?? {};

  return (
    <PageWrapper title={`Order #${order._id?.slice(-8).toUpperCase()}`}>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <Link to="/orders" className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-brand)]">← My Orders</Link>
          <h1 className="text-2xl font-bold mt-1" style={{ fontFamily: 'var(--font-display)' }}>
            Order #{order._id?.slice(-8).toUpperCase()}
          </h1>
          <p className="text-sm text-[var(--color-text-muted)]">{new Date(order.createdAt).toLocaleString()}</p>
        </div>
        <Badge color={colorMap[order.status] ?? 'gray'}>{statusInfo.label ?? order.status}</Badge>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] p-6">
            <h2 className="font-bold mb-4">Items</h2>
            {(order.items ?? []).map((item, i) => (
              <div key={i} className="flex gap-3 py-3 border-b border-[var(--color-border)] last:border-0">
                <div className="w-14 h-14 rounded-[var(--radius-sm)] bg-[var(--color-surface)] overflow-hidden flex-shrink-0">
                  {item.product?.images?.[0]
                    ? <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-2xl">📦</div>
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.product?.name ?? item.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">Qty: {item.quantity}</p>
                </div>
                <p className="text-sm font-semibold flex-shrink-0">
                  {formatCurrency((item.price ?? item.product?.price ?? 0) * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          {/* Shipping address */}
          {order.shippingAddress && (
            <div className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] p-6">
              <h2 className="font-bold mb-3">Shipping Address</h2>
              <p className="text-sm text-[var(--color-text-muted)]">
                {order.shippingAddress.firstName} {order.shippingAddress.lastName}<br />
                {order.shippingAddress.street}<br />
                {order.shippingAddress.city}, {order.shippingAddress.zip}<br />
                {order.shippingAddress.country}
              </p>
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Total */}
          <div className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] p-6">
            <h2 className="font-bold mb-4">Payment</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[var(--color-text-muted)]">
                <span>Method</span>
                <span className="capitalize">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between font-bold text-base border-t border-[var(--color-border)] pt-2 mt-2">
                <span>Total</span>
                <span className="text-[var(--color-brand)]">{formatCurrency(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] p-6">
            <h2 className="font-bold mb-4">Status Timeline</h2>
            <OrderTimeline status={order.status} timeline={order.timeline ?? []} />
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default OrderDetail;
