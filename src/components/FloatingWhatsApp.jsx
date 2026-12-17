import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp({ settings }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={`https://wa.me/${settings.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Order on WhatsApp"
      className={`fixed bottom-5 right-4 z-40 inline-flex items-center gap-2.5 rounded-full bg-emerald-500 py-3.5 pl-4 pr-5 font-bold text-[#052e22] shadow-2xl shadow-emerald-500/30 transition-all duration-300 hover:brightness-110 active:scale-95 sm:bottom-7 sm:right-7 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <MessageCircle size={20} />
      <span className="hidden text-sm sm:inline">Order on WhatsApp</span>
      <span className="text-sm sm:hidden">WhatsApp</span>
    </a>
  );
}
