import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Cursor } from './components/Cursor';
import { Footer } from './components/Footer';
import { Nav } from './components/Nav';
import { ProductSheet, RecipeSheet, useDetail } from './components/Products';
import { scrollToTop, startSmoothScroll } from './lib/smooth';
import Home from './pages/Home';

const Products = lazy(() => import('./pages/Products'));
const Brands = lazy(() => import('./pages/Brands'));
const Recipes = lazy(() => import('./pages/Recipes'));
const Trade = lazy(() => import('./pages/Trade'));
const About = lazy(() => import('./pages/About'));
const NotFound = lazy(() => import('./pages/NotFound'));

const TITLES: Record<string, string> = {
  '/': 'Divine Agro Foods | Ready-to-cook canned foods from Ambala Cantt',
  '/products': 'All products | Divine Agro Foods',
  '/brands': 'DIVINE, DOLCE and Foodkart | Divine Agro Foods',
  '/recipes': 'Recipes | Divine Agro Foods',
  '/trade': 'Trade, bulk and distribution | Divine Agro Foods',
  '/about': 'About and contact | Divine Agro Foods',
};

export default function App() {
  const { pathname } = useLocation();
  const detail = useDetail();

  useEffect(() => { startSmoothScroll(); }, []);
  useEffect(() => {
    scrollToTop();
    document.title = TITLES[pathname] ?? 'Divine Agro Foods';
  }, [pathname]);

  return (
    <>
      <Cursor />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div data-theme="dark" className="min-h-[100svh] bg-forest" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/brands" element={<Brands />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/trade" element={<Trade />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <ProductSheet id={detail.productId} onClose={detail.close} onOpenRecipe={(id) => detail.open('recipe', id)} />
      <RecipeSheet id={detail.recipeId} onClose={detail.close} />
    </>
  );
}
