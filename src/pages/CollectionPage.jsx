import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CATEGORIES, filterProducts } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { usePageMeta } from '../lib/usePageMeta';

const SORTS = [
  { id: 'popular', label: 'As curated' },
  { id: 'rating', label: 'Highest rated' },
  { id: 'price-low', label: 'Price, low to high' },
  { id: 'price-high', label: 'Price, high to low' },
];

export function CollectionPage() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'all';
  const query = params.get('q') || '';
  const sort = params.get('sort') || 'popular';
  const activeCategory = CATEGORIES.some((item) => item.id === category) ? category : 'all';
  const activeSort = SORTS.some((item) => item.id === sort) ? sort : 'popular';

  const products = useMemo(
    () => filterProducts({ category: activeCategory, query, sort: activeSort }),
    [activeCategory, query, activeSort]
  );

  const categoryName = CATEGORIES.find((item) => item.id === activeCategory)?.name || 'All collections';
  usePageMeta(categoryName, `Shop ${categoryName} from Nyishi Collections, hand-cast Dokra brass.`);

  function update(key, value, fallback) {
    const next = new URLSearchParams(params);
    if (!value || value === fallback) next.delete(key);
    else next.set(key, value);
    setParams(next);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <p className="eyebrow">The collection</p>
      <h1 className="mt-3 font-serif text-5xl sm:text-6xl">{categoryName}</h1>
      <div className="rule mt-5" />
      <p className="mt-4 text-sm text-ink-700">
        {products.length} {products.length === 1 ? 'piece' : 'pieces'}
        {query ? <> for “{query}”</> : null}
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((item) => {
          const selected = item.id === activeCategory;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => update('category', item.id, 'all')}
              className={`shrink-0 border px-4 py-2 text-[11px] uppercase tracking-[0.16em] ${
                selected ? 'border-gold-400 bg-gold-400 text-ink-950' : 'border-gold-400/30 text-ink-950'
              }`}
              aria-pressed={selected}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-end gap-3 text-xs text-ink-700">
        <label htmlFor="sort">Sort</label>
        <select
          id="sort"
          value={activeSort}
          onChange={(event) => update('sort', event.target.value, 'popular')}
          className="field w-48 py-2 text-xs"
        >
          {SORTS.map((item) => (
            <option key={item.id} value={item.id}>{item.label}</option>
          ))}
        </select>
      </div>

      {products.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 items-stretch gap-x-4 gap-y-12 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      ) : (
        <div className="mt-12 border border-gold-400/25 px-6 py-16 text-center">
          <h2 className="font-serif text-4xl">Nothing in this case</h2>
          <p className="mx-auto mt-3 max-w-sm text-sm text-ink-700">
            Try another word, or return to the full collection.
          </p>
          <Link to="/collection" className="btn-gold mt-6">View all pieces</Link>
        </div>
      )}
    </div>
  );
}
