import { NavLink } from 'react-router-dom';
import { Heart, Home, MessageCircle, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { whatsappLink } from '../data/site';

function Item({ to, label, icon: Icon, count, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) => `relative flex flex-col items-center text-[10px] tracking-wide ${isActive ? 'text-gold-200' : 'text-ink-700'}`}
    >
      {({ isActive }) => (
        <>
          <Icon size={18} />
          {isActive && <span className="nav-pip" aria-hidden="true" />}
          {count > 0 && (
            <span className="absolute -right-2 -top-1 flex h-4 w-4 items-center justify-center bg-gold-400 text-[9px] font-semibold text-ink-950">
              {count}
            </span>
          )}
          <span className="mt-1">{label}</span>
        </>
      )}
    </NavLink>
  );
}

export function MobileBottomNav() {
  const { totalCartCount, wishlist, setIsCartOpen } = useCart();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-gold-400/30 bg-paper/95 px-4 py-2 backdrop-blur-md lg:hidden" aria-label="Mobile">
      <div className="grid grid-cols-5 items-end justify-items-center">
        <Item to="/" label="Home" icon={Home} end />
        <Item to="/collection" label="Shop" icon={Sparkles} />
        <a
          href={whatsappLink('Hello Nyishi Collections! I have an enquiry.')}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center text-[10px] text-ink-950"
        >
          <span className="-mt-5 flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/50 bg-paper-200 text-gold-200">
            <MessageCircle size={18} />
          </span>
          <span className="mt-1">Chat</span>
        </a>
        <Item to="/wishlist" label="Saved" icon={Heart} count={wishlist.length} />
        <button type="button" onClick={() => setIsCartOpen(true)} className="relative flex flex-col items-center text-[10px] text-ink-700">
          <ShoppingBag size={18} />
          {totalCartCount > 0 && (
            <span className="absolute -right-2 -top-1 flex h-4 w-4 items-center justify-center bg-gold-400 text-[9px] font-semibold text-ink-950">
              {totalCartCount}
            </span>
          )}
          <span className="mt-1">Bag</span>
        </button>
      </div>
    </nav>
  );
}
