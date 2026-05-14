import Badge from '../ui/Badge';
import { ORDER_STATUSES } from '../../constants';

const timelineIcons = {
  pending:   '🕐',
  confirmed: '✅',
  shipped:   '📦',
  delivered: '🏠',
  cancelled: '❌',
};

export const OrderTimeline = ({ status, timeline = [] }) => {
  const steps = ['pending', 'confirmed', 'shipped', 'delivered'];
  const currentIdx = steps.indexOf(status);
  const isCancelled = status === 'cancelled';

  return (
    <div className="mt-4">
      {isCancelled ? (
        <div className="flex items-center gap-2 p-3 bg-red-50 rounded-[var(--radius-md)] text-sm text-[var(--color-error)]">
          <span>❌</span>
          <span className="font-medium">This order was cancelled.</span>
        </div>
      ) : (
        <ol className="relative border-l-2 border-[var(--color-border)] ml-3 space-y-4">
          {steps.map((step, idx) => {
            const done    = idx <= currentIdx;
            const current = idx === currentIdx;
            const info    = ORDER_STATUSES[step] ?? {};
            return (
              <li key={step} className="ml-5">
                <span
                  className={[
                    'absolute -left-[9px] w-4 h-4 rounded-full border-2 border-white',
                    done ? 'bg-[var(--color-brand)]' : 'bg-[var(--color-border)]',
                  ].join(' ')}
                />
                <p className={`text-sm font-medium ${done ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-muted)]'}`}>
                  {timelineIcons[step]} {info.label}
                  {current && (
                    <span className="ml-2 text-xs font-normal text-[var(--color-brand)]">← Current</span>
                  )}
                </p>
              </li>
            );
          })}
        </ol>
      )}

      {/* Raw timeline events if provided */}
      {timeline.length > 0 && (
        <div className="mt-4 space-y-2">
          {timeline.map((event, i) => (
            <div key={i} className="flex gap-3 text-sm">
              <span className="text-[var(--color-text-muted)] flex-shrink-0">
                {new Date(event.timestamp).toLocaleString()}
              </span>
              <span className="text-[var(--color-text-primary)]">{event.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const OrderCard = ({ order }) => {
  const statusInfo = ORDER_STATUSES[order.status] ?? {};
  const colorMap = {
    pending:   'warning',
    confirmed: 'info',
    shipped:   'gray',
    delivered: 'success',
    cancelled: 'error',
  };

  return (
    <div className="bg-[var(--color-card)] rounded-[var(--radius-md)] shadow-[var(--shadow-card)] p-5 hover:shadow-[var(--shadow-card-hover)] transition-shadow">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <p className="text-xs text-[var(--color-text-muted)]">Order #{order._id?.slice(-8).toUpperCase()}</p>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
            {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>
        <Badge color={colorMap[order.status] ?? 'gray'}>{statusInfo.label ?? order.status}</Badge>
      </div>

      <p className="text-sm text-[var(--color-text-muted)] mb-3">
        {order.items?.length ?? 0} {order.items?.length === 1 ? 'item' : 'items'}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-base font-bold text-[var(--color-text-primary)]">
          {new Intl.NumberFormat('en-EG', { style: 'currency', currency: 'EGP' }).format(order.total ?? 0)}
        </span>
      </div>
    </div>
  );
};
