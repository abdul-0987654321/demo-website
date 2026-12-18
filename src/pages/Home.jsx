import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronRight, MessageCircle, Star, ShieldCheck, Zap, Check, X, Clock, BadgeCheck, Headphones, Wallet, Building2, Quote, MousePointerClick, CreditCard, PackageCheck, Palette, FileSpreadsheet, Monitor, Sparkles, Shield, Images, Layers } from 'lucide-react';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import { SectionHead, MissingSoftware, FinalCta } from '../components/Shared';
import { go, useCounter, useReveal, useParallax, useLogoTilt, cardSpotlight, asset } from '../lib/hooks';
import { CATEGORIES } from '../lib/seed';

const CATEGORY_ICONS = {
  creative: Palette,
  office: FileSpreadsheet,
  os: Monitor,
  ai: Sparkles,
  security: Shield,
  assets: Images,
  bundle: Layers,
};

const ORBIT_ICONS = [
  { src: 'brand/orbit/word-processor.svg', dur: '26s', angle: '0deg' },
  { src: 'brand/orbit/spreadsheet.svg', dur: '33s', angle: '60deg' },
  { src: 'brand/orbit/image-editor.svg', dur: '29s', angle: '120deg' },
  { src: 'brand/orbit/vector-editor.svg', dur: '38s', angle: '180deg' },
  { src: 'brand/orbit/video-editor.svg', dur: '31s', angle: '240deg' },
  { src: 'brand/orbit/operating-system.svg', dur: '42s', angle: '300deg' },
];

function Stat({ to, suffix, label }) {
  const [ref, v] = useCounter(to);
  return (
    <div ref={ref}>
      <div className="font-display text-2xl font-extrabold text-white sm:text-3xl">{v.toLocaleString('en-US')}<span className="text-accent-soft">{suffix}</span></div>
      <div className="mt-0.5 text-[11px] uppercase tracking-[.14em] text-slate-500">{label}</div>
    </div>
  );
}

/* ---------------- hero ---------------- */
function Hero({ settings, products }) {
  const deals = useMemo(() => {
    const f = products.filter((p) => p.featured);
    return (f.length ? f : products).slice(0, 5);
  }, [products]);

  const [dealIndex, setDealIndex] = useState(0);
  const [dealPaused, setDealPaused] = useState(false);
  const [heroInView, setHeroInView] = useState(true);
  const heroRef = useRef(null);
  const px = useParallax(26);
  const logoTilt = useLogoTilt(18);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      setHeroInView(entry.isIntersecting);
    }, { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (dealIndex >= deals.length) setDealIndex(0);
  }, [deals.length, dealIndex]);

  useEffect(() => {
    if (deals.length <= 1 || dealPaused || !heroInView) return undefined;
    const id = setInterval(() => {
      setDealIndex((i) => (i + 1) % deals.length);
    }, 5000);
    return () => clearInterval(id);
  }, [deals.length, dealPaused, heroInView]);

  const deal = deals[dealIndex] ?? deals[0];
  const nextDeal = (e) => {
    e.stopPropagation();
    if (deals.length > 1) setDealIndex((i) => (i + 1) % deals.length);
  };

  return (
    <section ref={heroRef} className="relative border-b border-white/[0.06] pt-[128px] pb-16 sm:pt-[156px] sm:pb-20 lg:pt-[180px] lg:pb-24">
      <div className="shell grid items-start gap-12 lg:grid-cols-[1.22fr_1fr] lg:gap-12 xl:gap-16">
        <div className="min-w-0 lg:pt-4">
          <div className="rise inline-flex items-center gap-2 rounded-full border border-accent-soft/25 bg-accent/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[.14em] text-accent-soft" style={{ animationDelay: '60ms' }}>
            <Zap size={12} /> Instant delivery · Demo store
          </div>
          <h1 className="rise mt-6 font-display text-[2.65rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-white sm:text-6xl md:mt-7 lg:text-[4.85rem] xl:text-[5.5rem]" style={{ animationDelay: '140ms' }}>
            Authentic Software.<br /><span className="text-grad">Unbeatable Prices.</span>
          </h1>
          <p className="rise mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg md:mt-8 lg:text-xl" style={{ animationDelay: '220ms' }}>
            Genuine licences and keys, made accessible. {settings.tagline}
          </p>
          <div className="rise mt-9 flex flex-col gap-3.5 sm:flex-row md:mt-11" style={{ animationDelay: '300ms' }}>
            <button onClick={() => go('/products')} className="accent-glow shimmer group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-soft to-accent-deep px-8 py-4 font-bold text-white transition hover:brightness-110 active:scale-[.97]">
              Browse products <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
            <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-emerald-500 px-8 py-4 font-bold text-[#052e22] shadow-xl shadow-emerald-500/20 transition hover:bg-emerald-400 active:scale-[.98]">
              <MessageCircle size={18} /> Order on WhatsApp
            </a>
          </div>
          <div className="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm md:mt-10" style={{ animationDelay: '380ms' }}>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <span className="flex text-accent-soft">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={13} fill="currentColor" />)}</span>
              <strong className="text-white">5,000+</strong> happy customers
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-400"><ShieldCheck size={15} className="text-success" /> Official licences. Never cracked.</span>
          </div>
          <div className="rise mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8 md:mt-12 md:pt-10" style={{ animationDelay: '460ms' }}>
            <Stat to={5000} suffix="+" label="Customers" />
            <Stat to={100} suffix="%" label="Genuine" />
            <Stat to={12} suffix="m" label="Warranty" />
          </div>
        </div>

        {/* cursor-following orbit + decorative app icons + centered deal card below */}
        <div className={`relative z-10 min-w-0 w-full lg:mt-6 lg:-mb-16 lg:translate-x-4 xl:mt-8 xl:-mb-20 xl:translate-x-6 ${heroInView ? '' : 'paused-offscreen'}`}>
          <div className="mx-auto flex w-full max-w-[360px] flex-col items-center sm:max-w-[390px] lg:ml-auto lg:mr-0 lg:max-w-[460px] xl:max-w-[500px]">
            <div className="relative w-full max-w-[264px] sm:max-w-[390px] lg:max-w-none" style={{ perspective: '900px' }}>
              <div ref={px} className="parallax relative aspect-square">
                <div aria-hidden="true" className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,.40)_0%,rgba(255,107,87,.14)_44%,transparent_72%)]" />
                <div aria-hidden="true" className="pointer-events-none absolute inset-[8.6%] hidden rounded-full border border-white/8 sm:block" />
                <div aria-hidden="true" className="pointer-events-none absolute inset-[23.5%] rounded-full border border-white/8" />

                <div aria-hidden="true" className="pointer-events-none absolute inset-[6%] select-none">
                  {ORBIT_ICONS.map((icon) => (
                    <div
                      key={icon.src}
                      className="orbit-arm"
                      style={{ '--orbit-dur': icon.dur, '--orbit-start': icon.angle }}
                    >
                      <div className="absolute left-1/2 top-[3%] -translate-x-1/2 -translate-y-1/2">
                        <div
                          className="orbit-counter"
                          style={{ '--orbit-dur': icon.dur, '--orbit-start': icon.angle }}
                        >
                          <img
                            src={asset(icon.src)}
                            alt=""
                            width={52}
                            height={52}
                            loading="eager"
                            decoding="async"
                            draggable="false"
                            className="h-10 w-10 rounded-xl shadow-[0_14px_34px_-10px_rgba(0,0,0,.85)] ring-1 ring-white/15 sm:h-[52px] sm:w-[52px]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pointer-events-none absolute inset-0 grid place-items-center">
                  <div ref={logoTilt} className="logo-tilt">
                    <div className="pulse-ring logo-sweep relative grid h-28 w-28 place-items-center rounded-[26%] bg-gradient-to-br from-accent-soft via-accent to-accent-deep shadow-[0_28px_72px_-16px_rgba(124,58,237,.88),0_0_46px_-10px_rgba(255,107,87,.25)] ring-1 ring-white/25 sm:h-44 sm:w-44 lg:h-[202px] lg:w-[202px]">
                      {settings.logo_url
                        ? <img src={asset(settings.logo_url)} alt="" width={112} height={112} loading="eager" decoding="async" className="relative z-[1] h-[56%] w-[56%] object-contain" />
                        : <span className="relative z-[1] font-display text-5xl font-extrabold text-gold sm:text-7xl lg:text-[5.25rem]">{settings.store_name.charAt(0)}</span>}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {deal && (
              <div
                role="button"
                tabIndex={0}
                onClick={() => go(`/product/${deal.id}`)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(`/product/${deal.id}`); } }}
                onMouseEnter={() => setDealPaused(true)}
                onMouseLeave={() => setDealPaused(false)}
                className="glass relative mx-auto mt-5 flex w-full max-w-[360px] items-center gap-3 p-3.5 text-left hover:border-accent-soft/45 sm:mt-6"
              >
                <div key={deal.id} className="deal-fade flex min-w-0 flex-1 items-center gap-3">
                  <ProductImage src={deal.image_url} name={deal.name} size={44} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[9px] font-bold uppercase tracking-[.16em] text-accent-soft">Featured deal</span>
                    <span className="block truncate text-sm font-bold text-white">{deal.name}</span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block font-display text-base font-extrabold text-white">{settings.currency} {Number(deal.price).toLocaleString('en-US')}</span>
                    <span className="block text-[10px] text-slate-500">{deal.unit}</span>
                  </span>
                </div>
                {deals.length > 1 && (
                  <button
                    type="button"
                    onClick={nextDeal}
                    aria-label="Next featured deal"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/6 text-slate-300 ring-1 ring-white/12 transition hover:bg-accent/20 hover:text-accent-soft hover:ring-accent-soft/40 active:scale-95"
                  >
                    <ChevronRight size={16} />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- categories ---------------- */
function Categories({ products, extraTop = false }) {
  const ref = useReveal();
  const cats = CATEGORIES.map((c) => ({ ...c, n: products.filter((p) => p.category === c.id).length })).filter((c) => c.n);
  return (
    <section className={extraTop ? 'pt-20 pb-20 sm:pt-28 md:pt-32 md:pb-28 lg:pt-44 lg:pb-32' : 'py-20 md:py-28 lg:py-32'}>
      <div className="shell">
        <SectionHead eyebrow="Categories" title="Shop by" accent="category" lead="Everything we stock, grouped by what you actually need it for." />
        <div ref={ref} className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 xl:grid-cols-4">
          {cats.map((c, i) => {
            const CatIcon = CATEGORY_ICONS[c.id] || Layers;
            return (
              <button key={c.id} data-reveal={i} onClick={() => go(`/products/${c.id}`)} className="reveal glass group relative min-h-[44px] p-6 text-left" onMouseMove={cardSpotlight}>
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-warm/15 text-accent-soft ring-1 ring-white/10">
                  <CatIcon size={19} />
                </span>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-base font-extrabold text-white transition-colors group-hover:text-accent-soft">{c.label}</h3>
                  <ArrowRight size={16} className="mt-1 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-accent-soft" />
                </div>
                <p className="clamp-2 mt-2 text-sm leading-relaxed text-slate-400">{c.blurb}</p>
                <p className="mt-4 text-xs font-semibold text-accent-soft">{c.n} product{c.n === 1 ? '' : 's'}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- why choose ---------------- */
const WHY = [
  { icon: BadgeCheck, title: '100% genuine', body: 'Official licences only. Nothing cracked, nothing patched, nothing that breaks at the next update.' },
  { icon: Clock, title: 'Instant delivery', body: 'Most orders are delivered within minutes of the payment receipt being confirmed.' },
  { icon: Wallet, title: 'Local payment', body: 'Pay by mobile wallet or bank transfer in rupees. No foreign card needed.' },
  { icon: Headphones, title: 'Real support', body: 'A person answers on WhatsApp. Setup and activation help is included.' },
];

function WhyChoose({ settings }) {
  const ref = useReveal();
  return (
    <section className="py-20 md:py-28 lg:py-32">
      <div className="shell">
        <SectionHead eyebrow="Why us" title={`Why choose ${settings.store_name}`} tone="warm" />
        <div ref={ref} className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <div key={w.title} data-reveal={i} className="reveal glass relative p-6" onMouseMove={cardSpotlight}>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-warm/15 text-accent-soft ring-1 ring-white/10"><w.icon size={19} /></span>
              <h3 className="mt-4 font-display text-base font-bold text-white">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{w.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- genuine vs cracked ---------------- */
const CRACKED = ['Breaks after the next update', 'Bundled malware and keyloggers', 'No support if anything goes wrong', 'Cannot be used for client work', 'Bank and account details at risk'];
const GENUINE = ['Updates normally, forever', 'Clean official installer', 'WhatsApp support included', 'Safe for commercial work', 'Warranty and replacement'];

function Comparison({ settings }) {
  const ref = useReveal();
  return (
    <section className="py-20 md:py-28 lg:py-32">
      <div className="shell">
        <SectionHead eyebrow="Comparison" title="Genuine vs" accent="cracked" lead="Cracked software looks free until it costs you a client, a deadline or a bank account." />
        <div ref={ref} className="mt-12 grid gap-5 md:mt-14 lg:grid-cols-2">
          <div data-reveal={0} className="reveal rounded-2xl border border-rose-500/25 bg-rose-500/[.06] p-6 md:p-8">
            <h3 className="font-display text-lg font-extrabold text-rose-300">Cracked software</h3>
            <ul className="mt-4 space-y-3">
              {CRACKED.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-rose-500/20 text-rose-300"><X size={12} /></span>{c}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal={1} className="reveal rounded-2xl border border-success/30 bg-success/[.07] p-6 md:p-8">
            <h3 className="font-display text-lg font-extrabold text-success">{settings.store_name}</h3>
            <ul className="mt-4 space-y-3">
              {GENUINE.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/20 text-success"><Check size={12} /></span>{c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- reviews ---------------- */
const REVIEWS = [
  { name: 'Hamza A.', handle: '@hamza.designs', text: 'Ordered the creative suite at 11pm and had my activation before midnight. Everything updates normally, which is more than I can say for what I was using before.', product: 'DesignSuite Pro', stars: 5 },
  { name: 'Sana K.', handle: '@sana.studio', text: 'I was nervous about paying by transfer first, but the order reference and the WhatsApp reply made it feel proper. Second order now.', product: 'CloudOffice 365', stars: 5 },
  { name: 'Bilal R.', handle: '@bilalrehman', text: 'Key worked on the first try and they walked me through the clean install on WhatsApp. Did not expect that for the price.', product: 'OS Pro Workstation', stars: 5 },
  { name: 'Ayesha M.', handle: '@ayesha.makes', text: 'The bundle saved me about half of what three separate subscriptions were costing. Single invoice too, which my accountant liked.', product: 'Studio Mega Bundle', stars: 5 },
  { name: 'Usman T.', handle: '@usman.tech', text: 'Had one key stop working after a motherboard change. Messaged them, replaced the same day, no argument.', product: 'OS Home Edition', stars: 5 },
  { name: 'Fatima Z.', handle: '@fatima.writes', text: 'Delivery was genuinely within minutes. I have paid five times more elsewhere and waited two days.', product: 'WriterAI Plus', stars: 5 },
];

function Reviews() {
  const ref = useReveal();
  return (
    <section className="py-20 md:py-28 lg:py-32">
      <div className="shell">
        <SectionHead eyebrow="Reviews" title="What customers" accent="say" tone="warm-soft" lead="Sample reviews shown for this demo." />
        <div ref={ref} className="mt-12 grid gap-5 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <figure key={r.handle} data-reveal={i} className="reveal glass relative flex flex-col p-6" onMouseMove={cardSpotlight}>
              <Quote size={22} className="text-warm/60" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{r.text}</blockquote>
              <div className="mt-4 flex text-warm-soft">{Array.from({ length: r.stars }).map((_, k) => <Star key={k} size={13} fill="currentColor" />)}</div>
              <figcaption className="mt-4 border-t border-white/10 pt-4">
                <p className="text-sm font-bold text-white">{r.name}</p>
                <p className="text-xs text-slate-500">{r.handle} · bought {r.product}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- how it works (short) ---------------- */
const STEPS = [
  { icon: MousePointerClick, title: 'Pick your product', body: 'Browse the catalog and choose the licence that fits. Every price is shown up front.' },
  { icon: CreditCard, title: 'Pay & send receipt', body: 'Our account details appear at checkout with your order reference. Pay, then send the screenshot on WhatsApp.' },
  { icon: PackageCheck, title: 'Get activated', body: 'We verify and deliver your key or account, usually within minutes, with setup help included.' },
];

function HowShort() {
  const ref = useReveal();
  return (
    <section className="py-20 md:py-28 lg:py-32">
      <div className="shell">
        <SectionHead eyebrow="How it works" title="Three steps," accent="minutes not days" tone="warm" />
        <div ref={ref} className="mt-12 grid gap-5 md:mt-14 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.title} data-reveal={i} className="reveal glass relative p-6" onMouseMove={cardSpotlight}>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-warm/15 text-accent-soft ring-1 ring-white/10"><s.icon size={19} /></span>
                <span className="font-mono text-xs font-semibold text-slate-600">0{i + 1}</span>
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.body}</p>
            </div>
          ))}
        </div>
        <button onClick={() => go('/how-it-works')} className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-lg px-1 py-2 text-sm font-semibold text-accent-soft transition hover:text-white hover:underline">
          See the full walkthrough <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
}

/* ---------------- payment methods ---------------- */
function Payments({ settings }) {
  const ref = useReveal();
  return (
    <section className="py-20 md:py-28 lg:py-32">
      <div className="shell">
        <SectionHead eyebrow="Payment" title="How you can" accent="pay" lead="Local methods in rupees. No foreign card required." />
        <div ref={ref} className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-14">
          {settings.payments.map((m, i) => (
            <div key={m.id} data-reveal={i} className="reveal glass relative p-6" onMouseMove={cardSpotlight}>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/8 text-accent-soft ring-1 ring-white/10">
                {m.id === 'bank' ? <Building2 size={19} /> : <Wallet size={19} />}
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-white">{m.label}</h3>
              <p className="mt-1.5 text-sm text-slate-400">{m.note}</p>
              <p className="mt-3 text-xs text-slate-500">Full account details are shown on screen once you place an order.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- business ---------------- */
function Business() {
  return (
    <section className="py-16 md:py-24">
      <div className="shell">
        <div className="glass relative overflow-hidden p-8 md:p-12" onMouseMove={cardSpotlight}>
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 hidden h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,.24),transparent_68%)] sm:block" />
          <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-accent-soft">For businesses</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">Licensing 5 seats or more?</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">Volume pricing across workstation, office and creative licences, delivered on a single invoice with one point of contact and setup support for your team.</p>
            </div>
            <button onClick={() => go('/checkout/business-quote')} className="accent-glow shimmer min-h-[48px] shrink-0 rounded-full bg-gradient-to-r from-accent-soft to-accent-deep px-7 py-4 font-bold text-white transition hover:brightness-110 active:scale-[.97]">
              Request business quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- page ---------------- */
export default function Home({ products, settings }) {
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const best = products.filter((p) => p.best_seller).slice(0, 3);
  const refA = useReveal();
  const refB = useReveal();

  return (
    <>
      <Hero settings={settings} products={products} />

      {!!featured.length && (
        <section className="pt-20 pb-20 sm:pt-28 md:pt-32 md:pb-28 lg:pt-36 lg:pb-32">
          <div className="shell">
            <SectionHead eyebrow="Featured" title="Top picks at" accent="local prices" lead="Our most ordered licences, priced for this market." />
            <div ref={refA} className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 xl:grid-cols-4">
              {featured.map((p, i) => <ProductCard key={p.id} product={p} settings={settings} index={i} />)}
            </div>
          </div>
        </section>
      )}

      <Categories products={products} extraTop={!featured.length} />
      <MissingSoftware settings={settings} />

      {!!best.length && (
        <section className="py-20 md:py-28 lg:py-32">
          <div className="shell">
            <SectionHead eyebrow="Best sellers" title="What people buy" accent="most" tone="warm" />
            <div ref={refB} className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
              {best.map((p, i) => <ProductCard key={p.id} product={p} settings={settings} index={i} />)}
            </div>
          </div>
        </section>
      )}

      <WhyChoose settings={settings} />
      <Comparison settings={settings} />
      <Reviews />
      <HowShort />
      <Payments settings={settings} />
      <Business />
      <FinalCta settings={settings} />
    </>
  );
}
