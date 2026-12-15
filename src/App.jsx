import { useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SpotlightPlans from './components/SpotlightPlans';
import CatalogSection from './components/CatalogSection';
import ComparisonSection from './components/ComparisonSection';
import HowItWorks from './components/HowItWorks';
import BusinessBanner from './components/BusinessBanner';
import ReviewsSection from './components/ReviewsSection';
import FaqAndFooter from './components/FaqAndFooter';
import OrderModal from './components/OrderModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { HERO_QUICK_DEALS } from './data/catalog';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const pageSpotlightRef = useRef(null);

  const handlePageMouseMove = (e) => {
    const el = pageSpotlightRef.current;
    if (!el) return;
    el.style.setProperty('--mouse-x', `${e.clientX}px`);
    el.style.setProperty('--mouse-y', `${e.clientY}px`);
  };

  const openOrderModal = (product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const openQuickOrder = () => {
    openOrderModal(HERO_QUICK_DEALS[0]);
  };

  const openBusinessQuote = () => {
    openOrderModal({
      id: 'business-bulk-quote',
      name: 'Volume Licensing (5+ Seats)',
      price: 'Custom Bulk Quote',
      subtitle: 'Workstation OS · CloudOffice · Desktop Plus · DesignSuite + Invoice',
      isBusinessQuote: true,
    });
  };

  return (
    <div
      onMouseMove={handlePageMouseMove}
      className="relative min-h-screen overflow-x-clip bg-[#070B14] text-slate-100"
    >
      {/* Global Fixed Cursor Aurora Spotlight */}
      <div
        ref={pageSpotlightRef}
        aria-hidden="true"
        className="cursor-spotlight pointer-events-none fixed inset-0 z-0 opacity-75"
      />

      <div className="relative z-10">
        <Navbar onOpenQuickOrder={openQuickOrder} />

        <main>
          <Hero onSelectProduct={openOrderModal} />
          <SpotlightPlans onSelectProduct={openOrderModal} />
          <CatalogSection onSelectProduct={openOrderModal} />
          <ComparisonSection />
          <HowItWorks />
          <BusinessBanner onRequestBusinessQuote={openBusinessQuote} />
          <ReviewsSection />
          <FaqAndFooter onOpenQuickOrder={openQuickOrder} />
        </main>
      </div>

      <FloatingWhatsApp />

      <OrderModal
        isOpen={modalOpen}
        product={selectedProduct}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
