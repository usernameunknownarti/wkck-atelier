import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppState } from '../contexts/AppState.jsx';
import { findProduct } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import Icon from '../components/Icon.jsx';

export default function Wishlist() {
  const { wishlist, removeFromWishlist, pushToast } = useAppState();
  const [filter, setFilter] = useState('');

  const products = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return wishlist
      .map((id) => findProduct(id))
      .filter(Boolean)
      .filter((p) => {
        if (q.length < 2) return true;
        return p.name.toLowerCase().includes(q) || p.fabric.toLowerCase().includes(q);
      });
  }, [wishlist, filter]);

  const shareList = () => {
    const fakeUrl = `https://atelier.pl/wishlist/${Math.random().toString(36).slice(2, 10)}`;
    if (navigator.clipboard) navigator.clipboard.writeText(fakeUrl).catch(() => {});
    pushToast(`Link do listy skopiowany: ${fakeUrl}`);
  };

  return (
    <div className="mx-auto max-w-screen-xl px-6 py-12">
      <nav aria-label="Ścieżka nawigacji" className="mb-8">
        <ol className="flex items-center gap-2 label-overline">
          <li><Link to="/" className="hover:underline underline-offset-4">Główna</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-on-surface-variant">Lista życzeń</li>
        </ol>
      </nav>

      <div className="flex items-end justify-between gap-6 mb-12 flex-wrap">
        <div>
          <h1 className="font-serif text-display-md mb-3">Lista życzeń</h1>
          <p className="text-body-md text-on-surface-variant max-w-xl">
            Twoja kuratorska wyselekcjonowana garderoba z atelier. Elementy wybrane z myślą o ponadczasowej elegancji.
          </p>
        </div>
        {wishlist.length > 0 && (
          <button type="button" onClick={shareList} className="btn-secondary">
            <Icon name="share" size={18} /> Udostępnij listę
          </button>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="bg-surface-container-low p-16 text-center">
          <Icon name="favorite" size={48} className="text-on-surface-variant mb-6" />
          <h2 className="font-serif text-headline-md mb-3">Twoja lista życzeń jest pusta</h2>
          <p className="text-body-md text-on-surface-variant mb-8 max-w-md mx-auto">
            Dodawaj produkty do listy klikając ikonę serca na karcie produktu — wrócisz do nich, kiedy zechcesz.
          </p>
          <Link to="/archiwum" className="btn-primary inline-flex">Przeglądaj kolekcje</Link>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between mb-8 gap-4">
            <div className="relative max-w-md flex-1">
              <Icon
                name="search"
                size={20}
                className="absolute left-0 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none"
              />
              <input
                type="search"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Filtruj listę życzeń"
                aria-label="Filtruj listę życzeń"
                className="input-underline pl-7"
              />
            </div>
            <p className="label-overline" aria-live="polite">
              {products.length} {products.length === 1 ? 'pozycja' : 'pozycji'}
            </p>
          </div>

          {products.length === 0 ? (
            <p className="text-body-md text-on-surface-variant">Brak dopasowań w liście dla frazy „{filter}".</p>
          ) : (
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} onRemove={removeFromWishlist} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
