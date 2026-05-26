import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Archive from './pages/Archive.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Payment from './pages/Payment.jsx';
import OrderHistory from './pages/OrderHistory.jsx';
import Auth from './pages/Auth.jsx';
import Wishlist from './pages/Wishlist.jsx';
import SearchResults from './pages/SearchResults.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="archiwum" element={<Archive />} />
        <Route path="produkt/:id" element={<ProductDetail />} />
        <Route path="koszyk" element={<Cart />} />
        <Route path="zamowienie" element={<Checkout />} />
        <Route path="platnosc" element={<Payment />} />
        <Route path="historia" element={<OrderHistory />} />
        <Route path="logowanie" element={<Auth />} />
        <Route path="lista-zyczen" element={<Wishlist />} />
        <Route path="wyniki" element={<SearchResults />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

function NotFound() {
  return (
    <div className="mx-auto max-w-screen-md px-6 py-32 text-center">
      <p className="label-overline mb-3">Błąd 404</p>
      <h1 className="font-serif text-display-md mb-4">Strony nie znaleziono</h1>
      <p className="text-body-md text-on-surface-variant mb-8">
        Adres, który próbowałeś otworzyć, nie istnieje w archiwum.
      </p>
      <a href="/" className="btn-primary">Wróć do strony głównej</a>
    </div>
  );
}
