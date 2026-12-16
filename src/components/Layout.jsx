import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { MobileBottomNav } from './MobileBottomNav';
import { CartDrawer } from './CartDrawer';
import { useCart } from '../context/CartContext';

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return null;
}

function RouteVeil() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return undefined;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    setOn(true);
    const timer = window.setTimeout(() => setOn(false), 740);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (!on) return null;
  return <div className="route-veil" aria-hidden="true" />;
}

function ScrollGold() {
  const ref = useRef(null);

  useEffect(() => {
    const paint = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      const ratio = max > 0 ? root.scrollTop / max : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${ratio})`;
    };
    paint();
    window.addEventListener('scroll', paint, { passive: true });
    window.addEventListener('resize', paint);
    return () => {
      window.removeEventListener('scroll', paint);
      window.removeEventListener('resize', paint);
    };
  }, []);

  return <div ref={ref} className="scroll-gold" style={{ transform: 'scaleX(0)' }} aria-hidden="true" />;
}

export function Layout() {
  const location = useLocation();
  const { setIsCartOpen } = useCart();

  useEffect(() => {
    setIsCartOpen(false);
  }, [location.pathname, setIsCartOpen]);

  return (
    <div className="flex min-h-screen min-w-0 flex-col overflow-x-clip bg-paper text-ink-950">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink-950"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <ScrollGold />
      <RouteVeil />
      <Header />
      <main id="main" key={location.pathname} className="page-enter flex-1 pb-24 lg:pb-0">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav />
      <CartDrawer />
    </div>
  );
}
