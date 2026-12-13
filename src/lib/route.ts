import { useEffect, useState } from 'react';

/** Einfaches Hash-Routing: #/kapitel/zeichensetzung/training → ['kapitel', 'zeichensetzung', 'training']. Links lassen sich so teilen. */
export function useRoute(): string[] {
  const lesen = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const [r, setR] = useState(lesen);
  useEffect(() => {
    const f = () => setR(lesen());
    window.addEventListener('hashchange', f);
    return () => window.removeEventListener('hashchange', f);
  }, []);
  return r;
}

export const gehe = (...teile: string[]) => { location.hash = '/' + teile.map(encodeURIComponent).join('/'); };
