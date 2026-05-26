import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppState } from '../contexts/AppState.jsx';
import { findProduct } from '../data/products.js';
import { formatPLN } from '../utils/format.js';
import Icon from '../components/Icon.jsx';

const SHIPPING_METHODS = [
  { id: 'standard', label: 'Standardowa', desc: '3–5 dni roboczych', price: 0, priceLabel: 'Komplementarna' },
  { id: 'express', label: 'Priority Express', desc: 'Następny dzień roboczy', price: 25, priceLabel: '25 zł' },
  {
    id: 'concierge',
    label: 'Asysta Atelier',
    desc: 'Dostawa premium z asystą kuriera przy rozpakowaniu',
    price: 45,
    priceLabel: '45 zł',
  },
];

export default function Checkout() {
  const { cart, cartSubtotal, session } = useAppState();
  const navigate = useNavigate();

  const [email, setEmail] = useState(session?.email ?? '');
  const [shipping, setShipping] = useState({
    firstName: '',
    lastName: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
  });
  const [method, setMethod] = useState('standard');
  const [errors, setErrors] = useState({});

  const shippingCost = useMemo(() => SHIPPING_METHODS.find((m) => m.id === method)?.price ?? 0, [method]);
  const tax = Math.round(cartSubtotal * 0.08);
  const total = cartSubtotal + shippingCost + tax;

  const validate = () => {
    const errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Wpisz prawidłowy adres e-mail.';
    if (!shipping.firstName.trim()) errs.firstName = 'Wpisz imię.';
    if (!shipping.lastName.trim()) errs.lastName = 'Wpisz nazwisko.';
    if (!shipping.street.trim()) errs.street = 'Wpisz adres.';
    if (!shipping.city.trim()) errs.city = 'Wpisz miasto.';
    if (!/^\d{2}-\d{3}$/.test(shipping.postalCode)) errs.postalCode = 'Wymagany format 00-000.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      navigate('/platnosc', { state: { email, shipping, method } });
    }
  };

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
          <p className="label-overline mb-3">Krok 2 z 3</p>
          <h1 className="font-serif text-display-md">Bezpieczne zamówienie</h1>
        </div>
        <Stepper active={2} />
      </div>

      <form onSubmit={handleSubmit} className="grid gap-12 lg:grid-cols-[1fr,420px]" noValidate>
        <div className="space-y-10">
          {/* 01 - email */}
          <Section number="01" title={session ? `Zalogowany — ${session.email}` : 'Zamówienie jako gość'}>
            {!session && (
              <Field
                label="Adres e-mail"
                error={errors.email}
                input={
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    aria-required="true"
                    placeholder="np. julian@atelier.com"
                    className="input-underline"
                  />
                }
              />
            )}
          </Section>

          {/* 02 - shipping */}
          <Section number="02" title="Dane do wysyłki">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field
                label="Imię"
                error={errors.firstName}
                hint={`${shipping.firstName.length}/50 znaków`}
                input={
                  <input
                    type="text"
                    value={shipping.firstName}
                    onChange={(e) => setShipping({ ...shipping, firstName: e.target.value })}
                    autoComplete="given-name"
                    aria-required="true"
                    maxLength={50}
                    className="input-underline"
                  />
                }
              />
              <Field
                label="Nazwisko"
                error={errors.lastName}
                hint={`${shipping.lastName.length}/50 znaków`}
                input={
                  <input
                    type="text"
                    value={shipping.lastName}
                    onChange={(e) => setShipping({ ...shipping, lastName: e.target.value })}
                    autoComplete="family-name"
                    aria-required="true"
                    maxLength={50}
                    className="input-underline"
                  />
                }
              />
              <div className="sm:col-span-2">
                <Field
                  label="Adres"
                  error={errors.street}
                  hint={`${shipping.street.length}/50 znaków`}
                  input={
                    <input
                      type="text"
                      value={shipping.street}
                      onChange={(e) => setShipping({ ...shipping, street: e.target.value })}
                      autoComplete="street-address"
                      aria-required="true"
                      maxLength={50}
                      className="input-underline"
                    />
                  }
                />
              </div>
              <Field
                label="Miasto"
                error={errors.city}
                hint={`${shipping.city.length}/50 znaków`}
                input={
                  <input
                    type="text"
                    value={shipping.city}
                    onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    autoComplete="address-level2"
                    aria-required="true"
                    maxLength={50}
                    className="input-underline"
                  />
                }
              />
              <Field
                label="Województwo"
                hint={`${shipping.state.length}/50 znaków`}
                input={
                  <input
                    type="text"
                    value={shipping.state}
                    onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                    autoComplete="address-level1"
                    maxLength={50}
                    className="input-underline"
                  />
                }
              />
              <Field
                label="Kod pocztowy"
                error={errors.postalCode}
                hint="Format 00-000"
                input={
                  <input
                    type="text"
                    value={shipping.postalCode}
                    onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
                    autoComplete="postal-code"
                    aria-required="true"
                    placeholder="00-000"
                    className="input-underline"
                  />
                }
              />
            </div>
          </Section>

          {/* 03 - shipping method */}
          <Section number="03" title="Metoda dostawy">
            <fieldset>
              <legend className="sr-only">Wybierz metodę dostawy</legend>
              <div className="space-y-3">
                {SHIPPING_METHODS.map((m) => (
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
                      name="shipping-method"
                      value={m.id}
                      checked={method === m.id}
                      onChange={(e) => setMethod(e.target.value)}
                      className="text-primary focus:ring-primary"
                    />
                    <div className="flex-1">
                      <p className="font-sans text-title-md">{m.label}</p>
                      <p className="text-body-sm text-on-surface-variant">{m.desc}</p>
                    </div>
                    <span className="label-overline">{m.priceLabel}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </Section>

          {/* 04 - inactive */}
          <div className="opacity-40 select-none">
            <Section number="04" title="Płatność (następny krok)">
              <p className="text-body-md text-on-surface-variant">
                Po wpisaniu danych dostawy przejdziesz do wyboru metody płatności.
              </p>
            </Section>
          </div>

          <button type="submit" className="btn-primary w-full">
            Przejdź do płatności
          </button>
        </div>

        <OrderSummary cart={cart} subtotal={cartSubtotal} shippingCost={shippingCost} tax={tax} total={total} />
      </form>
    </div>
  );
}

function Section({ number, title, children }) {
  return (
    <section className="bg-surface-container-low p-8">
      <header className="flex items-baseline gap-4 mb-6">
        <span className="label-overline text-on-surface-variant">{number}</span>
        <h2 className="font-serif text-headline-sm">{title}</h2>
      </header>
      {children}
    </section>
  );
}

function Field({ label, hint, error, input }) {
  return (
    <div>
      <label className="block label-overline mb-2">
        {label}
      </label>
      {input}
      {hint && !error && <p className="mt-1 text-body-sm text-on-surface-variant">{hint}</p>}
      {error && (
        <p role="alert" className="mt-1 text-body-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}

function Stepper({ active }) {
  const steps = [
    { n: 1, label: 'Koszyk' },
    { n: 2, label: 'Dostawa' },
    { n: 3, label: 'Płatność' },
  ];
  return (
    <ol className="flex items-center gap-3 text-label-md">
      {steps.map((s, i) => (
        <li key={s.n} className="flex items-center gap-3">
          <span
            className={`w-7 h-7 inline-flex items-center justify-center ${
              s.n === active
                ? 'bg-on-surface text-on-primary'
                : s.n < active
                ? 'bg-tertiary-container text-on-tertiary-container'
                : 'bg-surface-container-low text-on-surface-variant'
            }`}
          >
            {s.n}
          </span>
          <span className={s.n === active ? 'text-on-surface' : 'text-on-surface-variant'}>{s.label}</span>
          {i < steps.length - 1 && <span className="w-8 h-px bg-outline-variant/40" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}

function OrderSummary({ cart, subtotal, shippingCost, tax, total }) {
  return (
    <aside aria-label="Podsumowanie zamówienia" className="bg-surface-container-low p-8 self-start">
      <h2 className="font-serif text-headline-sm mb-6">Podsumowanie zamówienia</h2>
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
                  {item.quantity > 1 && ` · ${item.quantity} szt.`}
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
          <dd>{formatPLN(subtotal)}</dd>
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
      <p className="mt-6 text-body-sm text-on-surface-variant flex items-center gap-2">
        <span className="inline-block w-8 h-8 bg-tertiary-container shrink-0" aria-hidden="true" />
        Twój zakup chroni szyfrowanie AES-256. Sygnowane opakowanie ATELIER w każdym zamówieniu.
      </p>
    </aside>
  );
}
