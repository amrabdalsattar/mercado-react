import Button from './Button';

const EmptyState = ({
  icon,
  title = 'Nothing here yet',
  description,
  action,
  actionLabel,
}) => (
  <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
    {icon && (
      <div className="w-20 h-20 mb-6 rounded-full bg-[var(--color-brand-light)] flex items-center justify-center text-[var(--color-brand)] text-4xl">
        {icon}
      </div>
    )}
    <h3 className="text-xl font-semibold font-[var(--font-display)] text-[var(--color-text-primary)] mb-2">
      {title}
    </h3>
    {description && (
      <p className="text-sm text-[var(--color-text-muted)] max-w-xs mb-6">{description}</p>
    )}
    {action && actionLabel && (
      <Button variant="primary" onClick={action}>{actionLabel}</Button>
    )}
  </div>
);

export default EmptyState;
