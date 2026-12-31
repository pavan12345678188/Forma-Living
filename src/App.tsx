import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import SearchOverlay from './components/SearchOverlay';
import QuickViewModal from './components/QuickViewModal';
import CompareBar from './components/CompareBar';
import SwatchModal from './components/SwatchModal';
import TradeQuoteModal from './components/TradeQuoteModal';
import ConciergeWidget from './components/ConciergeWidget';
import Toasts from './components/Toasts';

import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductPage from './pages/ProductPage';
import StudioPage from './pages/StudioPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import SavedPage from './pages/SavedPage';
import AccountPage from './pages/AccountPage';
import { StoryPage } from './pages/StoryPage';
import JournalPage from './pages/JournalPage';
import ShowroomsPage from './pages/ShowroomsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/studio" element={<StudioPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/saved" element={<SavedPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/story" element={<StoryPage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/showrooms" element={<ShowroomsPage />} />
        <Route
          path="*"
          element={
            <main className="page section empty-state centered">
              <span className="eyebrow">404</span>
              <h1>Page not found.</h1>
              <p>The page you are looking for may have moved or been archived.</p>
              <Link to="/" className="button dark">
                RETURN HOME
              </Link>
            </main>
          }
        />
      </Routes>
      <Footer />

      {/* Global Interactive Layers */}
      <CartDrawer />
      <SearchOverlay />
      <QuickViewModal />
      <CompareBar />
      <SwatchModal />
      <TradeQuoteModal />
      <ConciergeWidget />
      <Toasts />
    </div>
  );
}
