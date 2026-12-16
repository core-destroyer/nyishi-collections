import { ADDRESS, CARE_TIP, EMAIL, PHONE_DISPLAY } from '../data/site';
import { usePageMeta } from '../lib/usePageMeta';

const SECTIONS = [
  {
    id: 'shipping',
    title: 'Shipping',
    body: 'Orders of ₹1,999 and above ship free inside India. Below that, shipping is ₹99. Pieces leave the artisan cluster for the address you enter at checkout. The demonstration checkout records the order on this page only, until Razorpay is linked.',
  },
  {
    id: 'returns',
    title: 'Returns',
    body: 'Unworn pieces can be returned within 7 days of delivery, with the cotton tie and the original patina intact. Write to the atelier with your order reference and we will arrange the exchange.',
  },
  {
    id: 'care',
    title: 'Brass care',
    body: CARE_TIP + ' Store it away from perfume and damp. The patina deepens with wear, and that darkening is part of the metal, not a flaw.',
  },
  {
    id: 'privacy',
    title: 'Privacy',
    body: 'Your bag and wishlist stay in this browser. Checkout details are used to place the order and are not stored on a Nyishi server today. When Razorpay keys are added, payment data is handled by Razorpay, not kept in the page.',
  },
  {
    id: 'terms',
    title: 'Terms',
    body: 'Prices are in Indian rupees and include the taxes shown on each piece. Dokra is cast by breaking the mould, so small differences in texture are the craft. A demonstration order does not reserve stock and does not take payment.',
  },
];

export function PoliciesPage() {
  usePageMeta('Care and policies', 'Shipping, returns, brass care, privacy, and terms for Nyishi Collections.');

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <p className="eyebrow">Atelier</p>
      <h1 className="mt-3 font-serif text-5xl">Care & policies</h1>
      <div className="rule mt-5" />
      <p className="mt-4 text-sm text-cream-300">
        {ADDRESS}. {PHONE_DISPLAY}. <a className="text-gold-200" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <div className="mt-12 space-y-12">
        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-32 border-t border-gold-400/20 pt-8">
            <h2 className="font-serif text-3xl">{section.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-cream-300">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
