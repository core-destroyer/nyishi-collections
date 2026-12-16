import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatINR, getProductById } from '../data/products';
import { isDemoCheckout, placeOrder } from '../lib/razorpay';
import { usePageMeta } from '../lib/usePageMeta';

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
};

function Field({ label, className = '', ...props }) {
  return (
    <label className={`block text-xs ${className}`}>
      <span className="mb-1.5 block tracking-[0.16em] uppercase text-cream-300">{label}</span>
      <input {...props} className="field" />
    </label>
  );
}

export function CheckoutPage() {
  const { cart, subtotal, discountAmount, discountPercent, shippingFee, grandTotal, clearCart } = useCart();
  const [form, setForm] = useState(EMPTY);
  const [step, setStep] = useState('details');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const demo = isDemoCheckout();

  usePageMeta('Checkout', 'Checkout for Nyishi Collections. Razorpay runs in demonstration mode until API keys are linked.');

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setError('');
    setStep('processing');
    const lines = cart.map((item) => {
      const live = getProductById(item.id) || item;
      return { id: item.id, name: live.name, quantity: item.quantity, line: item.price * item.quantity };
    });
    try {
      const order = await placeOrder({
        amount: grandTotal,
        customer: form,
        description: `Nyishi Collections · ${cart.reduce((sum, item) => sum + item.quantity, 0)} pieces`,
      });
      setResult({
        ...order,
        lines,
        total: grandTotal,
        city: form.city,
        pincode: form.pincode,
      });
      clearCart();
      setStep('success');
    } catch (err) {
      if (err.code !== 'dismissed') setError(err.message || 'Checkout could not be completed.');
      setStep('details');
    }
  }

  if (step === 'success' && result) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        {result.mode === 'demo' && <p className="eyebrow">Demonstration</p>}
        <h1 className="mt-3 font-serif text-5xl">{result.mode === 'demo' ? 'Order noted' : 'Payment received'}</h1>
        <div className="rule mx-auto mt-5" />
        <p className="mt-5 text-sm leading-relaxed text-cream-300">{result.message}</p>
        <dl className="mt-8 space-y-2 border border-gold-400/25 px-5 py-4 text-left text-sm">
          <div className="flex justify-between gap-4"><dt className="text-cream-500">Reference</dt><dd className="font-medium">{result.orderId}</dd></div>
          {result.paymentId && (
            <div className="flex justify-between gap-4"><dt className="text-cream-500">Payment</dt><dd>{result.paymentId}</dd></div>
          )}
          <div className="flex justify-between gap-4"><dt className="text-cream-500">Ship to</dt><dd>{result.city}, {result.pincode}</dd></div>
          <div className="flex justify-between gap-4 border-t border-gold-400/20 pt-2 font-serif text-2xl"><dt>Total</dt><dd>{formatINR(result.total)}</dd></div>
        </dl>
        <Link to="/collection" className="btn-gold mt-8">Continue through the gallery</Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20">
        <h1 className="font-serif text-5xl">The bag is empty</h1>
        <p className="mt-3 text-sm text-cream-300">Choose a piece before checkout.</p>
        <Link to="/collection" className="btn-gold mt-8">Browse the collection</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:px-8 lg:py-16">
      <div>
        <p className="eyebrow">{demo ? 'Razorpay demonstration' : 'Razorpay'}</p>
        <h1 className="mt-3 font-serif text-5xl">Checkout</h1>
        <div className="rule mt-5" />
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream-300">
          {demo
            ? 'This places a demonstration order. Nothing is charged, and no payment leaves this browser. Add VITE_RAZORPAY_KEY_ID and the API base later to open a live Razorpay checkout on this same screen.'
            : 'You will confirm the payment in Razorpay. UPI, cards, and netbanking are handled there.'}
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name="name" required autoComplete="name" value={form.name} onChange={update} />
            <Field label="Phone" name="phone" required type="tel" inputMode="numeric" autoComplete="tel" pattern="[0-9]{10}" placeholder="10-digit mobile" value={form.phone} onChange={update} />
            <Field label="Email" name="email" required type="email" autoComplete="email" className="sm:col-span-2" value={form.email} onChange={update} />
            <Field label="Street address" name="address" required autoComplete="street-address" className="sm:col-span-2" value={form.address} onChange={update} />
            <Field label="City" name="city" required autoComplete="address-level2" value={form.city} onChange={update} />
            <div className="grid grid-cols-2 gap-4">
              <Field label="State" name="state" required autoComplete="address-level1" value={form.state} onChange={update} />
              <Field label="PIN" name="pincode" required inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{6}" value={form.pincode} onChange={update} />
            </div>
          </div>

          {error && (
            <p role="alert" className="border border-gold-400/40 px-3 py-2 text-sm text-gold-200">{error}</p>
          )}

          <button type="submit" className="btn-gold" disabled={step === 'processing'}>
            {step === 'processing' ? 'Opening Razorpay…' : demo ? 'Place demonstration order' : 'Pay with Razorpay'}
          </button>
        </form>
      </div>

      <aside className="h-fit border border-gold-400/25 bg-ink-900 p-5">
        <h2 className="font-serif text-2xl">Order</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {cart.map((item) => {
            const live = getProductById(item.id) || item;
            return (
              <li key={item.id} className="flex justify-between gap-3">
                <span>{live.name} <span className="text-cream-500">× {item.quantity}</span></span>
                <span>{formatINR(item.price * item.quantity)}</span>
              </li>
            );
          })}
        </ul>
        <dl className="mt-4 space-y-1 border-t border-gold-400/20 pt-3 text-sm text-cream-300">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatINR(subtotal)}</dd></div>
          {discountAmount > 0 && (
            <div className="flex justify-between text-gold-200"><dt>Discount ({discountPercent}%)</dt><dd>−{formatINR(discountAmount)}</dd></div>
          )}
          <div className="flex justify-between"><dt>Shipping</dt><dd>{shippingFee === 0 ? 'Free' : formatINR(shippingFee)}</dd></div>
          <div className="flex justify-between pt-2 font-serif text-3xl text-cream-50"><dt>Total</dt><dd>{formatINR(grandTotal)}</dd></div>
        </dl>
      </aside>
    </div>
  );
}
