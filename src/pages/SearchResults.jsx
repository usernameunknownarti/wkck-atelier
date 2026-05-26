import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { categories, colors, products } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import Icon from '../components/Icon.jsx';

const POPULAR = ['Wełniany płaszcz', 'Jedwabny szal', 'Skórzane botki', 'Marynarka', 'Sukienka jedwabna'];

export default function SearchResults() {
  const [params, setParams] = useSearchParams();
  const initialQuery = params.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeColor, setActiveColor] = useState(null);
  const [maxPrice, setMaxPrice] = useState(7000);

  const results = useMemo(() => {
    const q = (params.get('q') ?? '').trim().toLowerCase();
    if (!q) return [];
    return products.filter((p) => {
      if (activeCategory && p.category !== activeCategory) return false;
      if (activeColor && !p.colorOptions.includes(activeColor)) return false;
      if (p.price > maxPrice) return false;
      return (
        p.name.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  }, [params, activeCategory, activeColor, maxPrice]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setParams({ q: query.trim() });
    }
  };

  const currentQuery = params.get('q') ?? '';

  return (
    <div className="mx-auto max-w-screen-xl px-6 py-12">
      {/* Search input */}
      <form onSubmit={handleSubmit} className="mb-8 flex items-center gap-3">
        <Icon name="search" className="text-on-surface-variant" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Wpisz frazę i naciśnij Enter"
          aria-label="Fraza wyszukiwania"
          className="input-underline font-serif text-title-lg"
        />
        {query && (
          <button type="button" onClick={() => setQuery('')} aria-label="Wyczyść" className="p-2">
            <Icon name="close" />
          </button>
        )}
      </form>

      <header className="mb-12">
        {currentQuery ? (
          <>
            <p className="label-overline mb-3">Wyszukiwanie</p>
            <h1 className="font-serif text-display-md">
              Wyniki dla: <span className="italic">«{currentQuery}»</span>
            </h1>
            <p className="mt-3 label-overline text-on-surface-variant" aria-live="polite">
              {results.length} {results.length === 1 ? 'produkt' : 'produktów'} dopasowanych
            </p>
          </>
        ) : (
          <>
            <p className="label-overline mb-3">Wyszukiwarka</p>
            <h1 className="font-serif text-display-md">Czego szukasz w archiwum?</h1>
          </>
        )}
      </header>

      {!currentQuery ? (
        <section>
          <p className="label-overline mb-4">Często wyszukiwane</p>
          <div className="flex flex-wrap gap-3">
            {POPULAR.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setQuery(p);
                  setParams({ q: p });
                }}
                className="px-5 py-3 bg-surface-container-low hover:bg-surface-container label-overline"
              >
                {p}
              </button>
            ))}
          </div>
        </section>
      ) : results.length === 0 ? (
        <EmptyState query={currentQuery} onPick={(q) => { setQuery(q); setParams({ q }); }} />
      ) : (
        <div className="grid gap-12 lg:grid-cols-[260px,1fr]">
          {/* Filters */}
          <aside aria-labelledby="filters-heading" className="space-y-10">
            <h2 id="filters-heading" className="label-overline">Zawęź wyniki</h2>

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
              />
              <div className="flex justify-between mt-2 text-body-sm text-on-surface-variant">
                <span>500 zł</span>
                <span>{maxPrice.toLocaleString('pl-PL')} zł</span>
              </div>
            </div>

            <button
              type="button"
              className="btn-tertiary w-full"
              onClick={() => {
                setActiveCategory(null);
                setActiveColor(null);
                setMaxPrice(7000);
              }}
            >
              Zastosuj filtry
            </button>
          </aside>

          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function EmptyState({ query, onPick }) {
  return (
    <div className="bg-surface-container-low p-12">
      <h2 className="font-serif text-headline-md mb-3">Brak wyników dla „{query}"</h2>
      <p className="text-body-md text-on-surface-variant mb-8 max-w-2xl">
        Nie znaleźliśmy w archiwum produktu pasującego do Twojego zapytania.
        Spróbuj innej frazy lub przejrzyj popularne kategorie.
      </p>

      <p className="label-overline mb-3">Może chodziło Ci o…</p>
      <div className="flex flex-wrap gap-2 mb-10">
        {POPULAR.slice(0, 4).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPick(p)}
            className="px-4 py-2 bg-surface-container-lowest hover:bg-surface-container label-overline"
          >
            {p}
          </button>
        ))}
      </div>

      <p className="label-overline mb-3">Polecane kategorie</p>
      <div className="flex flex-wrap gap-3">
        <Link to="/archiwum" className="btn-secondary">
          Przeglądaj całe archiwum
        </Link>
      </div>
    </div>
  );
}
