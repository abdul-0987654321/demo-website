import { useEffect, useState } from 'react';
import { ArrowLeft, Check, ShieldCheck, Clock, ArrowRight, Package, Layers } from 'lucide-react';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import { SectionHead, FinalCta, WhatsAppIcon } from '../components/Shared';
import { go, useReveal } from '../lib/hooks';
import { getCategories, getProductPlans, formatLicenceTerm, isOutOfStock } from '../lib/seed';

export default function ProductDetail({ id, products, settings }) {
  const p = products.find((x) => x.id === id);
  const plans = getProductPlans(p);
  const [selectedPlanId, setSelectedPlanId] = useState(() => plans[0]?.id || '');
  const ref = useReveal([id]);

  useEffect(() => {
    setSelectedPlanId(plans[0]?.id || '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, p?.plans]);

  if (!p) {
    return (
      <section className="shell py-48 text-center">
        <Package size={34} className="mx-auto text-slate-600" />
        <h1 className="mt-4 font-display text-2xl font-extrabold text-white">Product not found</h1>
        <button onClick={() => go('/products')} className="mt-6 min-h-[44px] rounded-full bg-white/10 px-6 py-3 font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/16">All products</button>
      </section>
    );
  }

  const activePlan = plans.find((pl) => pl.id === selectedPlanId) || plans[0] || null;
  const activePrice = activePlan ? activePlan.price : Number(p.price);
  const activeCompare = activePlan ? activePlan.compare_at : Number(p.compare_at);
  const activeUnit = activePlan ? activePlan.unit : p.unit;
  const activeDelivery = (activePlan && activePlan.delivery) ? activePlan.delivery : p.delivery;
  const activeFeatures = (activePlan && activePlan.features.length) ? activePlan.features : (p.features || []);
  const activeLicenceTerm = formatLicenceTerm(activeUnit, activePlan?.licence_term || p.licence_term);

  const cat = getCategories(settings).find((c) => c.id === p.category);
  const off = activeCompare > activePrice ? Math.round((1 - activePrice / activeCompare) * 100) : 0;
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3);
  const tracked = Boolean(p.track_stock);
  const stockQty = Math.max(0, Number(p.stock_quantity) || 0);
  const outOfStock = isOutOfStock(p);
  const lowStock = !outOfStock && tracked && stockQty >= 1 && stockQty <= 5;
  const checkoutUrl = activePlan ? `/checkout/${p.id}?plan=${encodeURIComponent(activePlan.id)}` : `/checkout/${p.id}`;

  return (
    <>
      <section className="pt-[108px] pb-14 md:pt-[152px] md:pb-24">
        <div className="shell">
          <nav className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-slate-500 sm:text-sm">
            <button onClick={() => go('/products')} className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-1 transition hover:text-white hover:underline md:min-h-0"><ArrowLeft size={14} /> Products</button>
            <span>/</span>
            {cat && <><button onClick={() => go(`/products/${cat.id}`)} className="inline-flex min-h-[36px] items-center rounded-lg px-1 transition hover:text-white hover:underline md:min-h-0">{cat.label}</button><span>/</span></>}
            <span className="truncate text-slate-400">{p.name}</span>
          </nav>

          <div className="mt-5 grid gap-6 lg:mt-7 lg:grid-cols-[1fr_.85fr] lg:items-start lg:gap-8">
            <div className={`sheet-up glass relative min-w-0 p-5 sm:p-7 md:p-10 ${outOfStock ? 'opacity-85' : ''}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <ProductImage src={p.image_url} name={p.name} size={76} rounded="20%" />
                {outOfStock ? (
                  <span className="rounded-full bg-rose-500/20 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-300 ring-1 ring-rose-500/45">
                    Out of stock
                  </span>
                ) : (activePlan?.badge || p.badge) ? (
                  <span className="rounded-full bg-accent/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-accent-soft ring-1 ring-accent-soft/25">
                    {activePlan?.badge || p.badge}
                  </span>
                ) : null}
              </div>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[.16em] text-slate-500">{cat?.label}</p>
              <h1 className="mt-1.5 break-words font-display text-2xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]">{p.name}</h1>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">{p.tagline}</p>

              {/* Mobile / Tablet inline quick price header (mirrors desktop aside at the top!) */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-y border-white/10 py-3.5 lg:hidden">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-display text-2xl font-extrabold text-white sm:text-3xl">{settings.currency} {Number(activePrice).toLocaleString('en-US')}</span>
                  <span className="text-xs text-slate-400">{activeUnit}</span>
                </div>
                {off > 0 && (
                  <div className="flex items-center gap-2 text-xs">
                    <s className="text-slate-500">{settings.currency} {Number(activeCompare).toLocaleString('en-US')}</s>
                    <span className="rounded bg-success/15 px-2 py-0.5 font-bold text-success">Save {off}%</span>
                  </div>
                )}
              </div>

              {/* Multi-plan selector bar (when product has variants/plans) */}
              {plans.length > 0 && (
                <div className="mt-6 border-t border-white/10 pt-6">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-accent-soft">
                    <Layers size={14} /> Select your package
                  </div>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                    {plans.map((pl) => {
                      const active = activePlan?.id === pl.id;
                      return (
                        <button
                          key={pl.id}
                          type="button"
                          onClick={() => setSelectedPlanId(pl.id)}
                          className={`group relative flex min-h-[72px] flex-col items-start justify-between rounded-xl border p-3.5 text-left transition ${
                            active
                              ? 'border-accent-soft bg-accent/18 ring-1 ring-accent-soft/45'
                              : 'border-white/12 bg-white/[.03] hover:border-white/25 hover:bg-white/[.06]'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className={`font-display text-sm font-extrabold ${active ? 'text-white' : 'text-slate-200'}`}>
                              {pl.name}
                            </span>
                            {pl.badge && (
                              <span className="rounded bg-accent/25 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-violet-200">
                                {pl.badge}
                              </span>
                            )}
                          </div>
                          <div className="mt-2 flex items-baseline gap-1">
                            <span className="font-mono text-sm font-bold text-white">
                              {settings.currency} {Number(pl.price).toLocaleString('en-US')}
                            </span>
                            {pl.unit && <span className="text-[11px] text-slate-400">{pl.unit}</span>}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {p.description && <p className="mt-5 whitespace-pre-line border-t border-white/10 pt-5 text-[15px] leading-relaxed text-slate-300">{p.description}</p>}

              <h2 className="mt-7 font-display text-sm font-bold uppercase tracking-wider text-white">
                {activePlan ? `What’s included — ${activePlan.name}` : 'What’s included'}
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {activeFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/15 text-success"><Check size={12} /></span>{f}
                  </li>
                ))}
              </ul>

              <dl className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                {[
                  ['Delivery', activeDelivery],
                  ['Licence term', activeLicenceTerm],
                  ['Availability', outOfStock ? 'Out of stock' : (p.stock || 'In stock')],
                ].map(([k, v]) => (
                  <div key={k}><dt className="text-[10px] font-semibold uppercase tracking-[.14em] text-slate-500">{k}</dt><dd className={`mt-1 text-sm font-semibold ${k === 'Availability' && outOfStock ? 'text-rose-400' : 'text-white'}`}>{v}</dd></div>
                ))}
              </dl>
            </div>

            <aside className={`sheet-up glass relative p-6 lg:sticky lg:top-[120px] ${outOfStock ? 'opacity-75 grayscale-[45%]' : ''}`} style={{ animationDelay: '90ms' }}>
              {activePlan && (
                <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-1 text-[11px] font-semibold text-accent-soft ring-1 ring-accent-soft/25">
                  {activePlan.name}
                </p>
              )}
              <div className="flex flex-wrap items-end gap-x-2.5 gap-y-1">
                <span className="font-display text-4xl font-extrabold text-white">{settings.currency} {Number(activePrice).toLocaleString('en-US')}</span>
                <span className="pb-1.5 text-sm text-slate-500">{activeUnit}</span>
              </div>
              {off > 0 && (
                <p className="mt-2 flex items-center gap-2 text-sm">
                  <s className="text-slate-600">{settings.currency} {Number(activeCompare).toLocaleString('en-US')}</s>
                  <span className="rounded bg-success/15 px-2 py-0.5 text-xs font-bold text-success">Save {off}%</span>
                </p>
              )}

              {outOfStock && (
                <p className="mt-3 inline-flex rounded-full bg-rose-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-rose-300 ring-1 ring-rose-500/40">
                  Out of stock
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
                  className="mt-6 min-h-[48px] w-full cursor-not-allowed rounded-xl bg-slate-700/60 px-6 py-4 font-bold text-slate-300 ring-1 ring-white/10"
                >
                  Out of stock
                </button>
              ) : (
                <button onClick={() => go(checkoutUrl)} className="accent-glow shimmer mt-6 min-h-[48px] w-full rounded-xl bg-gradient-to-r from-accent-soft to-accent-deep px-6 py-4 font-bold text-white transition hover:brightness-110 active:scale-[.98]">
                  Order now
                </button>
              )}
              <a href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(`Hi, I'd like to ask about ${p.name}${activePlan ? ` (${activePlan.name})` : ''}.`)}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-500/15 px-6 py-3.5 font-semibold text-emerald-300 ring-1 ring-emerald-400/30 transition hover:bg-emerald-500/25">
                <WhatsAppIcon size={17} /> Ask on WhatsApp
              </a>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-slate-400">
                <li className="flex items-start gap-2.5"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-success" /> Genuine licence with warranty</li>
                <li className="flex items-start gap-2.5"><Clock size={15} className="mt-0.5 shrink-0 text-accent-soft" /> Usually delivered within minutes</li>
                <li className="flex items-start gap-2.5"><WhatsAppIcon size={15} className="mt-0.5 shrink-0 text-emerald-400" /> Setup help included</li>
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

      {/* Mobile / Tablet sticky bottom bar (clean & iOS safe-area aware) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/12 bg-[#070B14]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold text-slate-400">
              {p.name}{activePlan ? ` · ${activePlan.name}` : ''}
            </p>
            <p className="flex items-baseline gap-1.5 font-display text-lg font-extrabold text-white">
              <span>{settings.currency} {Number(activePrice).toLocaleString('en-US')}</span>
              <span className="text-xs font-normal text-slate-400">{activeUnit}</span>
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(`Hi, I'd like to ask about ${p.name}${activePlan ? ` (${activePlan.name})` : ''}.`)}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Ask on WhatsApp"
              className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-500/18 text-emerald-300 ring-1 ring-emerald-400/35 transition hover:bg-emerald-500/28"
            >
              <WhatsAppIcon size={18} />
            </a>
            {outOfStock ? (
              <button type="button" disabled className="min-h-[44px] cursor-not-allowed rounded-xl bg-slate-700/60 px-4 py-2.5 text-sm font-bold text-slate-300 ring-1 ring-white/10">
                Out of stock
              </button>
            ) : (
              <button onClick={() => go(checkoutUrl)} className="accent-glow shimmer min-h-[44px] rounded-xl bg-gradient-to-r from-accent-soft to-accent-deep px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-110 active:scale-[.97]">
                Order now
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
