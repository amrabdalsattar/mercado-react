import { useQuery } from '@tanstack/react-query';
import { getCategories } from '../../api/products';
import { getCollection } from '../../utils/apiResponse';

const Sidebar = ({ selectedCategory, onSelect }) => {
  const { data, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
    staleTime: 300000,
  });

  const categories = getCollection(data, 'categories');

  return (
    <aside className="sidebar">
      <h3 className="sidebar-title">Categories</h3>
      <ul className="sidebar-list">
        <li>
          <button
            className={`sidebar-link ${!selectedCategory ? 'active' : ''}`}
            onClick={() => onSelect('')}
          >
            All Products
          </button>
        </li>
        {isLoading
          ? [...Array(5)].map((_, i) => (
              <li key={i}><div className="skeleton" style={{ height: '32px', borderRadius: '4px', margin: '4px 0' }} /></li>
            ))
          : categories.map((cat) => (
              <li key={cat._id}>
                <button
                  className={`sidebar-link ${selectedCategory === cat.slug ? 'active' : ''}`}
                  onClick={() => onSelect(cat.slug)}
                >
                  {cat.name}
                </button>
              </li>
            ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
