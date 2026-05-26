import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppState } from '../contexts/AppState.jsx';
import { findProduct } from '../data/products.js';
import { promoCodes } from '../data/users.js';
import { formatPLN } from '../utils/format.js';
import Icon from '../components/Icon.jsx';

export default function Cart() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart } = useAppState();
  const [promo, setPromo] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState(null);
  const [checkoutError, setCheckoutError] = useState(null);
  const navigate = useNavigate();

  // Wykryj pozycje, dla których nie wybrano rozmiaru/koloru
  // (dodane z listy produktów bez wejścia na kartę produktu).
  const incompleteItems = useMemo(() => {
    return cart
      .map((item, idx) => {
        const product = findProduct(item.productId);
        if (!product) return null;
        const needsColor = product.colorOptions.length > 0 && !item.color;
        const needsSize = !item.size;
        if (!needsColor && !needsSize) return null;
        return { idx, productId: item.productId, productName: product.name, needsColor, needsSize };
      })
      .filter(Boolean);
  }, [cart]);

  const goToCheckout = () => {
    if (incompleteItems.length > 0) {
      const count = incompleteItems.length;
      setCheckoutError(
        count === 1
          ? 'Nie możesz przejść do zamówienia — 1 produkt nie ma wybranego rozmiaru lub koloru. Kliknij produkt poniżej, aby uzupełnić wybór.'
          : `Nie możesz przejść do zamówienia — ${count} produkty nie mają wybranego rozmiaru lub koloru. Kliknij każdy z nich poniżej, aby uzupełnić wybór.`
      );
      return;
    }
    setCheckoutError(null);
    navigate('/zamowienie');
  };

  const applyPromo = (e) => {
    e.preventDefault();
    const code = promo.trim().toUpperCase();
    if (!code) return;
    if (promoCodes[code]) {
      setAppliedPromo({ code, ...promoCodes[code] });
      setPromoError(null);
    } else {
      setAppliedPromo(null);
      setPromoError(`Kod „${code}" nie istnieje lub wygasł. Sprawdź pisownię.`);
    }
  };

  const discount = appliedPromo ? Math.round((cartSubtotal * appliedPromo.value) / 100) : 0;
  const tax = Math.round((cartSubtotal - discount) * 0.08);
  const total = cartSubtotal - discount + tax;

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-screen-md px-6 py-32 text-center">
        <Icon name="shopping_bag" size={48} className="text-on-surface-variant mb-6" />
        <h1 className="font-serif text-display-sm mb-3">Twój koszyk jest pusty</h1>
        <p className="text-body-md text-on-surface-variant mb-8">
          Zapraszamy do przeglądania kuratorskich kolekcji w naszym archiwum.
        </p>
        <Link to="/archiwum" className="btn-primary">Przeglądaj archiwum</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-screen-xl px-6 py-12">
      <p className="label-overline mb-3">Krok 1 z 3</p>
      <h1 className="font-serif text-display-md mb-12">Twój koszyk</h1>

      <div className="grid gap-12 lg:grid-cols-[1fr,420px]">
        <section aria-label="Pozycje w koszyku">
          <div className="grid grid-cols-[100px,1fr,auto,auto] gap-x-6 label-overline pb-4 border-b border-outline-variant/15">
            <span className="col-span-2">Produkt</span>
            <span>Ilość</span>
            <span className="text-right">Cena</span>
          </div>
          <ul className="divide-y divide-outline-variant/15">
            {cart.map((item, idx) => {
              const product = findProduct(item.productId);
              if (!product) return null;
              const needsColor = product.colorOptions.length > 0 && !item.color;
              const needsSize = !item.size;
              const isIncomplete = needsColor || needsSize;
              return (
                <li
                  key={`${item.productId}-${idx}`}
                  className={`grid grid-cols-[100px,1fr,auto,auto] gap-x-6 py-6 items-center ${
                    isIncomplete ? 'bg-error-container/20 -mx-4 px-4' : ''
                  }`}
                >
                  <Link to={`/produkt/${product.id}`} className="bg-surface-container-low aspect-square block">
                    <img src={product.images[0]} alt="" className="h-full w-full object-cover" />
                  </Link>
                  <div>
                    <Link to={`/produkt/${product.id}`} className="font-serif text-title-lg hover:underline underline-offset-4">
                      {product.name}
                    </Link>
                    <p className="label-overline mt-1">{product.fabric}</p>
                    {(item.size || item.color) && (
                      <p className="text-body-sm text-on-surface-variant mt-2">
                        {item.size && <span>Rozmiar: {item.size}</span>}
                        {item.size && item.color && <span aria-hidden="true"> · </span>}
                        {item.color && <span>Kolor: {item.color}</span>}
                      </p>
                    )}
                    {isIncomplete && (
                      <p role="alert" className="mt-2 text-body-sm text-error flex items-center gap-2">
                        <Icon name="error" size={16} />
                        <span>
                          Brak {needsSize && needsColor ? 'rozmiaru i koloru' : needsSize ? 'rozmiaru' : 'koloru'} —{' '}
                          <Link
                            to={`/produkt/${product.id}`}
                            className="underline underline-offset-4 hover:no-underline"
                          >
                            wybierz wariant na karcie produktu
                          </Link>
                          .
                        </span>
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => removeFromCart(idx)}
                      className="label-overline text-on-surface-variant hover:text-error mt-3 hover:underline underline-offset-4"
                    >
                      Usuń
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(idx, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      aria-label="Zmniejsz ilość"
                      className="w-8 h-8 border border-outline-variant/30 disabled:opacity-50"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-body-md">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(idx, item.quantity + 1)}
                      aria-label="Zwiększ ilość"
                      className="w-8 h-8 border border-outline-variant/30"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-body-md text-right">
                    {formatPLN(product.price * item.quantity)}
                  </p>
                </li>
              );
            })}
          </ul>

          <Link to="/archiwum" className="label-overline inline-block mt-8 hover:underline underline-offset-4">
            ← Kontynuuj zakupy
          </Link>
        </section>

        {/* Summary */}
        <aside className="bg-surface-container-low p-8 self-start">
          <h2 className="font-serif text-headline-md mb-6">Podsumowanie</h2>
          <dl className="space-y-3 text-body-md">
            <div className="flex justify-between">
              <dt className="text-on-surface-variant">Suma częściowa</dt>
              <dd>{formatPLN(cartSubtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-on-surface-variant">Wysyłka</dt>
              <dd className="label-overline">Komplementarna</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-tertiary">
                <dt>Rabat ({appliedPromo.code})</dt>
                <dd>−{formatPLN(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-on-surface-variant">Szacowany VAT</dt>
              <dd>{formatPLN(tax)}</dd>
            </div>
            <div className="flex justify-between pt-4 border-t border-outline-variant/15 text-headline-sm font-serif">
              <dt>Razem</dt>
              <dd>{formatPLN(total)}</dd>
            </div>
          </dl>

          <form onSubmit={applyPromo} className="mt-8 flex gap-2">
            <label htmlFor="promo" className="sr-only">Kod promocyjny</label>
            <input
              id="promo"
              type="text"
              value={promo}
              onChange={(e) => setPromo(e.target.value)}
              placeholder="np. ATELIER10"
              className="input-underline"
            />
            <button type="submit" className="label-overline px-4 hover:underline underline-offset-4">
              Zastosuj
            </button>
          </form>
          {appliedPromo && (
            <p role="status" className="mt-2 text-body-sm text-tertiary">
              ✓ {appliedPromo.label}
            </p>
          )}
          {promoError && (
            <p role="alert" className="mt-2 text-body-sm text-error">{promoError}</p>
          )}

          {checkoutError && (
            <div
              role="alert"
              className="mt-8 p-4 bg-error-container/40 border-l-4 border-error text-body-sm text-on-surface flex items-start gap-3"
            >
              <Icon name="error" size={20} className="text-error shrink-0 mt-0.5" />
              <span>{checkoutError}</span>
            </div>
          )}

          <button
            type="button"
            onClick={goToCheckout}
            aria-disabled={incompleteItems.length > 0}
            className={`btn-primary w-full mt-4 ${incompleteItems.length > 0 ? 'opacity-60 cursor-not-allowed hover:bg-primary' : ''}`}
          >
            Przejdź do zamówienia
          </button>
          <p className="mt-4 text-body-sm text-on-surface-variant text-center">
            <Icon name="lock" size={14} className="align-middle mr-1" />
            Bezpieczne szyfrowane połączenie SSL
          </p>
        </aside>
      </div>
    </div>
  );
}
