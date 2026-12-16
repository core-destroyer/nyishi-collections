import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR, getProductById } from '../data/products';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    discountAmount,
    discountPercent,
    shippingFee,
    grandTotal,
    freeShippingThreshold,
    applyCoupon,
    couponCode,
  } = useCart();
  const navigate = useNavigate();
  const closeRef = useRef(null);
  const [inputCoupon, setInputCoupon] = useState('');
  const [couponFeedback, setCouponFeedback] = useState(null);

  useEffect(() => {
    if (!isCartOpen) return undefined;
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  function onApplyCoupon(event) {
    event.preventDefault();
    if (!inputCoupon.trim()) return;
    setCouponFeedback(applyCoupon(inputCoupon));
  }

  return (
    <div className="fixed inset-0 z-[70]">
      <button
        type="button"
        className="drawer-shade absolute inset-0 bg-[#2A2118]/35"
        aria-label="Close bag"
        onClick={() => setIsCartOpen(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        className="drawer-panel absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-gold-400/30 bg-paper"
      >
        <div className="flex items-center justify-between border-b border-gold-400/20 px-5 py-4">
          <h2 id="bag-title" className="flex items-center gap-2 font-serif text-2xl">
            <ShoppingBag size={18} className="text-gold-200" />
            Your bag
            <span className="text-sm text-ink-700">({cart.length})</span>
          </h2>
          <button ref={closeRef} type="button" onClick={() => setIsCartOpen(false)} className="p-2" aria-label="Close bag">
            <X size={18} />
          </button>
        </div>

        <div className="border-b border-gold-400/15 px-5 py-3 text-xs text-ink-700">
          {remaining > 0 ? (
            <p>Add <strong className="text-gold-200">{formatINR(remaining)}</strong> for free shipping</p>
          ) : (
            <p className="text-gold-200">Free shipping is unlocked</p>
          )}
          <div className="mt-2 h-px bg-paper-200">
            <div className="h-px bg-gold-400 transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {cart.length === 0 ? (
            <div className="py-16 text-center">
              <h3 className="font-serif text-3xl">The bag is empty</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm text-ink-700">Necklaces, earrings, cuffs, and bell-metal figures are waiting in the cases.</p>
              <Link to="/collection" onClick={() => setIsCartOpen(false)} className="btn-gold mt-6">
                Browse the collection
              </Link>
            </div>
          ) : (
            cart.map((item) => {
              const live = getProductById(item.id) || item;
              return (
                <div key={item.id} className="flex gap-3 border border-gold-400/20 p-3">
                  <Link to={`/piece/${live.slug}`} onClick={() => setIsCartOpen(false)} className="shrink-0">
                    <img src={live.image} alt="" className="h-20 w-20 object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link to={`/piece/${live.slug}`} onClick={() => setIsCartOpen(false)} className="font-serif text-lg leading-tight">
                        {live.name}
                      </Link>
                      <button type="button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${live.name}`} className="text-ink-700 hover:text-gold-600">
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-gold-200">{live.craft}</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex border border-gold-400/30">
                        <button type="button" className="px-2 py-1" aria-label="Decrease quantity" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                        <span className="px-2 py-1 text-sm">{item.quantity}</span>
                        <button type="button" className="px-2 py-1" aria-label="Increase quantity" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <p className="font-serif text-lg">{formatINR(item.price * item.quantity)}</p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="space-y-3 border-t border-gold-400/20 px-5 py-5">
            <form onSubmit={onApplyCoupon} className="flex gap-2">
              <label className="relative flex-1">
                <span className="sr-only">Coupon code</span>
                <Tag size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-700" />
                <input
                  value={inputCoupon}
                  onChange={(event) => setInputCoupon(event.target.value)}
                  placeholder="NYISHI10"
                  className="field w-full py-2 pl-8 text-xs uppercase"
                  spellCheck={false}
                />
              </label>
              <button type="submit" className="btn-line px-4 py-2">Apply</button>
            </form>
            {couponFeedback && (
              <p className={`text-xs ${couponFeedback.success ? 'text-gold-200' : 'text-ink-950'}`} role="status">
                {couponFeedback.message}
              </p>
            )}
            {couponCode && !couponFeedback && (
              <p className="text-xs text-gold-200">{couponCode} is applied.</p>
            )}
            <dl className="space-y-1 text-sm text-ink-700">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatINR(subtotal)}</dd></div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-gold-200">
                  <dt>Discount ({discountPercent}%)</dt>
                  <dd>−{formatINR(discountAmount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt>Shipping</dt>
                <dd>{shippingFee === 0 ? 'Free' : formatINR(shippingFee)}</dd>
              </div>
              <div className="flex justify-between border-t border-gold-400/20 pt-2 font-serif text-2xl text-ink-950">
                <dt>Total</dt>
                <dd>{formatINR(grandTotal)}</dd>
              </div>
            </dl>
            <button
              type="button"
              className="btn-gold w-full"
              onClick={() => {
                setIsCartOpen(false);
                navigate('/checkout');
              }}
            >
              Checkout <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
