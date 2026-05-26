import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppState } from '../contexts/AppState.jsx';
import { findProduct } from '../data/products.js';
import { formatPLN } from '../utils/format.js';
import Icon from '../components/Icon.jsx';

const METHODS = [
  { id: 'card', label: 'Karta kredytowa lub debetowa', desc: 'Visa, Mastercard, American Express', icon: 'credit_card' },
  { id: 'transfer', label: 'Przelew bankowy', desc: 'Przelew z konta osobistego', icon: 'account_balance' },
  { id: 'apple', label: 'Apple Pay', desc: 'Płatność jednym dotknięciem', icon: 'apple' },
  { id: 'google', label: 'Google Pay', desc: 'Płatność jednym dotknięciem', icon: 'google' },
];

export default function Payment() {
  const { cart, cartSubtotal, clearCart } = useAppState();
  const location = useLocation();
  const navigate = useNavigate();
  const [method, setMethod] = useState('card');
  const [card, setCard] = useState({ name: '', number: '', expiry: '', cvc: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const shippingMethod = location.state?.method ?? 'standard';
  const shippingCost = shippingMethod === 'express' ? 25 : shippingMethod === 'concierge' ? 45 : 0;
  const tax = Math.round(cartSubtotal * 0.08);
  const total = cartSubtotal + shippingCost + tax;

  const formatCardNumber = (v) =>
    v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

  const formatExpiry = (v) => {
    const digits = v.replace(/\D/g, '').slice(0, 4);
    if (digits.length < 3) return digits;
    return digits.slice(0, 2) + ' / ' + digits.slice(2);
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (method === 'card') {
      const errs = {};
      if (!card.name.trim()) errs.name = 'Wpisz imię i nazwisko właściciela karty.';
      if (card.number.replace(/\s/g, '').length < 13) errs.number = 'Numer karty jest niepełny.';
      if (!/^\d{2}\s\/\s\d{2}$/.test(card.expiry)) errs.expiry = 'Format daty: MM / RR.';
      if (!/^\d{3,4}$/.test(card.cvc)) errs.cvc = 'CVC ma 3 cyfry.';
      setErrors(errs);
      if (Object.keys(errs).length > 0) return;
    }
    setSubmitting(true);
    setTimeout(() => {
      clearCart();
      setSubmitted(true);
      setSubmitting(false);
    }, 800);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-screen-md px-6 py-32 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-tertiary-container mb-6">
          <Icon name="check" size={32} className="text-on-tertiary-container" />
        </div>
        <h1 className="font-serif text-display-sm mb-4">Dziękujemy za zamówienie</h1>
        <p className="text-body-md text-on-surface-variant mb-2">
          Numer zamówienia: <strong className="text-on-surface">AT-{Math.floor(Math.random() * 99999).toString().padStart(5, '0')}</strong>
        </p>
        <p className="text-body-md text-on-surface-variant mb-8 max-w-md mx-auto">
          Potwierdzenie wysłaliśmy na adres e-mail. Atelier rozpocznie kompletowanie Twojego zamówienia.
        </p>
        <div className="flex justify-center gap-3">
          <Link to="/" className="btn-secondary">Strona główna</Link>
          <Link to="/historia" className="btn-primary">Zobacz historię</Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-screen-md px-6 py-32 text-center">
        <h1 className="font-serif text-display-sm mb-3">Koszyk jest pusty</h1>
        <Link to="/archiwum" className="btn-primary">Przeglądaj archiwum</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-screen-xl px-6 py-12">
      <div className="flex items-center justify-between mb-12 flex-wrap gap-4">
        <div>
          <p className="label-overline mb-3">Krok 3 z 3 — finalizacja</p>
          <h1 className="font-serif text-display-md">Metoda płatności</h1>
          <p className="mt-3 max-w-xl text-body-md text-on-surface-variant">
            Bezpiecznie sfinalizuj zamówienie. Twoja transakcja jest szyfrowana standardami bankowymi.
          </p>
        </div>
      </div>

      <form onSubmit={handleConfirm} className="grid gap-12 lg:grid-cols-[1fr,420px]" noValidate>
        <div>
          <fieldset className="space-y-3">
            <legend className="sr-only">Wybierz metodę płatności</legend>
            {METHODS.map((m) => (
              <label
                key={m.id}
                className={`flex items-center gap-4 p-5 cursor-pointer transition-colors ${
                  method === m.id
                    ? 'bg-surface-container-lowest ring-1 ring-primary'
                    : 'bg-surface-container-low hover:bg-surface-container'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={m.id}
                  checked={method === m.id}
                  onChange={(e) => setMethod(e.target.value)}
                  className="text-primary focus:ring-primary"
                />
                <Icon name={m.icon} size={28} className="text-on-surface-variant" />
                <div className="flex-1">
                  <p className="font-sans text-title-md">{m.label}</p>
                  <p className="text-body-sm text-on-surface-variant">{m.desc}</p>
                </div>
              </label>
            ))}
          </fieldset>

          {method === 'card' && (
            <div className="bg-surface-container-low p-8 mt-8 space-y-6">
              <Field
                label="Imię i nazwisko właściciela karty"
                error={errors.name}
                input={
                  <input
                    type="text"
                    value={card.name}
                    onChange={(e) => setCard({ ...card, name: e.target.value })}
                    autoComplete="cc-name"
                    placeholder="np. Julian van der Berg"
                    className="input-underline"
                  />
                }
              />
              <Field
                label="Numer karty"
                error={errors.number}
                input={
                  <input
                    type="text"
                    inputMode="numeric"
                    value={card.number}
                    onChange={(e) => setCard({ ...card, number: formatCardNumber(e.target.value) })}
                    autoComplete="cc-number"
                    placeholder="0000 0000 0000 0000"
                    className="input-underline tracking-widest"
                  />
                }
              />
              <div className="grid grid-cols-2 gap-6">
                <Field
                  label="Data ważności"
                  error={errors.expiry}
                  hint="Format MM / RR"
                  input={
                    <input
                      type="text"
                      inputMode="numeric"
                      value={card.expiry}
                      onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })}
                      autoComplete="cc-exp"
                      placeholder="MM / RR"
                      className="input-underline"
                    />
                  }
                />
                <Field
                  label="CVC"
                  error={errors.cvc}
                  hint="3 cyfry z tyłu karty"
                  input={
                    <input
                      type="text"
                      inputMode="numeric"
                      value={card.cvc}
                      onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                      autoComplete="cc-csc"
                      placeholder="000"
                      className="input-underline"
                    />
                  }
                />
              </div>
            </div>
          )}

          {method !== 'card' && (
            <div className="bg-surface-container-low p-8 mt-8">
              <p className="text-body-md text-on-surface-variant">
                Po kliknięciu „Potwierdź zakup" zostaniesz przekierowany do bezpiecznego okna
                wybranej metody płatności (symulacja).
              </p>
            </div>
          )}

          <button type="submit" disabled={submitting} className="btn-primary w-full mt-8">
            {submitting ? 'Przetwarzanie…' : 'Potwierdź zakup'}
            {!submitting && <Icon name="lock" size={16} />}
          </button>
          <p className="mt-3 text-body-sm text-on-surface-variant text-center">
            Szyfrowany checkout SSL · Bezpieczne dane
          </p>
        </div>

        <aside aria-label="Podsumowanie zamówienia" className="bg-surface-container-low p-8 self-start">
          <h2 className="font-serif text-headline-sm mb-6">Podsumowanie</h2>
          <ul className="space-y-4 mb-6">
            {cart.map((item, idx) => {
              const product = findProduct(item.productId);
              if (!product) return null;
              return (
                <li key={`${item.productId}-${idx}`} className="flex gap-3">
                  <div className="bg-surface-container w-16 h-16 shrink-0">
                    <img src={product.images[0]} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-serif text-body-lg">{product.name}</p>
                    <p className="label-overline">
                      {item.size && `Rozmiar ${item.size}`}
                      {item.size && item.color && ' · '}
                      {item.color && item.color}
                    </p>
                  </div>
                  <span className="text-body-md">{formatPLN(product.price * item.quantity)}</span>
                </li>
              );
            })}
          </ul>
          <dl className="space-y-2 text-body-md border-t border-outline-variant/15 pt-4">
            <div className="flex justify-between">
              <dt className="text-on-surface-variant">Suma częściowa</dt>
              <dd>{formatPLN(cartSubtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-on-surface-variant">Wysyłka</dt>
              <dd>{shippingCost === 0 ? 'Komplementarna' : formatPLN(shippingCost)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-on-surface-variant">Szacowany VAT</dt>
              <dd>{formatPLN(tax)}</dd>
            </div>
            <div className="flex justify-between pt-4 border-t border-outline-variant/15 text-headline-sm font-serif">
              <dt>Razem</dt>
              <dd>{formatPLN(total)}</dd>
            </div>
          </dl>
        </aside>
      </form>
    </div>
  );
}

function Field({ label, hint, error, input }) {
  return (
    <div>
      <label className="block label-overline mb-2">{label}</label>
      {input}
      {hint && !error && <p className="mt-1 text-body-sm text-on-surface-variant">{hint}</p>}
      {error && <p role="alert" className="mt-1 text-body-sm text-error">{error}</p>}
    </div>
  );
}
