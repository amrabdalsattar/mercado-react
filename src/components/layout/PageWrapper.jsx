import { useEffect } from 'react';

/**
 * Consistent page wrapper: sets document title, adds padding, and a fade-in.
 */
const PageWrapper = ({ title, description, children, className = '' }) => {
  useEffect(() => {
    document.title = title ? `${title} — Mercado` : 'Mercado — Premium Marketplace';
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', description);
    }
  }, [title, description]);

  return (
    <main className={`min-h-screen py-8 ${className} page-enter`}>
      <div className="container">{children}</div>
    </main>
  );
};

export default PageWrapper;
