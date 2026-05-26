import { useMemo, useState } from 'react';
import { categories, colors, products } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import Icon from '../components/Icon.jsx';

export default function Archive() {
  const [filter, setFilter] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeColor, setActiveColor] = useState(null);
  const [maxPrice, setMaxPrice] = useState(7000);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return products.filter((p) => {
      if (activeCategory && p.category !== activeCategory) return false;
      if (activeColor && !p.colorOptions.includes(activeColor)) return false;
      if (p.price > maxPrice) return false;
      if (q.length >= 2) {
        return (
          p.name.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [filter, activeCategory, activeColor, maxPrice]);

  const clearAll = () => {
    setFilter('');
    setActiveCategory(null);
    setActiveColor(null);
    setMaxPrice(7000);
  };

  const hasActiveFilters = filter || activeCategory || activeColor || maxPrice < 7000;

  return (
    <>
      <section className="bg-surface-container-low border-b border-outline-variant/15">
        <div className="mx-auto max-w-screen-xl px-6 py-16">
          <p className="label-overline mb-3">Pełna kolekcja</p>
          <h1 className="font-serif text-display-md">Garderoba Atelier</h1>
          <p className="mt-4 max-w-xl text-body-md text-on-surface-variant">
            Kuratorska selekcja ponadczasowych form — od płaszczy i marynarek,
            przez sukienki i koszule, po obuwie i akcesoria. Każda sztuka uszyta
            w pracowni i wykończona ręcznie.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-screen-xl px-6 py-12 grid gap-12 lg:grid-cols-[260px,1fr]">
        {/* Filters sidebar */}
        <aside aria-labelledby="filters-heading" className="space-y-10">
          <h2 id="filters-heading" className="label-overline">Filtry</h2>

          <div>
            <p className="label-overline mb-3">Kategoria</p>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveCategory(null)}
                  className={`text-body-md hover:underline underline-offset-4 ${
                    activeCategory === null ? 'font-semibold' : 'text-on-surface-variant'
                  }`}
                >
                  Wszystkie
                </button>
              </li>
              {categories.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => setActiveCategory(c.id)}
                    className={`text-body-md hover:underline underline-offset-4 ${
                      activeCategory === c.id ? 'font-semibold' : 'text-on-surface-variant'
                    }`}
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-overline mb-3">Kolor</p>
            <div className="flex flex-wrap gap-2">
              {colors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveColor(activeColor === c.id ? null : c.id)}
                  aria-label={c.name}
                  aria-pressed={activeColor === c.id}
                  className={`w-8 h-8 border ${
                    activeColor === c.id ? 'border-primary ring-2 ring-primary ring-offset-2' : 'border-outline-variant/30'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="label-overline mb-3">Cena maksymalna</p>
            <input
              type="range"
              min="500"
              max="7000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-primary"
              aria-label="Cena maksymalna w złotych"
            />
            <div className="flex justify-between mt-2 text-body-sm text-on-surface-variant">
              <span>500 zł</span>
              <span>{maxPrice.toLocaleString('pl-PL')} zł</span>
            </div>
          </div>

          {hasActiveFilters && (
            <button type="button" onClick={clearAll} className="label-overline hover:underline underline-offset-4">
              ✕ Wyczyść wszystkie
            </button>
          )}
        </aside>

        {/* Results */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-8">
            <div className="relative flex-1 max-w-md">
              <Icon
                name="search"
                size={20}
                className="absolute left-0 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none"
              />
              <input
                type="search"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Szukaj na liście — wpisz fragment nazwy"
                aria-label="Filtruj listę produktów"
                className="input-underline pl-7"
              />
              {filter && (
                <button
                  type="button"
                  onClick={() => setFilter('')}
                  aria-label="Wyczyść filtr"
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-1"
                >
                  <Icon name="close" size={18} />
                </button>
              )}
            </div>
            <p className="label-overline text-on-surface-variant" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? 'produkt' : 'produktów'}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-surface-container-low p-12 text-center">
              <h2 className="font-serif text-headline-md mb-2">Brak dopasowań</h2>
              <p className="text-body-md text-on-surface-variant mb-6">
                Spróbuj innych filtrów lub wyczyść aktywne kryteria.
              </p>
              <button type="button" onClick={clearAll} className="btn-secondary">
                Wyczyść filtry
              </button>
            </div>
          ) : (
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
