import { useSearchParams } from 'react-router-dom';
import { SORT_OPTIONS } from '../../constants';

const ProductFilters = ({ resultCount }) => {
  const [params, setParams] = useSearchParams();

  const sort   = params.get('sort')   || '';
  const minP   = params.get('minPrice') || '';
  const maxP   = params.get('maxPrice') || '';

  const set = (key, val) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (val) next.set(key, val); else next.delete(key);
      next.delete('page');
      return next;
    });
  };

  const clearAll = () => setParams({});

  const hasFilters = sort || minP || maxP;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Result count */}
      {resultCount != null && (
        <span className="text-sm text-[var(--color-text-muted)] mr-auto">
          {resultCount} {resultCount === 1 ? 'product' : 'products'} found
        </span>
      )}

      {/* Price range */}
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={minP}
          onChange={(e) => set('minPrice', e.target.value)}
          placeholder="Min price"
          min="0"
          className="w-24 rounded-[var(--radius-sm)] border border-[var(--color-border)] px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)]"
        />
        <span className="text-[var(--color-text-muted)] text-xs">–</span>
        <input
          type="number"
          value={maxP}
          onChange={(e) => set('maxPrice', e.target.value)}
          placeholder="Max price"
          min="0"
          className="w-24 rounded-[var(--radius-sm)] border border-[var(--color-border)] px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)]"
        />
      </div>

      {/* Sort */}
      <select
        value={sort}
        onChange={(e) => set('sort', e.target.value)}
        className="rounded-[var(--radius-sm)] border border-[var(--color-border)] px-3 py-2 text-xs bg-white text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)]"
      >
        <option value="">Sort by</option>
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      {hasFilters && (
        <button
          onClick={clearAll}
          className="text-xs text-[var(--color-brand)] hover:underline font-medium"
        >
          Clear all
        </button>
      )}
    </div>
  );
};

export default ProductFilters;
