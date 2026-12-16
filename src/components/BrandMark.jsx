import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.jpg';

export function BrandMark({ className = 'h-16 sm:h-20' }) {
  return (
    <Link to="/" className="inline-flex bg-cream-50">
      <img src={logoImg} alt="Nyishi Collections" className={`${className} w-auto max-w-[7.5rem] object-contain sm:max-w-none`} />
    </Link>
  );
}
