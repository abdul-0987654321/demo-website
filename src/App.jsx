import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Catalog from './components/Catalog';
import { HowItWorks, TrustStrip, BusinessBanner, Faq, Footer } from './components/Sections';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Checkout from './pages/Checkout';
import OrderPlaced from './pages/OrderPlaced';
import Admin from './pages/Admin';
import { useStore, useRoute, go } from './lib/hooks';

export default function App() {
  const { products, settings, orders } = useStore();
  const { head, tail } = useRoute();

  /* cursor spotlight — pointer devices only */
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return undefined;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
        document.documentElement.style.setProperty('--my', `${e.clientY}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);

  const buy = (product) => go(`/checkout/${product.id}`);
  const shop = () => {
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else go('/');
  };

  let page;
  if (head === 'admin') {
    page = <Admin products={products} settings={settings} orders={orders} />;
  } else if (head === 'checkout') {
    page = <Checkout productId={tail} products={products} settings={settings} />;
  } else if (head === 'order') {
    page = <OrderPlaced orderRef={tail} orders={orders} settings={settings} />;
  } else {
    page = (
      <>
        <Hero settings={settings} products={products} onShop={shop} onFeatured={buy} />
        <Marquee />
        <Catalog products={products} settings={settings} onOpen={buy} />
        <TrustStrip />
        <HowItWorks />
        <BusinessBanner onQuote={() => go('/checkout/business-quote')} />
        <Faq />
      </>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="aurora" aria-hidden="true">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="blob blob-c" />
      </div>
      <div className="spotlight" aria-hidden="true" />

      <div className="relative z-10">
        <Navbar settings={settings} />
        <main>{page}</main>
        <Footer settings={settings} />
      </div>

      <FloatingWhatsApp settings={settings} />
    </div>
  );
}
