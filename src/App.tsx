import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { initMetaPixel, trackPageView } from './lib/analytics';
import { AnnouncementRibbon } from './components/AnnouncementRibbon';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BagDrawer } from './components/BagDrawer';
import { LightboxModal } from './components/LightboxModal';
import { DemoCheckoutModal } from './components/DemoCheckoutModal';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';
import { FreeGuidesPage } from './pages/FreeGuidesPage';
import { AboutPage } from './pages/AboutPage';

const RouteManager: React.FC = () => {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    initMetaPixel();
  }, []);

  useEffect(() => {
    trackPageView();

    if (hash) {
      const targetId = hash.replace('#', '');
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, search, hash]);

  return null;
};

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <BrowserRouter>
          <RouteManager />
          <div className="site-shell">
            <AnnouncementRibbon />
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/books/:slug" element={<ProductPage />} />
                <Route path="/free-guides" element={<FreeGuidesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
            <BagDrawer />
            <LightboxModal />
            <DemoCheckoutModal />
          </div>
        </BrowserRouter>
      </CartProvider>
    </MotionConfig>
  );
};

export default App;
