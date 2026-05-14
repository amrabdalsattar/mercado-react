import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getCategories } from '../../api/products';

const Sidebar = ({ selectedCategory, onSelect }) => {
  const { data, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
    staleTime: 1000 * 60 * 5,
  });

  const categories = data?.categories ?? [];

  return (
    <aside className="w-full">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-3">
        Categories
      </h3>

      {isLoading ? (
        <div className="space-y-2">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton h-8 rounded-[var(--radius-sm)]" />
          ))}
        </div>
      ) : (
        <ul className="space-y-0.5">
          <li>
            <button
              onClick={() => onSelect?.('')}
              className={[
                'w-full text-left px-3 py-2 rounded-[var(--radius-sm)] text-sm transition-colors',
                !selectedCategory
                  ? 'bg-[var(--color-brand-light)] text-[var(--color-brand)] font-semibold'
                  : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface)]',
              ].join(' ')}
            >
              All Products
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat._id}>
              <button
                onClick={() => onSelect?.(cat.slug)}
                className={[
                  'w-full text-left px-3 py-2 rounded-[var(--radius-sm)] text-sm transition-colors',
                  selectedCategory === cat.slug
                    ? 'bg-[var(--color-brand-light)] text-[var(--color-brand)] font-semibold'
                    : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface)]',
                ].join(' ')}
              >
                {cat.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
};

export default Sidebar;
