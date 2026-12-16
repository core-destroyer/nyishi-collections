import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Heart, MessageCircle, RefreshCw, ShieldCheck, Star, Truck } from 'lucide-react';
import { CATEGORIES, formatINR, getProductBySlug, relatedProducts, savingsPercent } from '../data/products';
import { CARE_TIP, whatsappLink } from '../data/site';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { NotFoundPage } from './NotFoundPage';
import { usePageMeta } from '../lib/usePageMeta';

export function PiecePage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [image, setImage] = useState('main');
  const [quantity, setQuantity] = useState(1);

  usePageMeta(product?.name || 'Piece', product?.description);

  useEffect(() => {
    setImage('main');
    setQuantity(1);
  }, [slug]);

  useEffect(() => {
    if (!product) return undefined;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: [product.image, product.secondaryImage].filter(Boolean),
      brand: { '@type': 'Brand', name: 'Nyishi Collections' },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: product.price,
        availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      },
    });
    document.head.appendChild(script);
    return () => script.remove();
  }, [product]);

  if (!product) {
    return <NotFoundPage heading="This piece is not in the cases" />;
  }

  const saved = isInWishlist(product.id);
  const discount = savingsPercent(product);
  const shown = image === 'secondary' && product.secondaryImage ? product.secondaryImage : product.image;
  const related = relatedProducts(product);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <p className="text-xs uppercase tracking-[0.18em] text-ink-700">
        <Link to="/collection" className="hover:text-gold-200">Collection</Link>
        <span className="px-2">/</span>
        <Link to={`/collection?category=${product.category}`} className="hover:text-gold-200">
          {CATEGORIES.find((item) => item.id === product.category)?.name || 'Piece'}
        </Link>
      </p>

      <div className="mt-6 grid items-start gap-10 lg:grid-cols-2">
        <div>
          <div className="plate case overflow-hidden">
            <img key={shown} src={shown} alt={product.name} className="photo-swap h-[36vh] w-full object-cover sm:h-auto sm:aspect-square" />
          </div>
          {product.secondaryImage && (
            <div className="mt-3 flex gap-3">
              {[product.image, product.secondaryImage].map((src, index) => {
                const key = index === 0 ? 'main' : 'secondary';
                const selected = image === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setImage(key)}
                    className={`h-20 w-20 overflow-hidden border ${selected ? 'border-gold-200' : 'border-gold-400/30'}`}
                    aria-label={index === 0 ? 'Show the first photograph' : 'Show the second photograph'}
                    aria-pressed={selected}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <p className="eyebrow">{product.tag || 'Dokra'}</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">{product.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <p className="font-serif text-4xl">{formatINR(product.price)}</p>
            {discount > 0 && (
              <p className="text-sm text-ink-700 line-through">{formatINR(product.originalPrice)}</p>
            )}
            <p className="inline-flex items-center gap-1 text-sm text-ink-700">
              <Star size={14} className="text-gold-200" fill="currentColor" />
              {product.rating}
              <span>({product.reviews})</span>
            </p>
          </div>
          <p className="mt-2 text-xs uppercase tracking-[0.16em] text-gold-200">
            {product.inStock ? 'Ready to dispatch' : 'Sold out'} · Inclusive of taxes
          </p>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink-700">{product.description}</p>

          <dl className="mt-6 divide-y divide-gold-400/20 border border-gold-400/25 text-sm">
            {[
              ['Material', product.material],
              ['Craft', product.craft],
              ['Origin', product.origin],
              ['Weight', product.weight],
              ['Care', CARE_TIP],
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[7rem_1fr] gap-3 px-4 py-3">
                <dt className="text-ink-700">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex border border-gold-400/40">
              <button type="button" className="px-3 py-3" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button>
              <span className="px-3 py-3 text-sm">{quantity}</span>
              <button type="button" className="px-3 py-3" aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)}>+</button>
            </div>
            <button type="button" className="btn-line" disabled={!product.inStock} onClick={() => addToCart(product, quantity)}>
              Add to bag
            </button>
            <button
              type="button"
              className={`border p-3 ${saved ? 'border-gold-200 text-gold-200' : 'border-gold-400/40'}`}
              aria-pressed={saved}
              aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              onClick={() => toggleWishlist(product)}
            >
              <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>

          <button
            type="button"
            className="btn-gold mt-3 w-full sm:w-auto"
            disabled={!product.inStock}
            onClick={() => {
              addToCart(product, quantity, { open: false });
              navigate('/checkout');
            }}
          >
            Buy with Razorpay
          </button>

          <a
            href={whatsappLink(`Hello Nyishi Collections! I'm interested in ${product.name} (${formatINR(product.price)}).`)}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm text-ink-700 hover:text-gold-600"
          >
            <MessageCircle size={16} className="text-gold-200" />
            Enquire on WhatsApp
          </a>

          <ul className="mt-8 grid grid-cols-3 gap-3 border-t border-gold-400/20 pt-5 text-center text-[10px] uppercase tracking-[0.14em] text-ink-700">
            <li className="flex flex-col items-center gap-1"><ShieldCheck size={16} className="text-gold-200" /> Genuine brass</li>
            <li className="flex flex-col items-center gap-1"><Truck size={16} className="text-gold-200" /> Free over ₹1,999</li>
            <li className="flex flex-col items-center gap-1"><RefreshCw size={16} className="text-gold-200" /> 7-day return</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-gold-400/20 pt-12">
          <h2 className="font-serif text-4xl">Beside it in the case</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-3">
            {related.map((item, index) => (
              <ProductCard key={item.id} product={item} index={index} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
