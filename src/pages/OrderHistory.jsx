import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAppState } from '../contexts/AppState.jsx';
import { orders } from '../data/orders.js';
import { findProduct } from '../data/products.js';
import { users } from '../data/users.js';
import { formatPLN, formatDate } from '../utils/format.js';
import Icon from '../components/Icon.jsx';
import ProductCard from '../components/ProductCard.jsx';

const TABS = [
  { id: 'orders', label: 'Ostatnie zamówienia' },
  { id: 'profile', label: 'Dane profilu' },
  { id: 'wishlist', label: 'Lista życzeń' },
  { id: 'preferences', label: 'Preferencje' },
];

export default function OrderHistory() {
  const { session, signOut, addToCart, wishlist } = useAppState();
  const [tab, setTab] = useState('orders');

  if (!session) return <Navigate to="/logowanie" replace />;

  const user = users.find((u) => u.id === session.userId) ?? users[0];

  return (
    <div className="mx-auto max-w-screen-xl px-6 py-12">
      <header className="mb-12">
        <h1 className="font-serif text-display-md mb-2">Historia zamówień</h1>
        <p className="label-overline text-on-surface-variant">
          Zarządzaj swoją kuratorską kolekcją archiwalnych elementów
        </p>
      </header>

      <nav aria-label="Sekcje konta" className="border-b border-outline-variant/15 mb-12">
        <ul className="flex gap-8">
          {TABS.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => setTab(t.id)}
                aria-current={tab === t.id ? 'page' : undefined}
                className={`pb-4 label-overline transition-colors ${
                  tab === t.id
                    ? 'text-on-surface border-b-2 border-on-surface'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {t.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {tab === 'orders' && (
        <ul className="space-y-6">
          {orders.map((order) => {
            const firstProduct = findProduct(order.productIds[0]);
            return (
              <li key={order.id} className="bg-surface-container-lowest p-6 grid grid-cols-[100px,1fr,auto] gap-6 items-center">
                <div className="bg-surface-container-low aspect-square">
                  {firstProduct && (
                    <img src={firstProduct.images[0]} alt="" className="h-full w-full object-cover" />
                  )}
                </div>
                <div>
                  <span
                    className={`inline-block px-3 py-1 label-overline mb-2 ${
                      order.status === 'in_transit'
                        ? 'bg-tertiary-container text-on-tertiary-container'
                        : 'bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    {order.statusLabel}
                  </span>
                  <p className="label-overline mb-1">Zamówienie #{order.id}</p>
                  <p className="font-serif text-title-lg mb-2">
                    {firstProduct?.name}{order.productIds.length > 1 ? ` + ${order.productIds.length - 1}` : ''}
                  </p>
                  <p className="text-body-sm text-on-surface-variant">
                    Złożone {formatDate(order.placedAt)} · {order.quantity} {order.quantity === 1 ? 'produkt' : 'produktów'} · {formatPLN(order.total)}
                  </p>
                </div>
                <div className="flex flex-col gap-2 items-end">
                  {order.status === 'in_transit' ? (
                    <button type="button" className="btn-primary !py-3 !px-6">
                      Śledź paczkę
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => order.productIds.forEach((id) => addToCart(id))}
                      className="btn-secondary !py-3 !px-6"
                    >
                      Kup ponownie
                    </button>
                  )}
                  <a href="#" className="label-overline hover:underline underline-offset-4">
                    Zobacz szczegóły
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {tab === 'profile' && (
        <div className="bg-surface-container-low p-8 max-w-xl">
          <h2 className="font-serif text-headline-sm mb-6">Dane konta</h2>
          <dl className="space-y-4">
            {[
              ['Imię i nazwisko', user.name],
              ['E-mail', user.email],
              ['Adres', `${user.address.street}, ${user.address.postalCode} ${user.address.city}`],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 py-2 border-b border-outline-variant/15">
                <dt className="label-overline">{label}</dt>
                <dd className="text-body-md text-right">{value}</dd>
              </div>
            ))}
          </dl>
          <button type="button" onClick={signOut} className="btn-secondary mt-8">
            Wyloguj się
          </button>
        </div>
      )}

      {tab === 'wishlist' && (
        <div>
          {wishlist.length === 0 ? (
            <div className="bg-surface-container-low p-12 text-center">
              <Icon name="favorite" size={40} className="text-on-surface-variant mb-4" />
              <h2 className="font-serif text-headline-md mb-3">Twoja lista życzeń jest pusta</h2>
              <Link to="/archiwum" className="btn-primary inline-flex">Przeglądaj archiwum</Link>
            </div>
          ) : (
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {wishlist.map((id) => {
                const p = findProduct(id);
                return p ? <ProductCard key={id} product={p} /> : null;
              })}
            </div>
          )}
        </div>
      )}

      {tab === 'preferences' && (
        <div className="bg-surface-container-low p-8 max-w-xl space-y-6">
          <h2 className="font-serif text-headline-sm mb-2">Preferencje konta</h2>
          {[
            { label: 'Ulubiony rozmiar', value: '48' },
            { label: 'Ulubione kolory', value: 'Czarny, Bordowy, Beżowy' },
            { label: 'Newsletter', value: 'Wyłączony' },
            { label: 'Wczesny dostęp do kolekcji', value: 'Włączony' },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between gap-6 py-3 border-b border-outline-variant/15">
              <span className="label-overline">{label}</span>
              <span className="text-body-md">{value}</span>
            </div>
          ))}
          <p className="text-body-sm text-on-surface-variant">
            Edycja preferencji w pełnej wersji aplikacji.
          </p>
        </div>
      )}

      <section className="bg-surface-container-low p-8 mt-16 max-w-2xl">
        <h2 className="font-serif text-headline-sm mb-3">Potrzebujesz pomocy z zamówieniem?</h2>
        <p className="text-body-md text-on-surface-variant mb-6">
          Nasz concierge jest dostępny 24/7 w sprawach zwrotów, wymian i statusu wysyłki.
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn-primary">Czat z concierge</button>
          <button type="button" className="btn-secondary">FAQ i wysyłka</button>
        </div>
      </section>
    </div>
  );
}
