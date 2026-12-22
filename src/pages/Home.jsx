import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronRight, MessageCircle, Star, Zap, Check, X, Clock, BadgeCheck, Headphones, Wallet, Building2, Quote, MousePointerClick, CreditCard, PackageCheck, Palette, FileSpreadsheet, Monitor, Sparkles, Shield, Images, Layers } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { SectionHead, MissingSoftware, FinalCta } from '../components/Shared';
import { go, useCounter, useReveal, useLogoTilt, cardSpotlight } from '../lib/hooks';
import { getCategories, getContent } from '../lib/seed';

const CATEGORY_ICONS = {
  creative: Palette,
  office: FileSpreadsheet,
  os: Monitor,
  ai: Sparkles,
  security: Shield,
  assets: Images,
  bundle: Layers,
};

const HERO_SHORTCUTS = [
  { id: 'creative', code: 'CR', label: 'Creative' },
  { id: 'office', code: 'OF', label: 'Office' },
  { id: 'security', code: 'SE', label: 'Security' },
  { id: 'bundle', code: 'BN', label: 'Bundles' },
];

function cardSerial(id = '') {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < id.length; i++) {
    const c = id.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
    h2 = Math.imul(h2 ^ (c + i * 17), 2246822519) >>> 0;
  }
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const groups = [];
  let seed = h1 ^ h2;
  for (let g = 0; g < 4; g++) {
    let block = '';
    for (let k = 0; k < 4; k++) {
      seed = (Math.imul(seed ^ (g * 31 + k), 1664525) + 1013904223) >>> 0;
      block += alphabet[seed % alphabet.length];
    }
    groups.push(block);
  }
  return `NKEY–${groups.join('–')}`;
}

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

  const c = getContent(settings);
  const chips = Array.isArray(c.hero_chips) && c.hero_chips.length ? c.hero_chips : ['Instant delivery', '12-month warranty', 'Local payment'];

  return (
    <section ref={heroRef} className="relative border-b border-white/[0.06] pt-[128px] pb-16 sm:pt-[156px] sm:pb-20 lg:pt-[176px] lg:pb-24">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-12 xl:gap-16">
        <div className="min-w-0">
          <div className="rise inline-flex items-center gap-2 rounded-full border border-accent-soft/25 bg-accent/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[.14em] text-accent-soft" style={{ animationDelay: '60ms' }}>
            <Zap size={12} /> {c.hero_badge}
          </div>
          <h1 className="rise mt-6 font-display text-[2.65rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-white sm:text-6xl md:mt-7 lg:text-[4.85rem] xl:text-[5.5rem]" style={{ animationDelay: '140ms' }}>
            {c.hero_title_1}<br /><span className="text-grad">{c.hero_title_2}</span>
          </h1>
          <p className="rise mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg md:mt-8 lg:text-xl" style={{ animationDelay: '220ms' }}>
            {c.hero_subtitle} {settings.tagline}
          </p>
          <div className="rise mt-6 flex flex-wrap items-center gap-2.5 md:mt-7" style={{ animationDelay: '260ms' }}>
            {chips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center rounded-full border border-accent-soft/30 bg-accent/12 px-3.5 py-1.5 text-xs font-semibold text-violet-200"
              >
                {chip}
              </span>
            ))}
          </div>
          <div className="rise mt-8 flex flex-col gap-3.5 sm:flex-row md:mt-10" style={{ animationDelay: '320ms' }}>
            <button onClick={() => go('/products')} className="accent-glow shimmer group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-soft to-accent-deep px-8 py-4 font-bold text-white transition hover:brightness-110 active:scale-[.97]">
              {c.hero_primary_cta} <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
            <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-emerald-500 px-8 py-4 font-bold text-[#052e22] shadow-xl shadow-emerald-500/20 transition hover:bg-emerald-400 active:scale-[.98]">
              <MessageCircle size={18} /> {c.hero_whatsapp_cta}
            </a>
          </div>
          <div className="rise mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8 md:mt-12 md:pt-10" style={{ animationDelay: '400ms' }}>
            <Stat to={Number(c.stat_1_value) || 5000} suffix={c.stat_1_suffix} label={c.stat_1_label} />
            <Stat to={Number(c.stat_2_value) || 100} suffix={c.stat_2_suffix} label={c.stat_2_label} />
            <Stat to={Number(c.stat_3_value) || 12} suffix={c.stat_3_suffix} label={c.stat_3_label} />
          </div>
        </div>

        {/* right column: tilted licence card + category shortcuts */}
        <div className={`min-w-0 w-full ${heroInView ? '' : 'paused-offscreen'}`}>
          <div className="mx-auto flex w-full max-w-[420px] flex-col items-center lg:ml-auto lg:mr-0">
            {deal && (
              <div className="w-full px-1.5 sm:px-0" style={{ perspective: '900px' }}>
                <div className="-rotate-2">
                  <div ref={logoTilt} className="logo-tilt">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => go(`/product/${deal.id}`)}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(`/product/${deal.id}`); } }}
                      onMouseEnter={() => setDealPaused(true)}
                      onMouseLeave={() => setDealPaused(false)}
                      style={{ aspectRatio: '1.586 / 1' }}
                      className="logo-sweep relative flex w-full flex-col justify-between rounded-[20px] border border-accent-soft/35 bg-gradient-to-br from-[#141E35] via-[#0C1324] to-[#080C17] p-4 text-left shadow-[0_32px_80px_-20px_rgba(0,0,0,.92),0_20px_54px_-18px_rgba(124,58,237,.45)] transition hover:border-accent-soft/60 sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          aria-hidden="true"
                          className="grid h-6 w-9 shrink-0 place-items-center rounded-[5px] bg-gradient-to-br from-[#FDE68A] via-gold to-[#D97706] p-[2.5px] shadow-inner ring-1 ring-[#FDE68A]/50 sm:h-7 sm:w-10"
                        >
                          <span className="h-full w-full rounded-[2.5px] border border-[#070B14]/35" />
                        </span>
                        <span key={deal.id} className="deal-fade truncate font-mono text-[10px] font-semibold uppercase tracking-[.12em] text-slate-400 sm:text-[11px]">
                          Licence · {deal.unit}
                        </span>
                      </div>

                      <div key={deal.id} className="deal-fade min-w-0">
                        <h2 className="truncate font-display text-lg font-extrabold leading-tight tracking-tight text-white sm:text-[1.35rem]">
                          {deal.name}
                        </h2>
                        <p className="mt-1 truncate font-mono text-[10px] tracking-[.12em] text-accent-soft sm:mt-1.5 sm:text-xs">
                          {cardSerial(deal.id)}
                        </p>
                      </div>

                      {/* horizontal torn perforation */}
                      <div className="relative -mx-4 sm:-mx-5" aria-hidden="true">
                        <div className="border-t-2 border-dashed border-white/15" />
                        <span className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-ink ring-1 ring-accent-soft/35 sm:-left-2.5 sm:h-5 sm:w-5" />
                        <span className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-ink ring-1 ring-accent-soft/35 sm:-right-2.5 sm:h-5 sm:w-5" />
                      </div>

                      <div className="flex items-end justify-between gap-2 sm:gap-3">
                        <div className="min-w-0">
                          <span className="block text-[9px] font-semibold uppercase tracking-[.12em] text-slate-500 sm:text-[10px]">Issued to</span>
                          <span className="mt-0.5 block truncate text-xs font-semibold leading-tight text-slate-200 sm:text-[13px]">Your email</span>
                        </div>
                        <div className="min-w-0">
                          <span className="block text-[9px] font-semibold uppercase tracking-[.12em] text-slate-500 sm:text-[10px]">Delivery</span>
                          <span className="mt-0.5 block truncate text-xs font-semibold leading-tight text-slate-200 sm:text-[13px]">Minutes</span>
                        </div>
                        <div key={deal.id} className="deal-fade shrink-0 text-right">
                          <span className="block font-display text-base font-extrabold leading-none tracking-tight text-white sm:text-xl">
                            {settings.currency} {Number(deal.price).toLocaleString('en-US')}
                          </span>
                        </div>
                        {deals.length > 1 && (
                          <button
                            type="button"
                            onClick={nextDeal}
                            aria-label="Next featured product"
                            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/8 text-slate-300 ring-1 ring-white/15 transition hover:bg-accent/25 hover:text-white hover:ring-accent-soft/50 active:scale-95 sm:h-9 sm:w-9"
                          >
                            <ChevronRight size={15} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-7 grid w-full grid-cols-4 gap-2 sm:mt-8 sm:gap-2.5">
              {HERO_SHORTCUTS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => go(`/products/${s.id}`)}
                  className="group flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[.03] px-2 py-2.5 text-center transition hover:border-accent-soft/45 hover:bg-accent/12"
                >
                  <span className="font-mono text-xs font-bold tracking-wider text-accent-soft transition-colors group-hover:text-white">
                    {s.code}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-300 transition-colors group-hover:text-white">
                    {s.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- categories ---------------- */
function Categories({ products, settings }) {
  const ref = useReveal();
  const content = getContent(settings);
  const cats = getCategories(settings).map((c) => ({ ...c, n: products.filter((p) => p.category === c.id).length })).filter((c) => c.n);
  return (
    <section className="relative bg-[radial-gradient(ellipse_55%_65%_at_82%_50%,rgba(139,92,246,.13),transparent_72%)] py-20 md:py-28 lg:py-32">
      <div className="shell">
        <SectionHead eyebrow={content.categories_eyebrow} title={content.categories_title} accent={content.categories_accent} lead={content.categories_lead} />
        <div ref={ref} className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 xl:grid-cols-4">
          {cats.map((c, i) => {
            const CatIcon = CATEGORY_ICONS[c.id] || Layers;
            return (
              <button key={c.id} data-reveal={i} onClick={() => go(`/products/${c.id}`)} className="reveal glass group relative min-h-[44px] p-6 text-left" onMouseMove={cardSpotlight}>
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent-soft/20 to-accent/10 text-accent-soft ring-1 ring-white/10">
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
  const content = getContent(settings);
  return (
    <section className="relative bg-[radial-gradient(ellipse_55%_65%_at_18%_50%,rgba(139,92,246,.12),transparent_72%)] py-20 md:py-28 lg:py-32">
      <div className="shell">
        <SectionHead eyebrow={content.why_eyebrow} title={`${content.why_title} ${settings.store_name}`} tone="accent" />
        <div ref={ref} className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <div key={w.title} data-reveal={i} className="reveal glass relative p-6" onMouseMove={cardSpotlight}>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent-soft/20 to-accent/10 text-accent-soft ring-1 ring-white/10"><w.icon size={19} /></span>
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
  const content = getContent(settings);
  return (
    <section className="py-20 md:py-28 lg:py-32">
      <div className="shell">
        <SectionHead eyebrow={content.comparison_eyebrow} title={content.comparison_title} accent={content.comparison_accent} lead={content.comparison_lead} />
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

function Reviews({ settings }) {
  const ref = useReveal();
  const content = getContent(settings);
  return (
    <section className="relative bg-[radial-gradient(ellipse_55%_65%_at_82%_50%,rgba(139,92,246,.12),transparent_72%)] py-20 md:py-28 lg:py-32">
      <div className="shell">
        <SectionHead eyebrow={content.reviews_eyebrow} title={content.reviews_title} accent={content.reviews_accent} tone="accent" lead={content.reviews_lead} />
        <div ref={ref} className="mt-12 grid gap-5 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <figure key={r.handle} data-reveal={i} className="reveal glass relative flex flex-col p-6" onMouseMove={cardSpotlight}>
              <Quote size={22} className="text-accent-soft/60" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{r.text}</blockquote>
              <div className="mt-4 flex text-accent-soft">{Array.from({ length: r.stars }).map((_, k) => <Star key={k} size={13} fill="currentColor" />)}</div>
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

function HowShort({ settings }) {
  const ref = useReveal();
  const content = getContent(settings);
  return (
    <section className="py-20 md:py-28 lg:py-32">
      <div className="shell">
        <SectionHead eyebrow={content.how_eyebrow} title={content.how_title} accent={content.how_accent} tone="accent" />
        <div ref={ref} className="mt-12 grid gap-5 md:mt-14 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.title} data-reveal={i} className="reveal glass relative p-6" onMouseMove={cardSpotlight}>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent-soft/20 to-accent/10 text-accent-soft ring-1 ring-white/10"><s.icon size={19} /></span>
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
  const content = getContent(settings);
  return (
    <section className="relative bg-[radial-gradient(ellipse_55%_65%_at_18%_50%,rgba(139,92,246,.12),transparent_72%)] py-20 md:py-28 lg:py-32">
      <div className="shell">
        <SectionHead eyebrow={content.payments_eyebrow} title={content.payments_title} accent={content.payments_accent} lead={content.payments_lead} />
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
function Business({ settings }) {
  const content = getContent(settings);
  return (
    <section className="py-16 md:py-24">
      <div className="shell">
        <div className="glass relative overflow-hidden p-8 md:p-12" onMouseMove={cardSpotlight}>
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 hidden h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,.24),transparent_68%)] sm:block" />
          <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-accent-soft">{content.business_eyebrow}</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">{content.business_title}</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">{content.business_body}</p>
            </div>
            <button onClick={() => go('/checkout/business-quote')} className="accent-glow shimmer min-h-[48px] shrink-0 rounded-full bg-gradient-to-r from-accent-soft to-accent-deep px-7 py-4 font-bold text-white transition hover:brightness-110 active:scale-[.97]">
              {content.business_cta}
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
  const content = getContent(settings);
  const refA = useReveal();
  const refB = useReveal();

  return (
    <>
      <Hero settings={settings} products={products} />

      {!!featured.length && (
        <section className="py-20 md:py-28 lg:py-32">
          <div className="shell">
            <SectionHead eyebrow={content.featured_eyebrow} title={content.featured_title} accent={content.featured_accent} lead={content.featured_lead} />
            <div ref={refA} className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 xl:grid-cols-4">
              {featured.map((p, i) => <ProductCard key={p.id} product={p} settings={settings} index={i} />)}
            </div>
          </div>
        </section>
      )}

      <Categories products={products} settings={settings} />
      <MissingSoftware settings={settings} />

      {!!best.length && (
        <section className="py-20 md:py-28 lg:py-32">
          <div className="shell">
            <SectionHead eyebrow={content.best_eyebrow} title={content.best_title} accent={content.best_accent} tone="accent" />
            <div ref={refB} className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
              {best.map((p, i) => <ProductCard key={p.id} product={p} settings={settings} index={i} />)}
            </div>
          </div>
        </section>
      )}

      <WhyChoose settings={settings} />
      <Comparison settings={settings} />
      <Reviews settings={settings} />
      <HowShort settings={settings} />
      <Payments settings={settings} />
      <Business settings={settings} />
      <FinalCta settings={settings} />
    </>
  );
}
