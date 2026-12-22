import { ArrowLeft, Check, ShieldCheck, Clock, MessageCircle, ArrowRight, Package } from 'lucide-react';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import { SectionHead, FinalCta } from '../components/Shared';
import { go, useReveal, cardSpotlight } from '../lib/hooks';
import { getCategories } from '../lib/seed';

export default function ProductDetail({ id, products, settings }) {
  const p = products.find((x) => x.id === id);
  const ref = useReveal([id]);

  if (!p) {
    return (
      <section className="shell py-48 text-center">
        <Package size={34} className="mx-auto text-slate-600" />
        <h1 className="mt-4 font-display text-2xl font-extrabold text-white">Product not found</h1>
        <button onClick={() => go('/products')} className="mt-6 min-h-[44px] rounded-full bg-white/10 px-6 py-3 font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/16">All products</button>
      </section>
    );
  }

  const cat = getCategories(settings).find((c) => c.id === p.category);
  const off = p.compare_at > p.price ? Math.round((1 - p.price / p.compare_at) * 100) : 0;
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3);
  const tracked = Boolean(p.track_stock);
  const stockQty = Math.max(0, Number(p.stock_quantity) || 0);
  const outOfStock = tracked && stockQty === 0;
  const lowStock = tracked && stockQty >= 1 && stockQty <= 5;

  return (
    <>
      <section className="pt-[128px] pb-16 md:pt-[160px] md:pb-24">
        <div className="shell">
          <nav className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
            <button onClick={() => go('/products')} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-1 transition hover:text-white hover:underline md:min-h-0"><ArrowLeft size={14} /> Products</button>
            <span>/</span>
            {cat && <><button onClick={() => go(`/products/${cat.id}`)} className="inline-flex min-h-[44px] items-center rounded-lg px-1 transition hover:text-white hover:underline md:min-h-0">{cat.label}</button><span>/</span></>}
            <span className="text-slate-400">{p.name}</span>
          </nav>

          <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_.85fr] lg:items-start">
            <div className="sheet-up glass relative p-7 md:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <ProductImage src={p.image_url} name={p.name} size={88} rounded="20%" />
                {p.badge && <span className="rounded-full bg-accent/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-accent-soft ring-1 ring-accent-soft/25">{p.badge}</span>}
              </div>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[.16em] text-slate-500">{cat?.label}</p>
              <h1 className="mt-2 font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]">{p.name}</h1>
              <p className="mt-3 text-base leading-relaxed text-slate-400">{p.tagline}</p>
              {p.description && <p className="mt-5 whitespace-pre-line border-t border-white/10 pt-5 text-[15px] leading-relaxed text-slate-300">{p.description}</p>}

              <h2 className="mt-7 font-display text-sm font-bold uppercase tracking-wider text-white">What’s included</h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {(p.features || []).map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/15 text-success"><Check size={12} /></span>{f}
                  </li>
                ))}
              </ul>

              <dl className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                {[['Delivery', p.delivery], ['Licence term', p.unit === 'lifetime' ? 'Lifetime' : 'Yearly'], ['Availability', outOfStock ? 'Out of stock' : p.stock || 'In stock']].map(([k, v]) => (
                  <div key={k}><dt className="text-[10px] font-semibold uppercase tracking-[.14em] text-slate-500">{k}</dt><dd className={`mt-1 text-sm font-semibold ${k === 'Availability' && outOfStock ? 'text-rose-300' : 'text-white'}`}>{v}</dd></div>
                ))}
              </dl>
            </div>

            <aside className="sheet-up glass relative p-6 lg:sticky lg:top-[120px]" style={{ animationDelay: '90ms' }}>
              <div className="flex flex-wrap items-end gap-x-2.5 gap-y-1">
                <span className="font-display text-4xl font-extrabold text-white">{settings.currency} {Number(p.price).toLocaleString('en-US')}</span>
                <span className="pb-1.5 text-sm text-slate-500">{p.unit}</span>
              </div>
              {off > 0 && (
                <p className="mt-2 flex items-center gap-2 text-sm">
                  <s className="text-slate-600">{settings.currency} {Number(p.compare_at).toLocaleString('en-US')}</s>
                  <span className="rounded bg-success/15 px-2 py-0.5 text-xs font-bold text-success">Save {off}%</span>
                </p>
              )}

              {lowStock && (
                <p className="mt-3 inline-flex rounded-full bg-warm/15 px-3 py-1 text-xs font-semibold text-warm-soft ring-1 ring-warm/30">
                  Only {stockQty} left
                </p>
              )}

              {outOfStock ? (
                <button
                  type="button"
                  disabled
                  className="mt-6 min-h-[48px] w-full rounded-xl bg-white/8 px-6 py-4 font-bold text-slate-400 ring-1 ring-white/12 opacity-80"
                >
                  Out of stock
                </button>
              ) : (
                <button onClick={() => go(`/checkout/${p.id}`)} className="accent-glow shimmer mt-6 min-h-[48px] w-full rounded-xl bg-gradient-to-r from-accent-soft to-accent-deep px-6 py-4 font-bold text-white transition hover:brightness-110 active:scale-[.98]">
                  Order now
                </button>
              )}
              <a href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(`Hi, I'd like to ask about ${p.name}.`)}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-500/15 px-6 py-3.5 font-semibold text-emerald-300 ring-1 ring-emerald-400/30 transition hover:bg-emerald-500/25">
                <MessageCircle size={17} /> Ask on WhatsApp
              </a>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-slate-400">
                <li className="flex items-start gap-2.5"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-success" /> Genuine licence with warranty</li>
                <li className="flex items-start gap-2.5"><Clock size={15} className="mt-0.5 shrink-0 text-accent-soft" /> Usually delivered within minutes</li>
                <li className="flex items-start gap-2.5"><MessageCircle size={15} className="mt-0.5 shrink-0 text-emerald-400" /> Setup help included</li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {!!related.length && (
        <section className="py-16 md:py-24">
          <div className="shell">
            <SectionHead eyebrow="Related" title="More in" accent={cat?.label} tone="accent" />
            <div ref={ref} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => <ProductCard key={r.id} product={r} settings={settings} index={i} />)}
            </div>
            <button onClick={() => go('/products')} className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-lg px-1 py-2 text-sm font-semibold text-accent-soft transition hover:text-white hover:underline">
              See all products <ArrowRight size={15} />
            </button>
          </div>
        </section>
      )}

      <FinalCta settings={settings} />
    </>
  );
}
