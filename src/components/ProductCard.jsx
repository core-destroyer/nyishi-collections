import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR, savingsPercent } from '../data/products';

export function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const saved = isInWishlist(product.id);
  const discount = savingsPercent(product);
  const [heartPulse, setHeartPulse] = useState(false);

  return (
    <article className="card-lift flex h-full min-w-0 flex-col">
      <div
        className="plate case photo-in relative overflow-hidden"
        style={{ animationDelay: `${Math.min(index, 7) * 80}ms` }}
      >
        <Link to={`/piece/${product.slug}`} className="block aspect-square overflow-hidden sm:aspect-[4/5]">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </Link>
        {product.tag && (
          <p className="absolute left-3 top-3 bg-paper/90 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-gold-200">
            {product.tag}
          </p>
        )}
        {discount > 0 && (
          <p className="absolute right-3 top-3 bg-gold-400 px-2 py-1 text-[10px] font-semibold text-ink-950">
            −{discount}%
          </p>
        )}
        <button
          type="button"
          onClick={() => {
            toggleWishlist(product);
            setHeartPulse(true);
          }}
          className="absolute bottom-3 right-3 bg-paper p-2 text-ink-950"
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          aria-pressed={saved}
        >
          <Heart
            size={16}
            className={heartPulse ? 'heart-on' : ''}
            onAnimationEnd={() => setHeartPulse(false)}
            fill={saved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="line-clamp-2 text-[10px] uppercase tracking-[0.16em] text-gold-200">{product.craft}</p>
        <h3 className="mt-1 line-clamp-2 font-serif text-xl leading-tight text-ink-950">
          <Link to={`/piece/${product.slug}`} className="hover:text-gold-200">{product.name}</Link>
        </h3>
        <p className="mt-2 flex items-center gap-1 text-xs text-ink-700">
          <Star size={12} className="text-gold-200" fill="currentColor" />
          <span>{product.rating}</span>
          <span aria-hidden="true">·</span>
          <span>{product.reviews} notes</span>
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-gold-400/20 pt-3">
          <p>
            <span className="font-serif text-2xl text-ink-950">{formatINR(product.price)}</span>
            {product.originalPrice > product.price && (
              <span className="ml-2 text-xs text-ink-700 line-through">{formatINR(product.originalPrice)}</span>
            )}
          </p>
          <button
            type="button"
            onClick={() => addToCart(product)}
            disabled={!product.inStock}
            className="inline-flex items-center gap-1 border border-gold-400/40 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-ink-950 hover:border-gold-200 disabled:opacity-40"
          >
            <ShoppingBag size={14} />
            {product.inStock ? 'Add' : 'Sold out'}
          </button>
        </div>
      </div>
    </article>
  );
}
