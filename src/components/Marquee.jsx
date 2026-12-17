import { Check } from 'lucide-react';

const ITEMS = ['Warranty on Every Order', '5,000+ Customers', '100% Genuine', 'Instant Delivery', 'WhatsApp Support', 'Local Prices'];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-white/[.03] py-3">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#070B14] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#070B14] to-transparent" />
      <div className="marquee" aria-hidden="true">
        {row.map((t, i) => (
          <span key={i} className="flex shrink-0 items-center gap-2 px-6 text-sm font-medium text-slate-300">
            <Check size={14} className="text-teal-400" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
