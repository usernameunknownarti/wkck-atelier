import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Resetuje pozycję scrolla do góry przy każdej zmianie ścieżki w React Router.
 * Domyślnie React Router NIE robi tego automatycznie — gdy klikniesz produkt
 * po przescrollowaniu listy, nowa strona ładuje się z pozycją kursora z poprzedniej.
 * Ten komponent naprawia ten problem.
 *
 * Nie renderuje niczego w DOM-ie — tylko reaguje na zmianę ścieżki.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
