import { useEffect, useMemo, useRef, useState } from 'react';
import { Search as SearchIcon, X, CornerDownLeft } from 'lucide-react';
import ProductImage from './ProductImage';
import { go, useBodyLock } from '../lib/hooks';
import { getCategories } from '../lib/seed';

export default function SearchOverlay({ open, onClose, products, settings }) {
  const [q, setQ] = useState('');
  const inputRef = useRef(null);
  useBodyLock(open);

  useEffect(() => {
    if (!open) { setQ(''); return undefined; }
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return products.slice(0, 6);
    const cats = getCategories(settings);
    return products
      .filter((p) =>
        [p.name, p.tagline, p.description, cats.find((c) => c.id === p.category)?.label]
          .filter(Boolean).join(' ').toLowerCase().includes(term))
      .slice(0, 8);
  }, [q, products, settings]);

  if (!open) return null;

  const pick = (p) => { onClose(); go(`/product/${p.id}`); };

  return (
    <div className="fixed inset-0 z-[70]">
      <button aria-label="Close search" onClick={onClose} className="overlay-in absolute inset-0 bg-[#070B14]/85 backdrop-blur-md" />
      <div className="pop-in relative mx-auto mt-20 w-[min(100%-2rem,640px)] overflow-hidden rounded-2xl border border-white/14 bg-[#0B1220]/97 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-white/10 px-4">
          <SearchIcon size={18} className="shrink-0 text-accent-soft" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && results[0]) pick(results[0]); }}
            placeholder="Search products…"
            className="min-w-0 flex-1 bg-transparent py-4 text-[15px] text-white outline-none placeholder:text-slate-600"
          />
          <button onClick={onClose} aria-label="Close" className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/6 text-slate-400 transition hover:bg-white/12 hover:text-white active:scale-95"><X size={16} /></button>
        </div>

        <div className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
          {!results.length && <p className="px-3 py-8 text-center text-sm text-slate-500">No products match “{q}”.</p>}
          {results.map((p) => (
            <button key={p.id} onClick={() => pick(p)} className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-white/8">
              <ProductImage src={p.image_url} name={p.name} size={40} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-white">{p.name}</span>
                <span className="block truncate text-xs text-slate-500">{p.tagline}</span>
              </span>
              <span className="shrink-0 font-display text-sm font-bold text-accent-soft">{settings.currency} {Number(p.price).toLocaleString('en-US')}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[11px] text-slate-600">
          <span className="inline-flex items-center gap-1.5"><CornerDownLeft size={11} /> open first result</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
