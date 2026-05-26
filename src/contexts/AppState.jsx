import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { findProduct } from '../data/products.js';
import { users } from '../data/users.js';

const STORAGE_KEYS = {
  cart: 'atelier:cart',
  wishlist: 'atelier:wishlist',
  session: 'atelier:session',
};

const loadJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const saveJSON = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* zignoruj */
  }
};

const AppStateContext = createContext(null);

let toastIdSeq = 0;

export function AppStateProvider({ children }) {
  const [cart, setCart] = useState(() => loadJSON(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => loadJSON(STORAGE_KEYS.wishlist, []));
  const [session, setSession] = useState(() => loadJSON(STORAGE_KEYS.session, null));
  const [toasts, setToasts] = useState([]);
  const [liveMessage, setLiveMessage] = useState('');

  useEffect(() => saveJSON(STORAGE_KEYS.cart, cart), [cart]);
  useEffect(() => saveJSON(STORAGE_KEYS.wishlist, wishlist), [wishlist]);
  useEffect(() => saveJSON(STORAGE_KEYS.session, session), [session]);

  const pushToast = (message, action) => {
    const id = ++toastIdSeq;
    setToasts((t) => [...t, { id, message, action }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5000);
    setLiveMessage(message);
  };

  const dismissToast = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  const addToCart = (productId, options = {}) => {
    const { size = null, color = null, quantity = 1 } = options;
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === productId && i.size === size && i.color === color
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { productId, size, color, quantity }];
    });
    const product = findProduct(productId);
    pushToast(`Dodano do koszyka: ${product?.name ?? 'produkt'}.`);
  };

  const updateCartQuantity = (idx, quantity) => {
    setCart((prev) => prev.map((item, i) => (i === idx ? { ...item, quantity: Math.max(1, quantity) } : item)));
    setLiveMessage('Zaktualizowano ilość w koszyku.');
  };

  const removeFromCart = (idx) => {
    setCart((prev) => {
      const removed = prev[idx];
      const product = removed ? findProduct(removed.productId) : null;
      const next = prev.filter((_, i) => i !== idx);
      pushToast(`Usunięto z koszyka: ${product?.name ?? 'produkt'}.`, {
        label: 'Cofnij',
        run: () => setCart((curr) => [...curr.slice(0, idx), removed, ...curr.slice(idx)]),
      });
      return next;
    });
  };

  const clearCart = () => {
    setCart([]);
    setLiveMessage('Koszyk został opróżniony.');
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        const product = findProduct(productId);
        pushToast(`Usunięto z listy życzeń: ${product?.name ?? 'produkt'}.`, {
          label: 'Cofnij',
          run: () => setWishlist((curr) => (curr.includes(productId) ? curr : [...curr, productId])),
        });
        return prev.filter((id) => id !== productId);
      }
      const product = findProduct(productId);
      pushToast(`Dodano do listy życzeń: ${product?.name ?? 'produkt'}.`);
      return [...prev, productId];
    });
  };

  const removeFromWishlist = (productId) => {
    if (!wishlist.includes(productId)) return;
    toggleWishlist(productId);
  };

  const signIn = (email) => {
    const user = users.find((u) => u.email === email) ?? users[0];
    setSession({ userId: user.id, email: user.email, name: user.name, initial: user.initial });
    pushToast(`Witaj ponownie, ${user.name.split(' ')[0]}.`);
  };

  const signOut = () => {
    setSession(null);
    pushToast('Wylogowano.');
  };

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((s, i) => s + (findProduct(i.productId)?.price ?? 0) * i.quantity, 0),
    [cart]
  );

  const value = {
    cart, cartCount, cartSubtotal,
    addToCart, updateCartQuantity, removeFromCart, clearCart,
    wishlist, toggleWishlist, removeFromWishlist,
    session, signIn, signOut,
    toasts, dismissToast, pushToast,
    liveMessage,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export const useAppState = () => {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
};
