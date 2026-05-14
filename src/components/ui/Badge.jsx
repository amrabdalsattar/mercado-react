const colorMap = {
  brand:   'bg-[var(--color-brand-light)] text-[var(--color-brand)]',
  success: 'bg-green-50 text-[var(--color-success)]',
  error:   'bg-red-50 text-[var(--color-error)]',
  warning: 'bg-amber-50 text-[var(--color-warning)]',
  info:    'bg-blue-50 text-[var(--color-info)]',
  gray:    'bg-gray-100 text-[var(--color-text-muted)]',
};

const Badge = ({ children, color = 'brand', className = '' }) => (
  <span
    className={[
      'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold',
      colorMap[color] ?? colorMap.gray,
      className,
    ].join(' ')}
  >
    {children}
  </span>
);

export default Badge;
