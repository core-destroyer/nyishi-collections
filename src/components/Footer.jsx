import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '../data/site';
import { CATEGORIES } from '../data/products';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold-400/25 bg-ink-900 pb-28 pt-16 lg:pb-12">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <BrandMark className="h-16" />
          <p className="max-w-xs text-sm leading-relaxed text-cream-300">
            Hand-cast Dokra brass jewellery and heirloom figures. Each mould is broken, so the piece you take home exists once.
          </p>
        </div>

        <div>
          <h2 className="eyebrow">Collection</h2>
          <ul className="mt-4 space-y-2 text-sm text-cream-300">
            {CATEGORIES.filter((category) => category.id !== 'all').map((category) => (
              <li key={category.id}>
                <Link to={`/collection?category=${category.id}`} className="hover:text-cream-50">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow">Atelier</h2>
          <ul className="mt-4 space-y-2 text-sm text-cream-300">
            <li><Link to="/story" className="hover:text-cream-50">The Dokra story</Link></li>
            <li><Link to="/policies#shipping" className="hover:text-cream-50">Shipping</Link></li>
            <li><Link to="/policies#returns" className="hover:text-cream-50">Returns, 7 days</Link></li>
            <li><Link to="/policies#care" className="hover:text-cream-50">Brass care</Link></li>
            <li><Link to="/policies#privacy" className="hover:text-cream-50">Privacy</Link></li>
            <li><Link to="/policies#terms" className="hover:text-cream-50">Terms</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="eyebrow">Visit</h2>
          <ul className="mt-4 space-y-3 text-sm text-cream-300">
            <li className="flex gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold-200" />
              <span>{ADDRESS}</span>
            </li>
            <li>
              <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 hover:text-cream-50">
                <Phone size={15} className="text-gold-200" />
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 hover:text-cream-50">
                <Mail size={15} className="text-gold-200" />
                {EMAIL}
              </a>
            </li>
            <li>
              <a href={whatsappLink('Hello Nyishi Collections! I have an enquiry.')} className="hover:text-cream-50" target="_blank" rel="noreferrer">
                WhatsApp the atelier
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-gold-400/20 px-4 pt-6 text-xs tracking-wide text-cream-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>© {year} Nyishi Collections. All rights reserved.</p>
        <p>Razorpay · UPI · cards · netbanking</p>
      </div>
    </footer>
  );
}
