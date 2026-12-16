import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BrandMark } from './BrandMark';

const LINKS = [
  { to: '/collection', label: 'Collection', end: true },
  { to: '/collection?category=necklaces', label: 'Necklaces' },
  { to: '/collection?category=earrings', label: 'Earrings' },
  { to: '/collection?category=bangles', label: 'Bangles' },
  { to: '/collection?category=dokra-art', label: 'Art' },
  { to: '/story', label: 'The Craft' },
];

function navClass(isActive) {
  return `gold-link text-[11px] tracking-[0.22em] uppercase ${isActive ? 'is-active text-gold-200' : 'text-cream-100'}`;
}

export function Header() {
  const { totalCartCount, wishlist, setIsCartOpen } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQuery(location.pathname === '/collection' ? params.get('q') || '' : '');
    setMenuOpen(false);
  }, [location.pathname, location.search]);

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

  return (
    <header className="sticky top-0 z-40 border-b border-gold-400/25 bg-ink-950/90 backdrop-blur-md">
      <div className="border-b border-gold-400/15 px-4 py-2 text-center text-[10px] tracking-[0.22em] uppercase text-cream-300">
        Code <span className="text-gold-200">NYISHI10</span> for 10% off
        <span className="hidden sm:inline"> · Free shipping above ₹1,999</span>
      </div>

      <div className="mx-auto flex h-[5.5rem] min-w-0 max-w-7xl items-center gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <button
          type="button"
          className="p-2 text-cream-100 lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <BrandMark className="h-14 sm:h-16" />

        <nav className="ml-6 hidden items-center gap-7 lg:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.end}
              className={({ isActive }) => navClass(isActive && !link.to.includes('?'))}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-3">
          <form onSubmit={onSearchSubmit} className="relative hidden md:block" role="search">
            <label htmlFor="site-search" className="sr-only">Search the collection</label>
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-cream-500" />
            <input
              id="site-search"
              value={query}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search hasuli, earrings, art"
              className="field w-52 py-2 pl-9 pr-3 text-xs lg:w-64"
            />
          </form>

          <button
            type="button"
            className="p-2 text-cream-100 md:hidden"
            aria-label="Search"
            onClick={() => setSearchOpen((open) => !open)}
          >
            <Search size={18} />
          </button>

          <Link to="/wishlist" className="relative p-2 text-cream-100" aria-label="Wishlist">
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center bg-gold-400 text-[10px] font-semibold text-ink-950">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex items-center gap-2 border border-gold-400/50 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-cream-50"
            aria-label="Open bag"
          >
            <ShoppingBag size={16} />
            <span className="hidden sm:inline">Bag</span>
            {totalCartCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center bg-gold-400 text-[11px] font-semibold text-ink-950">
                {totalCartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {searchOpen && (
        <form onSubmit={onSearchSubmit} className="px-4 pb-4 md:hidden" role="search">
          <label htmlFor="mobile-search" className="sr-only">Search the collection</label>
          <input
            id="mobile-search"
            value={query}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search hasuli, earrings, art"
            className="field w-full"
            autoFocus
          />
        </form>
      )}

      {menuOpen && (
        <nav className="border-t border-gold-400/20 px-6 py-6 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-4">
            {LINKS.map((link) => (
              <Link key={link.label} to={link.to} className="font-serif text-2xl text-cream-50" onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link to="/policies" className="font-serif text-2xl text-cream-50" onClick={() => setMenuOpen(false)}>
              Care & policies
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
