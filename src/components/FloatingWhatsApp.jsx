import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/catalog';

export default function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello NovaKey Digital (Demo)! I would like to chat about a demo software license.'
  )}`;

  return (
    <div className="fixed right-4 bottom-4 z-40 flex items-center gap-3 sm:right-6 sm:bottom-6">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative flex items-center"
      >
        {/* Hover Tooltip */}
        <span className="pointer-events-none mr-3 hidden translate-x-2 rounded-xl border border-amber-400/35 bg-[#0F172A]/95 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-amber-200 opacity-0 shadow-xl backdrop-blur-md transition-all duration-250 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block">
          Chat on WhatsApp
        </span>

        {/* Pulsing Emerald/Gold Ring */}
        <span
          aria-hidden="true"
          className="animate-pulse-ring absolute inset-0 rounded-full bg-gradient-to-tr from-teal-400/60 to-amber-400/60"
        />

        {/* Button Core */}
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/45 bg-gradient-to-br from-teal-500 via-emerald-500 to-amber-500 text-slate-950 shadow-[0_12px_30px_-6px_rgba(20,184,166,0.65)] transition-transform duration-200 group-hover:scale-110 group-active:scale-95 sm:h-13 sm:w-13">
          <MessageCircle className="h-5 w-5 fill-slate-950/15 stroke-[2.2] sm:h-6 sm:w-6" />
        </span>
      </a>
    </div>
  );
}
