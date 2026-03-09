import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SmoothScroll } from './components/SmoothScroll';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { Home } from './pages/Home';
import { ProductPage } from './components/ProductPage';
import { ProductsPage } from './pages/ProductsPage';
import { ScrollToTop } from './components/ScrollToTop';
import { CartProvider } from './context/CartContext';
import { CartDrawer } from './components/CartDrawer';

function App() {
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [cursorTheme, setCursorTheme] = useState<string | null>(null);

  useEffect(() => {
    // Detect elements with data-cursor to show custom text
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const cursorTarget = target.closest('[data-cursor]') as HTMLElement;
      if (cursorTarget) {
        setCursorText(cursorTarget.getAttribute('data-cursor'));
      } else {
        setCursorText(null);
      }

      const themeTarget = target.closest('[data-cursor-theme]') as HTMLElement;
      if (themeTarget) {
        setCursorTheme(themeTarget.getAttribute('data-cursor-theme'));
      } else {
        setCursorTheme(null);
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    return () => document.removeEventListener('mouseover', handleMouseOver);
  }, []);

  return (
    <CartProvider>
      <Router>
        <SmoothScroll>
          <ScrollToTop />
          <main className="bg-obsidian min-h-screen text-pureWhite selection:bg-ignition cursor-none overflow-clip flex flex-col gap-0 m-0 p-0 relative">

            <CustomCursor hoverText={cursorText} theme={cursorTheme} />
            <CartDrawer />

            <Navigation />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/product/:id" element={<ProductPage />} />
            </Routes>

            <Footer />

          </main>
        </SmoothScroll>
      </Router>
    </CartProvider>
  );
}

export default App;
