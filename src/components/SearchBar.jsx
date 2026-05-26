import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products.js';
import { formatPLN } from '../utils/format.js';
import Icon from './Icon.jsx';

const POPULAR_QUERIES = ['Wełniany płaszcz', 'Jedwabny szal', 'Skórzane botki', 'Marynarka'];

export default function SearchBar({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const click = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) onClose();
    };
    document.addEventListener('keydown', handler);
    document.addEventListener('mousedown', click);
    return () => {
      document.removeEventListener('keydown', handler);
      document.removeEventListener('mousedown', click);
    };
  }, [open, onClose]);

  const matches = useMemo(() => {
    if (query.trim().length < 2) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [query]);

  const suggestions = useMemo(() => {
    if (query.trim().length < 2) return [];
    return POPULAR_QUERIES.filter((s) => s.toLowerCase().includes(query.toLowerCase())).slice(0, 3);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/wyniki?q=${encodeURIComponent(query.trim())}`);
      onClose();
    }
  };

  if (!open) return null;

  return (
    <div className="absolute inset-x-0 top-full z-50 bg-surface/95 backdrop-blur-editorial border-t border-outline-variant/15">
      <div ref={containerRef} className="mx-auto max-w-screen-xl px-6 py-6">
        <form onSubmit={handleSubmit} className="flex items-center gap-3">
          <Icon name="search" size={28} className="text-on-surface-variant" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Czego szukasz w archiwum?"
            aria-label="Wyszukaj w archiwum"
            className="input-underline text-title-lg font-serif !py-2"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="Wyczyść" className="p-2">
              <Icon name="close" />
            </button>
          )}
        </form>

        {query.trim().length >= 2 ? (
          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <div>
              <p className="label-overline mb-3">Sugestie</p>
              <ul className="space-y-2">
                {suggestions.length === 0 ? (
                  <li className="text-on-surface-variant text-body-sm">Brak sugestii dla „{query}".</li>
                ) : (
                  suggestions.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onClick={() => {
                          navigate(`/wyniki?q=${encodeURIComponent(s)}`);
                          onClose();
                        }}
                        className="text-body-md hover:underline"
                      >
                        {s}
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </div>
            <div>
              <p className="label-overline mb-3">Produkty ({matches.length})</p>
              <ul className="space-y-3">
                {matches.length === 0 ? (
                  <li className="text-on-surface-variant text-body-sm">Brak dopasowań produktowych.</li>
                ) : (
                  matches.map((p) => (
                    <li key={p.id}>
                      <Link
                        to={`/produkt/${p.id}`}
                        onClick={onClose}
                        className="flex gap-3 items-center hover:bg-surface-container-low p-2 -mx-2"
                      >
                        <img src={p.images[0]} alt="" className="h-14 w-14 object-cover" />
                        <div className="flex-1">
                          <p className="font-serif text-body-lg">{p.name}</p>
                          <p className="label-overline">{p.fabric}</p>
                        </div>
                        <span className="text-body-md">{formatPLN(p.price)}</span>
                      </Link>
                    </li>
                  ))
                )}
              </ul>
              {matches.length > 0 && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="mt-4 text-label-md uppercase underline underline-offset-4 hover:no-underline"
                >
                  Zobacz wszystkie wyniki →
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-6">
            <p className="label-overline mb-3">Często wyszukiwane</p>
            <div className="flex flex-wrap gap-2">
              {POPULAR_QUERIES.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    navigate(`/wyniki?q=${encodeURIComponent(q)}`);
                    onClose();
                  }}
                  className="px-4 py-2 bg-surface-container-low text-label-md uppercase hover:bg-surface-container"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
