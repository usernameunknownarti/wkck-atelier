import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findProduct, products } from '../data/products.js';
import { useAppState } from '../contexts/AppState.jsx';
import { formatPLN } from '../utils/format.js';
import ProductCard from '../components/ProductCard.jsx';
import Icon from '../components/Icon.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const product = findProduct(id);
  const { addToCart, wishlist, toggleWishlist } = useAppState();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [errors, setErrors] = useState({});

  const related = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id && p.category === product.category)
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-screen-md px-6 py-32 text-center">
        <h1 className="font-serif text-display-sm mb-4">Produkt niedostępny</h1>
        <p className="text-body-md text-on-surface-variant mb-8">
          Nie znaleźliśmy w archiwum produktu o identyfikatorze „{id}".
        </p>
        <Link to="/archiwum" className="btn-primary">Wróć do archiwum</Link>
      </div>
    );
  }

  const inWishlist = wishlist.includes(product.id);

  const requiresColor = product.colorOptions.length > 0;

  const handleAdd = () => {
    const errs = {};
    if (requiresColor && !selectedColor) {
      errs.color = 'Wybierz kolor, aby dodać do koszyka.';
    }
    if (!selectedSize) {
      errs.size = 'Wybierz rozmiar, aby dodać do koszyka.';
    }
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    addToCart(product.id, { size: selectedSize, color: selectedColor, quantity: 1 });
  };

  return (
    <article>
      {/* Breadcrumb */}
      <nav aria-label="Ścieżka nawigacji" className="mx-auto max-w-screen-xl px-6 pt-8">
        <ol className="flex items-center gap-2 label-overline">
          <li><Link to="/" className="hover:underline underline-offset-4">Główna</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link to="/archiwum" className="hover:underline underline-offset-4">Garderoba</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-on-surface-variant">{product.name}</li>
        </ol>
      </nav>

      <div className="mx-auto max-w-screen-xl px-6 py-12 grid gap-12 lg:grid-cols-2">
        {/* Gallery */}
        <div className="grid gap-4">
          <div className="bg-surface-container-low aspect-[4/5]">
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  aria-label={`Pokaż zdjęcie ${i + 1}`}
                  className={`bg-surface-container-low aspect-square ${
                    activeImage === i ? 'ring-2 ring-primary ring-offset-2' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="label-overline mb-3">{product.fabric}</p>
          <h1 className="font-serif text-display-sm mb-4">{product.name}</h1>
          <p className="text-headline-sm font-serif mb-8">{formatPLN(product.price)}</p>

          {/* Color */}
          {requiresColor && (
            <fieldset className="mb-8" aria-invalid={!!errors.color}>
              <legend className={`label-overline mb-3 ${errors.color ? 'text-error' : ''}`}>
                Kolor <span aria-hidden="true">*</span>
              </legend>
              <div className="flex gap-2">
                {product.colorOptions.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setSelectedColor(c);
                      setErrors((prev) => ({ ...prev, color: undefined }));
                    }}
                    aria-pressed={selectedColor === c}
                    aria-label={c}
                    className={`px-4 py-2 text-label-md uppercase transition-colors ${
                      selectedColor === c
                        ? 'bg-on-surface text-on-primary'
                        : errors.color
                        ? 'bg-error-container/40 text-on-surface'
                        : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              {errors.color && (
                <p role="alert" className="mt-3 text-body-sm text-error">
                  {errors.color}
                </p>
              )}
            </fieldset>
          )}

          {/* Size */}
          <fieldset className="mb-8" aria-invalid={!!errors.size}>
            <legend className={`label-overline mb-3 flex items-center justify-between ${errors.size ? 'text-error' : ''}`}>
              <span>Rozmiar <span aria-hidden="true">*</span></span>
              <a href="#" className="hover:underline underline-offset-4 normal-case tracking-normal text-body-sm text-on-surface-variant">
                Tabela rozmiarów
              </a>
            </legend>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSelectedSize(s);
                    setErrors((prev) => ({ ...prev, size: undefined }));
                  }}
                  aria-pressed={selectedSize === s}
                  className={`min-w-12 px-4 py-2 text-label-md uppercase transition-colors ${
                    selectedSize === s
                      ? 'bg-on-surface text-on-primary'
                      : errors.size
                      ? 'bg-error-container/40 text-on-surface'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            {errors.size && (
              <p role="alert" className="mt-3 text-body-sm text-error">
                {errors.size}
              </p>
            )}
          </fieldset>

          <div className="flex gap-3">
            <button type="button" onClick={handleAdd} className="btn-primary flex-1">
              Dodaj do koszyka
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={inWishlist ? 'Usuń z listy życzeń' : 'Dodaj do listy życzeń'}
              aria-pressed={inWishlist}
              className="btn-secondary !px-4"
            >
              <Icon name="favorite" fill={inWishlist ? 1 : 0} />
            </button>
          </div>

          <p className="mt-8 text-body-md text-on-surface-variant max-w-prose">
            {product.description}
          </p>

          <ul className="mt-10 divide-y divide-outline-variant/15">
            {[
              ['Skład materiału', product.fabric],
              ['Wysyłka i zwroty', '14 dni na zwrot — informacje w stopce'],
              ['Kontakt z atelier', '+48 22 123 45 67'],
            ].map(([label, value]) => (
              <li key={label} className="py-4 flex justify-between gap-6">
                <span className="label-overline">{label}</span>
                <span className="text-body-md text-on-surface-variant text-right">{value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Complete the silhouette */}
      {related.length > 0 && (
        <section className="bg-surface-container-low py-20 mt-12">
          <div className="mx-auto max-w-screen-xl px-6">
            <h2 className="font-serif text-display-sm mb-10">Skompletuj sylwetkę</h2>
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
