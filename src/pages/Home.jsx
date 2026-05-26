import { Link } from 'react-router-dom';
import { findByIds, newArrivals } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Home() {
  const arrivals = findByIds(newArrivals);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-on-surface text-on-primary overflow-hidden">
        <img
          src="/produkty/_hero.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="relative mx-auto max-w-screen-xl px-6 py-32 md:py-48">
          <p className="label-overline text-on-primary/70 mb-6">Edycja Wiosna 2026</p>
          <h1 className="font-serif text-display-md md:text-display-lg max-w-2xl">
            Minimalistyczna sylwetka<br />— ponadczasowe rzemiosło
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-on-primary/80">
            Kolekcja zaprojektowana dla osób, które wybierają jakość i etykę produkcji.
            Każdy element uszyty w pracowni Atelier z naturalnych materiałów.
          </p>
          <Link to="/archiwum" className="btn-tertiary mt-10">
            Eksploruj kolekcję
          </Link>
        </div>
      </section>

      {/* Wybrana kolekcja / Zrównoważone rzemiosło */}
      <section className="mx-auto max-w-screen-xl px-6 py-24 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 relative bg-on-surface text-on-primary aspect-[16/10] overflow-hidden group">
          <img
            src="/produkty/_featured.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-50 group-hover:opacity-60 transition-opacity"
          />
          <div className="relative h-full flex flex-col justify-between p-10">
            <p className="label-overline text-on-primary/70">Wybrana kolekcja</p>
            <div>
              <h2 className="font-serif text-headline-lg mb-2">Nowoczesne krawiectwo</h2>
              <p className="label-overline">Rzemieślnicze sylwetki</p>
            </div>
          </div>
        </div>
        <div className="grid gap-8">
          <div className="bg-surface-container-low p-10 flex-1 flex flex-col">
            <span className="inline-block w-8 h-8 bg-tertiary-container mb-4" aria-hidden="true" />
            <h2 className="font-serif text-headline-md mb-3">Zrównoważone rzemiosło</h2>
            <p className="text-body-md text-on-surface-variant flex-1">
              Wierzymy w slow fashion. Każdy produkt powstaje z surowców pochodzących
              z certyfikowanych źródeł, a zespół rzemieślników szyje w krótkich seriach.
            </p>
            <a href="#" className="label-overline mt-6 inline-block hover:underline underline-offset-4">
              Czytaj więcej →
            </a>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="mx-auto max-w-screen-xl px-6 py-12">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="label-overline mb-2">Nowości</p>
            <h2 className="font-serif text-display-sm">Świeżo z atelier</h2>
          </div>
          <Link to="/archiwum" className="label-overline hover:underline underline-offset-4">
            Zobacz wszystko →
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {arrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
