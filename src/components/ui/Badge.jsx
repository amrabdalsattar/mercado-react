const Badge = ({ children, color = 'gray', className = '' }) => {
  return (
    <span className={`badge badge-${color} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
