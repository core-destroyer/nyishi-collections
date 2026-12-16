import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, CATEGORIES, formatINR } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { DokraStory } from '../components/DokraStory';
import { Reveal } from '../components/Reveal';
import { usePageMeta } from '../lib/usePageMeta';

export function HomePage() {
  usePageMeta(
    '',
    'Nyishi Collections — handcrafted Dokra brass jewellery and tribal art, cast by the lost-wax method.'
  );
  const featured = PRODUCTS[0];
  const cases = PRODUCTS.slice(0, 4);

  return (
    <>
      <section className="hero-stage relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <p className="hero-kicker eyebrow">Authentic tribal Dokra</p>
            <h1 className="mt-4 font-serif text-5xl leading-[0.92] text-ink-950 sm:text-7xl">
              <span className="mask-line">
                <span className="mask-line-inner" style={{ animationDelay: '0.18s' }}>Wear 4,000 years of</span>
              </span>
              <span className="mask-line">
                <span className="mask-line-inner gold-shimmer italic" style={{ animationDelay: '0.48s' }}>timeless heritage</span>
              </span>
            </h1>
            <div className="rule rule-draw mt-6" />
            <p className="hero-copy mt-6 max-w-xl text-base leading-relaxed text-ink-700 sm:text-lg">
              Each Nyishi piece is hand-cast in brass by the lost-wax method. No two are identical. The curve still carries the artisan’s hand.
            </p>
            <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/collection" className="btn-gold">
                Enter the collection <ArrowRight size={14} />
              </Link>
              <Link to="/story" className="btn-line">The Dokra story</Link>
            </div>
            <dl className="hero-facts mt-10 grid grid-cols-3 gap-3 border-t border-gold-400/20 pt-6 text-[10px] uppercase tracking-[0.12em] text-ink-700 sm:text-[11px]">
              <div className="min-w-0">
                <dt className="text-ink-950">Lost-wax</dt>
                <dd className="mt-1 normal-case tracking-normal">Cast, not stamped</dd>
              </div>
              <div className="min-w-0">
                <dt className="text-ink-950">Fair trade</dt>
                <dd className="mt-1 normal-case tracking-normal">Artisan guilds</dd>
              </div>
              <div className="min-w-0">
                <dt className="text-ink-950">Checkout</dt>
                <dd className="mt-1 normal-case tracking-normal">Razorpay demo</dd>
              </div>
            </dl>
          </div>

          <div className="hero-panel lg:col-span-5">
            <div
              className="hero-tilt"
              onMouseMove={(event) => {
                if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                const box = event.currentTarget.getBoundingClientRect();
                const x = (event.clientX - box.left) / box.width - 0.5;
                const y = (event.clientY - box.top) / box.height - 0.5;
                event.currentTarget.style.transform = `perspective(1000px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.transform = '';
              }}
            >
              <Link to={`/piece/${featured.slug}`} className="hero-slit plate case group relative block overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.name}
                  className="kenburns aspect-[4/5] w-full object-cover"
                />
                <span className="hero-gleam" aria-hidden="true" />
                <div className="hero-caption absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-paper via-paper/90 to-transparent p-6">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold-200">{featured.tag}</p>
                  <h2 className="mt-1 font-serif text-3xl">{featured.name}</h2>
                  <p className="mt-2 font-serif text-2xl text-gold-200">{formatINR(featured.price)}</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-gold-400/20">
        <div className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.filter((category) => category.id !== 'all').map((category) => (
            <Link
              key={category.id}
              to={`/collection?category=${category.id}`}
              className="room border-b border-gold-400/20 px-6 py-8 sm:border-r"
            >
              <p className="eyebrow">Room</p>
              <h2 className="mt-2 font-serif text-3xl">{category.name}</h2>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">In the cases</p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Lit for a closer look</h2>
              <div className="rule mt-5" />
            </div>
            <Link to="/collection" className="hidden text-xs uppercase tracking-[0.2em] text-gold-200 sm:inline">
              All pieces
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 items-stretch gap-x-4 gap-y-10 lg:grid-cols-4">
          {cases.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      <DokraStory compact />
    </>
  );
}
