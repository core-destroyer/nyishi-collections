import { useEffect } from 'react';

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title
      ? `${title} · Nyishi Collections`
      : 'Nyishi Collections | Handcrafted Dokra Jewelry & Heritage Crafts';
    if (!description) return;
    const tag = document.querySelector('meta[name="description"]');
    if (tag) tag.setAttribute('content', description);
  }, [title, description]);
}
