import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BrandMark } from './BrandMark';

const LINKS = [
  { to: '/collection', label: 'Collection' },
  { to: '/collection?category=necklaces', label: 'Necklaces' },
  { to: '/collection?category=earrings', label: 'Earrings' },
  { to: '/collection?category=bangles', label: 'Bangles' },
  { to: '/collection?category=dokra-art', label: 'Art' },
  { to: '/story', label: 'The Craft' },
  { to: '/policies', label: 'Care & policies' },
];

function linkActive(to, location) {
  const url = new URL(to, 'http://nyishi.local');
  if (url.pathname !== location.pathname) return false;
  const wanted = url.searchParams.get('category');
  const current = new URLSearchParams(location.search).get('category');
  if (wanted) return wanted === current;
  if (url.pathname === '/collection') return !current;
  return true;
}

export function Header() {
  const { totalCartCount, wishlist, setIsCartOpen } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [slim, setSlim] = useState(false);

  useEffect(() => {
    const onScroll = () => setSlim(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQuery(location.pathname === '/collection' ? params.get('q') || '' : '');
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  useEffect(() => {
    function onKey(event) {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      setSearchOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function pushQuery(value) {
    const next = new URLSearchParams(location.pathname === '/collection' ? location.search : '');
    if (value.trim()) next.set('q', value.trim());
    else next.delete('q');
    navigate(
      { pathname: '/collection', search: next.toString() },
      { replace: location.pathname === '/collection' }
    );
  }

  function onSearchChange(value) {
    setQuery(value);
    if (location.pathname === '/collection') pushQuery(value);
  }

  function onSearchSubmit(event) {
    event.preventDefault();
    pushQuery(query);
    setSearchOpen(false);
  }

  function toggleMenu() {
    setSearchOpen(false);
    setMenuOpen((open) => !open);
  }

  function toggleSearch() {
    setMenuOpen(false);
    setSearchOpen((open) => !open);
  }

  return (
    <header className={`site-header sticky top-0 border-b border-gold-400/25 bg-paper ${slim ? 'is-slim' : ''}`}>
      <div className="marquee border-b border-gold-400/15 py-2 text-[10px] tracking-[0.22em] uppercase text-ink-700">
        <p className="sr-only">Code NYISHI10 for 10% off. Free shipping above ₹1,999. Hand-cast Dokra brass.</p>
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <span key={copy} className="px-3">
              Code <span className="text-gold-200">NYISHI10</span> for 10% off
              <span className="px-3 text-gold-400">·</span>
              Free shipping above ₹1,999
              <span className="px-3 text-gold-400">·</span>
              Hand-cast Dokra brass
              <span className="px-3 text-gold-400">·</span>
              Lost-wax, not stamped
              <span className="px-3 text-gold-400">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="brand-row mx-auto flex h-20 min-w-0 max-w-7xl items-center gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8">
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-gold-400/40 text-ink-950"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={toggleMenu}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <BrandMark className="h-12 sm:h-14" />

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-ink-950"
            aria-label={searchOpen ? 'Close search' : 'Search'}
            aria-expanded={searchOpen}
            onClick={toggleSearch}
          >
            {searchOpen ? <X size={18} /> : <Search size={18} />}
          </button>

          <Link to="/wishlist" className="relative inline-flex h-11 w-11 items-center justify-center text-ink-950" aria-label="Wishlist">
            <Heart size={18} />
            {wishlist.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center bg-gold-400 text-[10px] font-semibold text-ink-950">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex h-11 items-center gap-2 border border-gold-400/50 px-3 text-[11px] uppercase tracking-[0.18em] text-ink-950"
            aria-label="Open bag"
          >
            <ShoppingBag size={16} />
            <span className="hidden sm:inline">Bag</span>
            {totalCartCount > 0 && (
              <span key={totalCartCount} className="count-pop flex h-5 w-5 items-center justify-center bg-gold-400 text-[11px] font-semibold text-ink-950">
                {totalCartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {searchOpen && (
        <form onSubmit={onSearchSubmit} className="search-sheet border-t border-gold-400/20 px-4 py-4 sm:px-6" role="search">
          <label htmlFor="site-search" className="sr-only">Search the collection</label>
          <input
            id="site-search"
            value={query}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search hasuli, earrings, art"
            className="field w-full text-base"
            autoFocus
          />
        </form>
      )}

      {menuOpen && (
        <nav className="menu-screen" aria-label="Primary">
          <p className="eyebrow">The house</p>
          <div className="mt-6 flex max-w-xl flex-col">
            {LINKS.map((link, index) => {
              const active = linkActive(link.to, location);
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  style={{ animationDelay: `${index * 60}ms` }}
                  className={`menu-item border-b border-gold-400/20 py-3 font-serif text-4xl sm:text-5xl ${active ? 'text-gold-200' : 'text-ink-950'}`}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
