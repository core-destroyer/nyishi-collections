import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProductById } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { usePageMeta } from '../lib/usePageMeta';

export function WishlistPage() {
  const { wishlist } = useCart();
  usePageMeta('Wishlist', 'Pieces saved from Nyishi Collections.');
  const pieces = wishlist.map((item) => getProductById(item.id) || item).filter((item) => item.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <p className="eyebrow">Saved</p>
      <h1 className="mt-3 font-serif text-5xl">Wishlist</h1>
      <div className="rule mt-5" />
      {pieces.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 items-stretch gap-x-4 gap-y-12 lg:grid-cols-4">
          {pieces.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      ) : (
        <div className="mt-12 max-w-md">
          <p className="text-ink-700">Nothing is saved yet. Mark a heart on a piece and it will wait here, in this browser.</p>
          <Link to="/collection" className="btn-gold mt-8">Browse the collection</Link>
        </div>
      )}
    </div>
  );
}
