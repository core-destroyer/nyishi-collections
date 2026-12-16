import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/usePageMeta';

export function NotFoundPage({ heading = 'This page is not in the collection' }) {
  usePageMeta('Page not found');

  return (
    <div className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-start justify-center px-4 py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-serif text-5xl">{heading}</h1>
      <div className="rule mt-5" />
      <Link to="/collection" className="btn-gold mt-8">Back to the pieces</Link>
    </div>
  );
}
