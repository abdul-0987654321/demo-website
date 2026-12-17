import { ArrowRight, Check } from 'lucide-react';
import AppTile from './AppTile';
import { cardSpotlight } from '../lib/hooks';
import { categoryLabel } from '../lib/store';

export default function ProductCard({ product, settings, onOpen, index = 0 }) {
  const off = product.compareAt && product.compareAt > product.price
    ? Math.round((1 - product.price / product.compareAt) * 100)
    : 0;

  return (
    <article data-reveal={index} className="reveal glass relative flex flex-col p-5" onMouseMove={cardSpotlight}>
      <div className="flex items-start justify-between gap-3">
        <AppTile mark={product.mark} from={product.from} to={product.to} logo={product.logo} size={52} />
        {product.badge && (
          <span className="rounded-full bg-amber-400/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 ring-1 ring-amber-400/25">
            {product.badge}
          </span>
        )}
      </div>

      <p className="mt-4 text-[10px] font-semibold uppercase tracking-[.14em] text-slate-500">{categoryLabel(product.category)}</p>
      <h3 className="mt-1 font-display text-lg font-extrabold leading-snug text-white">{product.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{product.tagline}</p>

      <ul className="mt-4 space-y-1.5">
        {(product.features || []).slice(0, 3).map((f) => (
          <li key={f} className="flex items-start gap-2 text-[13px] text-slate-400">
            <Check size={13} className="mt-[3px] shrink-0 text-teal-400" />
            <span className="min-w-0">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-end gap-x-2 gap-y-1 border-t border-white/10 pt-4">
        <span className="font-display text-2xl font-extrabold text-white">{settings.currency} {product.price.toLocaleString('en-US')}</span>
        <span className="pb-1 text-xs text-slate-500">{product.unit}</span>
        {off > 0 && (
          <span className="ml-auto flex items-baseline gap-2 pb-1">
            <s className="text-xs text-slate-600">{settings.currency} {product.compareAt.toLocaleString('en-US')}</s>
            <span className="rounded bg-teal-400/15 px-1.5 py-0.5 text-[10px] font-bold text-teal-300">-{off}%</span>
          </span>
        )}
      </div>

      <button
        onClick={() => onOpen(product)}
        className="shimmer group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white/8 px-4 py-3 text-sm font-bold text-white ring-1 ring-white/12 transition hover:bg-gradient-to-r hover:from-amber-400 hover:to-amber-600 hover:text-[#070B14] hover:ring-amber-400/40 active:scale-[.98]"
      >
        Order now
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
      </button>
    </article>
  );
}
