import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.png';

export function BrandMark({ className = 'h-16 sm:h-20' }) {
  return (
    <Link to="/" className="inline-flex">
      <img src={logoImg} alt="Nyishi Collections" className={`${className} w-auto object-contain`} />
    </Link>
  );
}
