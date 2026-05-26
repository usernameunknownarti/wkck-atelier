import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAppState } from '../contexts/AppState.jsx';
import Icon from './Icon.jsx';
import SearchBar from './SearchBar.jsx';

const navLinkClass = ({ isActive }) =>
  `font-sans text-label-md uppercase tracking-widest transition-colors hover:text-on-surface ${
    isActive ? 'text-on-surface underline underline-offset-8' : 'text-on-surface-variant'
  }`;

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount, session, wishlist } = useAppState();

  return (
    <header className="relative z-40 bg-surface/90 backdrop-blur-editorial border-b border-outline-variant/15">
      <div className="mx-auto max-w-screen-xl px-6 h-20 flex items-center gap-8">
        <Link
          to="/"
          aria-label="Strona główna ATELIER"
          className="font-serif text-title-lg tracking-[0.3em] mr-auto md:mr-0"
        >
          ATELIER
        </Link>

        <nav aria-label="Główna nawigacja" className="hidden md:flex items-center gap-8 mr-auto ml-8">
          <NavLink to="/" end className={navLinkClass}>
            Kolekcje
          </NavLink>
          <NavLink to="/archiwum" className={navLinkClass}>
            Garderoba
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Otwórz wyszukiwarkę"
            aria-expanded={searchOpen}
            className="p-3 hover:bg-surface-container-low transition-colors"
          >
            <Icon name="search" />
          </button>
          <Link
            to="/lista-zyczen"
            aria-label={`Lista życzeń (${wishlist.length})`}
            className="p-3 hover:bg-surface-container-low transition-colors relative"
          >
            <Icon name="favorite" fill={wishlist.length > 0 ? 1 : 0} />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-tertiary-container text-on-tertiary-container text-label-sm w-5 h-5 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link
            to="/koszyk"
            aria-label={`Koszyk (${cartCount} ${cartCount === 1 ? 'produkt' : 'produktów'})`}
            className="p-3 hover:bg-surface-container-low transition-colors relative"
          >
            <Icon name="shopping_bag" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-on-surface text-on-primary text-label-sm w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            to={session ? '/historia' : '/logowanie'}
            aria-label={session ? `Konto (${session.name})` : 'Zaloguj się'}
            className="p-3 hover:bg-surface-container-low transition-colors"
          >
            {session ? (
              <span className="inline-flex items-center justify-center w-6 h-6 bg-on-surface text-on-primary text-label-md font-sans">
                {session.initial}
              </span>
            ) : (
              <Icon name="person" />
            )}
          </Link>
        </div>
      </div>

      <SearchBar open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
