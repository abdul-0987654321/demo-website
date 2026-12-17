import { useMemo, useState } from 'react';
import ProductCard from './ProductCard';
import { CATEGORIES } from '../lib/store';
import { useReveal } from '../lib/hooks';

export default function Catalog({ products, settings, onOpen }) {
  const [active, setActive] = useState('all');
  const revealRef = useReveal();

  const tabs = useMemo(() => {
    const used = CATEGORIES.filter((c) => products.some((p) => p.category === c.id));
    return [{ id: 'all', label: 'All' }, ...used];
  }, [products]);

  const shown = active === 'all' ? products : products.filter((p) => p.category === active);

  return (
    <section id="catalog" className="scroll-mt-24 py-20 md:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[.2em] text-amber-400">Catalog</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Top picks at <span className="text-grad">local prices</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Every licence is genuine and delivered with a warranty. Pick a product, pay, and send the receipt on WhatsApp — delivery is usually within minutes.
          </p>
        </div>

        <div className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              aria-pressed={active === t.id}
              className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                active === t.id
                  ? 'bg-gradient-to-r from-amber-400 to-amber-600 text-[#070B14] shadow-lg shadow-amber-500/20'
                  : 'bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div ref={revealRef} key={active} className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <ProductCard key={p.id} product={p} settings={settings} onOpen={onOpen} index={i} />
          ))}
        </div>

        {!shown.length && (
          <p className="mt-10 rounded-2xl border border-dashed border-white/15 p-10 text-center text-slate-500">
            No products in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
