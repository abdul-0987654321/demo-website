import { lazy, Suspense, useEffect, useState } from 'react';
import { Loader2, AlertTriangle, ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import SearchOverlay from './components/Search';
import { Footer, WhatsAppIcon } from './components/Shared';
import { asset, useData, useRoute } from './lib/hooks';

const Home = lazy(() => import('./pages/Home'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Checkout = lazy(() => import('./pages/Checkout'));
const OrderPlaced = lazy(() => import('./pages/OrderPlaced'));
const Admin = lazy(() => import('./pages/Admin'));
const HowItWorks = lazy(() => import('./pages/Static').then((m) => ({ default: m.HowItWorks })));
const About = lazy(() => import('./pages/Static').then((m) => ({ default: m.About })));
const Faq = lazy(() => import('./pages/Static').then((m) => ({ default: m.Faq })));
const Guides = lazy(() => import('./pages/Static').then((m) => ({ default: m.Guides })));
const Contact = lazy(() => import('./pages/Static').then((m) => ({ default: m.Contact })));

function useScrolledPast(threshold = 400) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setShow(window.scrollY > threshold));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [threshold]);
  return show;
}

function FloatingWhatsApp({ settings, hideMobile = false }) {
  const show = useScrolledPast(400);
  return (
    <a
      href={`https://wa.me/${settings.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Order on WhatsApp"
      className={`fixed bottom-5 right-4 z-40 items-center gap-2.5 rounded-full bg-emerald-500 py-3 pl-4 pr-5 font-bold text-[#052e22] shadow-2xl shadow-emerald-500/30 transition-all duration-300 hover:bg-emerald-400 active:scale-95 sm:bottom-7 sm:right-7 ${hideMobile ? 'hidden lg:inline-flex' : 'inline-flex min-h-[46px]'} ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
    >
      <WhatsAppIcon size={20} />
      <span className="hidden text-sm sm:inline">Order on WhatsApp</span>
      <span className="text-sm sm:hidden">WhatsApp</span>
    </a>
  );
}

function BackToTop({ hasWhatsApp, isMobileProduct = false }) {
  const show = useScrolledPast(400);
  const pos = hasWhatsApp
    ? (isMobileProduct ? 'bottom-20 right-4 lg:bottom-[88px] lg:right-7' : 'bottom-[78px] right-4 sm:bottom-[88px] sm:right-7')
    : 'bottom-5 right-4 sm:bottom-7 sm:right-7';

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={`fixed z-40 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#0B1220]/90 text-slate-200 shadow-lg backdrop-blur-md transition-all duration-300 hover:border-accent-soft/50 hover:bg-[#131d33] hover:text-accent-soft active:scale-95 ${pos} ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
    >
      <ArrowUp size={17} />
    </button>
  );
}

function RouteFallback() {
  return (
    <div className="grid min-h-[60vh] place-items-center pt-28">
      <Loader2 size={28} className="animate-spin text-accent-soft" />
    </div>
  );
}

export default function App() {
  const { products, settings, orders, loading, error } = useData();
  const { parts, search, anchor } = useRoute();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    if (settings?.store_name) {
      document.title = settings.store_name;
    }
  }, [settings?.store_name]);

  useEffect(() => {
    const logoUrl = settings?.logo_url;
    if (!logoUrl || logoUrl === 'brand/mark.svg') return undefined;
    let cancelled = false;
    const setFaviconHref = (href) => {
      document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach((el) => {
        el.href = href;
      });
    };
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      try {
        const size = 64;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, size, size);
        g.addColorStop(0, '#8B5CF6');
        g.addColorStop(1, '#5B21B6');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.roundRect(0, 0, size, size, 16);
        ctx.fill();
        const pad = 10;
        const ratio = Math.min((size - pad * 2) / (img.width || size), (size - pad * 2) / (img.height || size));
        const w = (img.width || size) * ratio;
        const h = (img.height || size) * ratio;
        ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
        setFaviconHref(canvas.toDataURL('image/png'));
      } catch {
        setFaviconHref(asset(logoUrl));
      }
    };
    img.onerror = () => { /* keep default favicon */ };
    img.src = asset(logoUrl);
    return () => { cancelled = true; };
  }, [settings?.logo_url]);

  /* in-page anchors */
  useEffect(() => {
    if (!anchor) return;
    requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }, [anchor]);

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#070B14]">
        <Loader2 size={30} className="animate-spin text-accent-soft" />
      </div>
    );
  }

  if (error || !settings) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#070B14] px-6 text-center">
        <div>
          <AlertTriangle size={32} className="mx-auto text-warm" />
          <h1 className="mt-4 font-display text-xl font-extrabold text-white">Could not load the store</h1>
          <p className="mt-2 max-w-md text-sm text-slate-400">{error}</p>
          <button onClick={() => window.location.reload()} className="mt-6 min-h-[44px] rounded-full bg-white/10 px-6 py-3 font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/15">Try again</button>
        </div>
      </div>
    );
  }

  const [a, b] = parts;
  let page;
  if (a === 'admin') page = <Admin products={products} settings={settings} orders={orders} />;
  else if (a === 'checkout') page = <Checkout productId={b} search={search} products={products} settings={settings} />;
  else if (a === 'order') page = <OrderPlaced orderRef={b} orders={orders} settings={settings} />;
  else if (a === 'product') page = <ProductDetail id={b} products={products} settings={settings} />;
  else if (a === 'products') page = <Products products={products} settings={settings} category={b} />;
  else if (a === 'guides') page = <Guides kind={b} settings={settings} />;
  else if (a === 'how-it-works') page = <HowItWorks settings={settings} />;
  else if (a === 'about') page = <About settings={settings} />;
  else if (a === 'faq') page = <Faq settings={settings} />;
  else if (a === 'contact') page = <Contact settings={settings} />;
  else page = <Home products={products} settings={settings} />;

  const isAdmin = a === 'admin';
  const isProductPage = a === 'product' && Boolean(b);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="aurora" aria-hidden="true">
        <span className="blob blob-a" /><span className="blob blob-b" /><span className="blob blob-c" />
      </div>

      <div className="relative z-10 page-shade">
        {!isAdmin && <Navbar settings={settings} products={products} onSearch={() => setSearchOpen(true)} />}
        <main>
          <Suspense fallback={<RouteFallback />}>{page}</Suspense>
        </main>
        {!isAdmin && <Footer settings={settings} products={products} />}
      </div>

      {!isAdmin && <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} products={products} settings={settings} />}
      {!isAdmin && <FloatingWhatsApp settings={settings} hideMobile={isProductPage} />}
      <BackToTop hasWhatsApp={!isAdmin} isMobileProduct={isProductPage} />
    </div>
  );
}
