import { ArrowRight, Check } from 'lucide-react';
import ProductImage from './ProductImage';
import { cardSpotlight, go } from '../lib/hooks';
import { getCategories, getProductPlans, isOutOfStock } from '../lib/seed';

export default function ProductCard({ product: p, settings, index = 0 }) {
  const plans = getProductPlans(p);
  const lowestPlan = plans.length
    ? plans.reduce((min, cur) => (cur.price < min.price ? cur : min), plans[0])
    : null;

  const displayPrice = lowestPlan ? lowestPlan.price : Number(p.price);
  const displayCompare = lowestPlan ? lowestPlan.compare_at : Number(p.compare_at);
  const displayUnit = lowestPlan ? lowestPlan.unit : p.unit;
  const off = displayCompare > displayPrice ? Math.round((1 - displayPrice / displayCompare) * 100) : 0;

  const cat = getCategories(settings).find((c) => c.id === p.category)?.label ?? (p.category || 'Other');
  const tracked = Boolean(p.track_stock);
  const stockQty = Math.max(0, Number(p.stock_quantity) || 0);
  const outOfStock = isOutOfStock(p);
  const lowStock = !outOfStock && tracked && stockQty >= 1 && stockQty <= 5;

  return (
    <article
      data-reveal={index}
      className={`reveal product-card relative flex flex-col p-5 sm:p-6 ${outOfStock ? 'opacity-60 grayscale-[60%]' : ''}`}
      onMouseMove={cardSpotlight}
    >
      <div className="flex items-start justify-between gap-3">
        <ProductImage src={p.image_url} name={p.name} size={54} rounded="8px" />
        {outOfStock ? (
          <span className="rounded-md bg-rose-500/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-rose-300 ring-1 ring-rose-500/45">
            Out of stock
          </span>
        ) : p.badge ? (
          <span className="rounded-md bg-accent/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-soft ring-1 ring-accent-soft/25">
            {p.badge}
          </span>
        ) : plans.length > 1 ? (
          <span className="rounded-md bg-white/8 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-300 ring-1 ring-white/15">
            {plans.length} plans
          </span>
        ) : null}
      </div>

      <p className="mt-4 text-[10px] font-semibold uppercase tracking-[.14em] text-slate-500">{cat}</p>
      <button onClick={() => go(`/product/${p.id}`)} className="mt-1 inline-flex min-h-[44px] items-center text-left font-display text-lg font-extrabold leading-snug text-white transition-colors hover:text-accent-soft">{p.name}</button>
      <p className="clamp-2 mt-2 text-sm leading-relaxed text-slate-400">{p.tagline}</p>

      <ul className="mt-4 space-y-1.5">
        {(p.features || []).slice(0, 3).map((f) => (
          <li key={f} className="flex items-start gap-2 text-[13px] text-slate-400">
            <Check size={13} className="mt-[3px] shrink-0 text-success" /><span className="min-w-0">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        {lowStock && (
          <p className="mt-4 text-xs font-semibold text-warm-soft">Only {stockQty} left</p>
        )}

        <div className={`${lowStock ? 'mt-2' : 'mt-5'} flex flex-wrap items-end gap-x-2 gap-y-1 border-t border-white/10 pt-4`}>
          {lowestPlan && plans.length > 1 && <span className="pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">From</span>}
          <span className="font-display text-2xl font-extrabold text-white">{settings.currency} {Number(displayPrice).toLocaleString('en-US')}</span>
          <span className="pb-1 text-xs text-slate-500">{displayUnit}</span>
          {off > 0 && (
            <span className="ml-auto flex items-baseline gap-2 pb-1">
              <s className="text-xs text-slate-600">{settings.currency} {Number(displayCompare).toLocaleString('en-US')}</s>
              <span className="rounded bg-success/15 px-1.5 py-0.5 text-[10px] font-bold text-success">-{off}%</span>
            </span>
          )}
        </div>

        <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
          {outOfStock ? (
            <button
              type="button"
              disabled
              className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center rounded-lg bg-slate-700/60 px-4 py-3 text-sm font-semibold text-slate-300 ring-1 ring-white/10"
            >
              Out of stock
            </button>
          ) : (
            <button onClick={() => go(`/checkout/${p.id}`)} className="accent-glow shimmer group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent-soft to-accent-deep px-4 py-3 text-sm font-bold text-white transition hover:brightness-110 active:scale-[.97]">
              Order now <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </button>
          )}
          <button onClick={() => go(`/product/${p.id}`)} className="min-h-[44px] rounded-lg bg-white/8 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/12 transition hover:bg-white/14 hover:ring-white/25 active:scale-[.98]">Details</button>
        </div>
      </div>
    </article>
  );
}
