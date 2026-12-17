import { ArrowRight, MessageCircle, Star, ShieldCheck, Zap, Check, X, Clock, BadgeCheck, Headphones, Wallet, Building2, Quote, MousePointerClick, CreditCard, PackageCheck } from 'lucide-react';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import { SectionHead, MissingSoftware, FinalCta } from '../components/Shared';
import { go, useCounter, useReveal, useParallax, cardSpotlight, asset } from '../lib/hooks';
import { CATEGORIES } from '../lib/seed';

function Stat({ to, suffix, label }) {
  const [ref, v] = useCounter(to);
  return (
    <div ref={ref}>
      <div className="font-display text-2xl font-extrabold text-white sm:text-3xl">{v.toLocaleString('en-US')}<span className="text-amber-400">{suffix}</span></div>
      <div className="mt-0.5 text-[11px] uppercase tracking-[.14em] text-slate-500">{label}</div>
    </div>
  );
}

/* ---------------- hero ---------------- */
function Hero({ settings, products }) {
  const ring = products.slice(0, 6);
  const deal = products.find((p) => p.featured) ?? products[0];
  const px = useParallax(26);

  return (
    <section className="relative pt-[120px] pb-14 md:pt-[150px] md:pb-20">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="rise inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[.14em] text-amber-300" style={{ animationDelay: '60ms' }}>
            <Zap size={12} /> Instant delivery · Demo store
          </div>
          <h1 className="rise mt-5 font-display text-[2.6rem] font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.1rem]" style={{ animationDelay: '140ms' }}>
            Authentic Software.<br /><span className="text-grad">Unbeatable Prices.</span>
          </h1>
          <p className="rise mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg" style={{ animationDelay: '220ms' }}>
            Genuine licences and keys, made accessible. {settings.tagline}
          </p>
          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '300ms' }}>
            <button onClick={() => go('/products')} className="shimmer group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-7 py-4 font-bold text-[#070B14] shadow-xl shadow-amber-500/25 transition hover:brightness-110 active:scale-[.98]">
              Browse products <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
            <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-7 py-4 font-bold text-[#052e22] shadow-xl shadow-emerald-500/20 transition hover:brightness-110 active:scale-[.98]">
              <MessageCircle size={18} /> Order on WhatsApp
            </a>
          </div>
          <div className="rise mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm" style={{ animationDelay: '380ms' }}>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <span className="flex text-amber-400">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={13} fill="currentColor" />)}</span>
              <strong className="text-white">5,000+</strong> happy customers
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-400"><ShieldCheck size={15} className="text-teal-400" /> Official licences. Never cracked.</span>
          </div>
          <div className="rise mt-9 grid grid-cols-3 gap-4 border-t border-white/10 pt-7" style={{ animationDelay: '460ms' }}>
            <Stat to={5000} suffix="+" label="Customers" />
            <Stat to={100} suffix="%" label="Genuine" />
            <Stat to={12} suffix="m" label="Warranty" />
          </div>
        </div>

        {/* cursor-following orbit */}
        <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[430px] lg:max-w-none" style={{ perspective: '900px' }}>
          <div ref={px} className="parallax relative aspect-square">
            <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,.45),transparent_68%)] blur-2xl" />
            <div className="absolute inset-[14%] rounded-full border border-white/8" />
            <div className="absolute inset-[31%] rounded-full border border-white/8" />
            <div className="orbit absolute inset-[6%]">
              {ring.map((p, i) => {
                const a = (i / Math.max(ring.length, 1)) * 2 * Math.PI - Math.PI / 2;
                return (
                  <div key={p.id} className="absolute" style={{ left: `${50 + 47 * Math.cos(a)}%`, top: `${50 + 47 * Math.sin(a)}%`, transform: 'translate(-50%,-50%)' }}>
                    <div className="orbit-rev">
                      <button onClick={() => go(`/product/${p.id}`)} aria-label={p.name} className="block transition hover:scale-110">
                        <ProductImage src={p.image_url} name={p.name} size={54} className="shadow-[0_14px_36px_-12px_rgba(0,0,0,.8)]" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="bob absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="pulse-ring relative grid h-28 w-28 place-items-center rounded-[26%] bg-gradient-to-br from-violet-400 via-violet-500 to-indigo-700 shadow-[0_30px_70px_-20px_rgba(124,58,237,.8)] ring-1 ring-white/20 sm:h-36 sm:w-36">
                {settings.logo_url
                  ? <img src={asset(settings.logo_url)} alt="" className="h-[55%] w-[55%] object-contain" />
                  : <span className="font-display text-5xl font-extrabold text-white sm:text-6xl">{settings.store_name.charAt(0)}</span>}
              </div>
            </div>
          </div>

          {deal && (
            <button onClick={() => go(`/product/${deal.id}`)} className="glass relative mx-auto -mt-1 flex w-full max-w-[340px] items-center gap-3 p-3.5 text-left">
              <ProductImage src={deal.image_url} name={deal.name} size={42} />
              <span className="min-w-0 flex-1">
                <span className="block text-[9px] font-bold uppercase tracking-[.16em] text-amber-400">Featured deal</span>
                <span className="block truncate text-sm font-bold text-white">{deal.name}</span>
              </span>
              <span className="shrink-0 text-right">
                <span className="block font-display text-base font-extrabold text-white">{settings.currency} {Number(deal.price).toLocaleString('en-US')}</span>
                <span className="block text-[10px] text-slate-500">{deal.unit}</span>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- categories ---------------- */
function Categories({ products }) {
  const ref = useReveal();
  const cats = CATEGORIES.map((c) => ({ ...c, n: products.filter((p) => p.category === c.id).length })).filter((c) => c.n);
  return (
    <section className="py-16 md:py-20">
      <div className="shell">
        <SectionHead eyebrow="Categories" title="Shop by" accent="category" lead="Everything we stock, grouped by what you actually need it for." />
        <div ref={ref} className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cats.map((c, i) => (
            <button key={c.id} data-reveal={i} onClick={() => go(`/products/${c.id}`)} className="reveal glass relative p-6 text-left" onMouseMove={cardSpotlight}>
              <div className="flex items-start justify-between">
                <h3 className="font-display text-base font-extrabold text-white">{c.label}</h3>
                <ArrowRight size={16} className="mt-1 shrink-0 text-slate-600" />
              </div>
              <p className="clamp-2 mt-2 text-sm leading-relaxed text-slate-400">{c.blurb}</p>
              <p className="mt-4 text-xs font-semibold text-amber-400">{c.n} product{c.n === 1 ? '' : 's'}</p>
            </button>
          ))}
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
    <section className="py-16 md:py-20">
      <div className="shell">
        <SectionHead eyebrow="Why us" title={`Why choose ${settings.store_name}`} tone="teal" />
        <div ref={ref} className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <div key={w.title} data-reveal={i} className="reveal glass relative p-6" onMouseMove={cardSpotlight}>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-amber-400/20 to-teal-400/10 text-amber-300 ring-1 ring-white/10"><w.icon size={19} /></span>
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
    <section className="py-16 md:py-20">
      <div className="shell">
        <SectionHead eyebrow="Comparison" title="Genuine vs" accent="cracked" lead="Cracked software looks free until it costs you a client, a deadline or a bank account." />
        <div ref={ref} className="mt-9 grid gap-5 lg:grid-cols-2">
          <div data-reveal={0} className="reveal rounded-2xl border border-rose-500/25 bg-rose-500/[.06] p-6 md:p-7">
            <h3 className="font-display text-lg font-extrabold text-rose-300">Cracked software</h3>
            <ul className="mt-4 space-y-3">
              {CRACKED.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-rose-500/20 text-rose-300"><X size={12} /></span>{c}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal={1} className="reveal rounded-2xl border border-teal-400/30 bg-teal-400/[.07] p-6 md:p-7">
            <h3 className="font-display text-lg font-extrabold text-teal-300">{settings.store_name}</h3>
            <ul className="mt-4 space-y-3">
              {GENUINE.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal-400/20 text-teal-300"><Check size={12} /></span>{c}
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
    <section className="py-16 md:py-20">
      <div className="shell">
        <SectionHead eyebrow="Reviews" title="What customers" accent="say" tone="sky" lead="Sample reviews shown for this demo." />
        <div ref={ref} className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <figure key={r.handle} data-reveal={i} className="reveal glass relative flex flex-col p-6" onMouseMove={cardSpotlight}>
              <Quote size={22} className="text-amber-400/50" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{r.text}</blockquote>
              <div className="mt-4 flex text-amber-400">{Array.from({ length: r.stars }).map((_, k) => <Star key={k} size={13} fill="currentColor" />)}</div>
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
    <section className="py-16 md:py-20">
      <div className="shell">
        <SectionHead eyebrow="How it works" title="Three steps," accent="minutes not days" tone="teal" />
        <div ref={ref} className="mt-9 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.title} data-reveal={i} className="reveal glass relative p-6" onMouseMove={cardSpotlight}>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-amber-400/20 to-teal-400/10 text-amber-300 ring-1 ring-white/10"><s.icon size={19} /></span>
                <span className="font-mono text-xs font-semibold text-slate-600">0{i + 1}</span>
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.body}</p>
            </div>
          ))}
        </div>
        <button onClick={() => go('/how-it-works')} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300">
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
    <section className="py-16 md:py-20">
      <div className="shell">
        <SectionHead eyebrow="Payment" title="How you can" accent="pay" lead="Local methods in rupees. No foreign card required." />
        <div ref={ref} className="mt-9 grid gap-5 sm:grid-cols-2">
          {settings.payments.map((m, i) => (
            <div key={m.id} data-reveal={i} className="reveal glass relative p-6" onMouseMove={cardSpotlight}>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/8 text-amber-300 ring-1 ring-white/10">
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
    <section className="py-12 md:py-16">
      <div className="shell">
        <div className="glass relative overflow-hidden p-8 md:p-12" onMouseMove={cardSpotlight}>
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-amber-500/18 blur-3xl" />
          <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-amber-400">For businesses</p>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">Licensing 5 seats or more?</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-400">Volume pricing across workstation, office and creative licences, delivered on a single invoice with one point of contact and setup support for your team.</p>
            </div>
            <button onClick={() => go('/checkout/business-quote')} className="shimmer shrink-0 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-7 py-4 font-bold text-[#070B14] shadow-xl shadow-amber-500/25 transition hover:brightness-110 active:scale-[.98]">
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
        <section className="py-16 md:py-20">
          <div className="shell">
            <SectionHead eyebrow="Featured" title="Top picks at" accent="local prices" lead="Our most ordered licences, priced for this market." />
            <div ref={refA} className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p, i) => <ProductCard key={p.id} product={p} settings={settings} index={i} />)}
            </div>
          </div>
        </section>
      )}

      <Categories products={products} />
      <MissingSoftware settings={settings} />

      {!!best.length && (
        <section className="py-16 md:py-20">
          <div className="shell">
            <SectionHead eyebrow="Best sellers" title="What people buy" accent="most" tone="teal" />
            <div ref={refB} className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
