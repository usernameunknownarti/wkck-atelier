export default function Footer() {
  return (
    <footer className="bg-surface-container-highest mt-24">
      <div className="mx-auto max-w-screen-xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <p className="font-serif text-title-lg tracking-[0.3em] mb-4">ATELIER</p>
          <p className="text-body-md text-on-surface-variant max-w-xs">
            Cyfrowe atelier dla nowoczesnego rzemieślnika. Ponadczasowe sylwetki, etyczna produkcja.
          </p>
        </div>
        <div>
          <p className="label-overline mb-4">Obsługa</p>
          <ul className="space-y-2 text-body-md">
            <li><a href="#" className="hover:underline underline-offset-4">Zrównoważony rozwój</a></li>
            <li><a href="#" className="hover:underline underline-offset-4">Wysyłka i zwroty</a></li>
            <li><a href="#" className="hover:underline underline-offset-4">Kontakt</a></li>
          </ul>
        </div>
        <div>
          <p className="label-overline mb-4">Legalne</p>
          <ul className="space-y-2 text-body-md">
            <li><a href="#" className="hover:underline underline-offset-4">Polityka prywatności</a></li>
            <li><a href="#" className="hover:underline underline-offset-4">Regulamin</a></li>
            <li><a href="#" className="hover:underline underline-offset-4">RODO</a></li>
          </ul>
        </div>
        <div>
          <p className="label-overline mb-4">Obsługa premium</p>
          <p className="text-body-md text-on-surface-variant mb-2">Obsługa klienta 24/7</p>
          <p className="text-body-md">+48 22 123 45 67</p>
          <p className="text-body-md">concierge@atelier.pl</p>
        </div>
      </div>
      <div className="border-t border-outline-variant/15 py-6 text-center label-overline text-on-surface-variant">
        © {new Date().getFullYear()} The Digital Atelier. Wszystkie prawa zastrzeżone.
      </div>
    </footer>
  );
}
