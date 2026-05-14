import { useQuery, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { getSellerDashboard, requestPayout } from '../../api/seller';
import { formatCurrency, formatCompact } from '../../utils/formatCurrency';
import { getErrorMessage } from '../../utils/errorHandler';
import PageWrapper from '../../components/layout/PageWrapper';
import Button from '../../components/ui/Button';
import { getEntity } from '../../utils/apiResponse';

const StatCard = ({ label, value, icon, color = 'var(--color-brand)' }) => (
  <div className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] p-6 flex items-center gap-4">
    <div className="w-12 h-12 rounded-[var(--radius-md)] flex items-center justify-center text-2xl flex-shrink-0"
      style={{ background: `${color}15`, color }}>
      {icon}
    </div>
    <div>
      <p className="text-xs text-[var(--color-text-muted)] font-medium uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-black mt-0.5" style={{ fontFamily: 'var(--font-display)', color }}>
        {value}
      </p>
    </div>
  </div>
);

const DashboardSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-28 rounded-[var(--radius-lg)]" />)}
    </div>
    <div className="skeleton h-64 rounded-[var(--radius-lg)]" />
  </div>
);

const SellerDashboard = () => {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['seller-dashboard'],
    queryFn: getSellerDashboard,
  });

  const payoutMutation = useMutation({
    mutationFn: requestPayout,
    onSuccess: () => { toast.success('Payout requested!'); refetch(); },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const stats = getEntity(data, 'stats') ?? getEntity(data, 'dashboard') ?? getEntity(data, 'seller') ?? data;

  if (isLoading) return <PageWrapper title="Seller Dashboard"><DashboardSkeleton /></PageWrapper>;

  if (isError) {
    return (
      <PageWrapper title="Seller Dashboard">
        <div className="text-center py-12">
          <p className="text-[var(--color-error)] mb-4">Failed to load dashboard data.</p>
          <Button variant="primary" size="sm" onClick={() => refetch()}>Retry</Button>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper title="Seller Dashboard">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>Seller Dashboard</h1>
        <Button
          variant="primary"
          size="md"
          loading={payoutMutation.isPending}
          onClick={() => payoutMutation.mutate({ amount: stats?.pendingEarnings })}
        >
          Request Payout
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Earnings"    value={formatCurrency(stats?.totalEarnings ?? 0)}    icon="💰" color="var(--color-brand)" />
        <StatCard label="Pending Earnings"  value={formatCurrency(stats?.pendingEarnings ?? 0)}  icon="🕐" color="var(--color-warning)" />
        <StatCard label="Total Orders"      value={formatCompact(stats?.totalOrders ?? 0)}        icon="📦" color="var(--color-info)" />
        <StatCard label="Total Products"    value={formatCompact(stats?.totalProducts ?? 0)}      icon="🛍️" color="var(--color-success)" />
      </div>

      {/* Recent orders table */}
      {stats?.recentOrders?.length > 0 && (
        <div className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] p-6">
          <h2 className="font-bold mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="text-left py-2 px-3 text-[var(--color-text-muted)] font-medium">Order ID</th>
                  <th className="text-left py-2 px-3 text-[var(--color-text-muted)] font-medium">Amount</th>
                  <th className="text-left py-2 px-3 text-[var(--color-text-muted)] font-medium">Status</th>
                  <th className="text-left py-2 px-3 text-[var(--color-text-muted)] font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentOrders.map((order) => (
                  <tr key={order._id} className="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-surface)]">
                    <td className="py-2.5 px-3 font-mono text-xs">#{order._id?.slice(-8).toUpperCase()}</td>
                    <td className="py-2.5 px-3 font-semibold">{formatCurrency(order.total ?? 0)}</td>
                    <td className="py-2.5 px-3 capitalize text-[var(--color-text-muted)]">{order.status}</td>
                    <td className="py-2.5 px-3 text-[var(--color-text-muted)]">{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </PageWrapper>
  );
};

export default SellerDashboard;
