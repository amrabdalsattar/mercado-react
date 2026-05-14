import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Button from '../ui/Button';

const ProductFilters = ({ resultCount }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = searchParams.get('sort') || '';
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');

  const handleSort = (e) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (e.target.value) next.set('sort', e.target.value); else next.delete('sort');
      next.delete('page');
      return next;
    });
  };

  const applyPrice = () => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (minPrice) next.set('minPrice', minPrice); else next.delete('minPrice');
      if (maxPrice) next.set('maxPrice', maxPrice); else next.delete('maxPrice');
      next.delete('page');
      return next;
    });
  };

  return (
    <div className="filters-bar">
      <div className="filters-result-count">
        {resultCount !== null && (
          <span>Showing <strong>{resultCount}</strong> results</span>
        )}
      </div>

      <div className="filters-actions">
        <select value={sort} onChange={handleSort} className="filters-select">
          <option value="">Recommended</option>
          <option value="newest">Newest Arrivals</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input
            type="number"
            placeholder="Min $"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="filters-input"
          />
          <span style={{ color: 'var(--color-text-muted)' }}>-</span>
          <input
            type="number"
            placeholder="Max $"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="filters-input"
          />
          <Button variant="secondary" size="sm" onClick={applyPrice}>Apply</Button>
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;
