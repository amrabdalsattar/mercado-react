const sizeMap = {
  sm: 'h-4 w-4 border-2',
  md: 'h-6 w-6 border-2',
  lg: 'h-10 w-10 border-[3px]',
  xl: 'h-16 w-16 border-4',
};

const Spinner = ({ size = 'md', color = 'var(--color-brand)', className = '' }) => (
  <span
    role="status"
    aria-label="Loading"
    className={[
      'inline-block animate-spin rounded-full',
      sizeMap[size],
      className,
    ].join(' ')}
    style={{
      borderColor: `${color}33`,
      borderTopColor: color,
    }}
  />
);

export default Spinner;
