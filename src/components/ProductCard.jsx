import { Link } from 'react-router-dom';
import { useAppState } from '../contexts/AppState.jsx';
import { formatPLN } from '../utils/format.js';
import Icon from './Icon.jsx';

export default function ProductCard({ product, onRemove, ctaLabel = 'Dodaj do koszyka', showHeart = true }) {
  const { addToCart, wishlist, toggleWishlist } = useAppState();
  const inWishlist = wishlist.includes(product.id);

  return (
    <article className="group surface-card flex flex-col">
      <div className="relative bg-surface-container-low aspect-[4/5] overflow-hidden">
        <Link
          to={`/produkt/${product.id}`}
          className="block h-full"
          aria-label={`Zobacz produkt: ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        {product.badge && (
          <span
            className={`absolute left-3 top-3 px-3 py-1 text-label-sm uppercase ${
              product.badge === 'Edycja Limitowana'
                ? 'bg-tertiary-container text-on-tertiary-container'
                : 'bg-on-surface text-on-primary'
            }`}
          >
            {product.badge}
          </span>
        )}
        {showHeart && !onRemove && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            aria-label={inWishlist ? `Usuń z listy życzeń: ${product.name}` : `Dodaj do listy życzeń: ${product.name}`}
            aria-pressed={inWishlist}
            className="absolute right-3 top-3 p-2 bg-surface-container-lowest/80 hover:bg-surface-container-lowest backdrop-blur-tooltip"
          >
            <Icon name="favorite" size={20} fill={inWishlist ? 1 : 0} />
          </button>
        )}
        {onRemove && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onRemove(product.id);
            }}
            aria-label={`Usuń z listy życzeń: ${product.name}`}
            className="absolute right-3 top-3 p-2 bg-surface-container-lowest/80 hover:bg-surface-container-lowest backdrop-blur-tooltip"
          >
            <Icon name="close" size={20} />
          </button>
        )}
      </div>

      <div className="pt-4 pb-2 flex flex-col gap-1">
        <Link to={`/produkt/${product.id}`} className="font-serif text-title-lg hover:underline underline-offset-4">
          {product.name}
        </Link>
        <p className="label-overline text-on-surface-variant">{product.fabric}</p>
        <p className="font-sans text-body-md mt-1">{formatPLN(product.price)}</p>
      </div>

      <button
        type="button"
        onClick={() => addToCart(product.id)}
        className={
          product.badge === 'Edycja Limitowana'
            ? 'btn-tertiary mt-3 w-full'
            : 'btn-secondary mt-3 w-full'
        }
      >
        {ctaLabel}
      </button>
    </article>
  );
}
