import { ArrowRight, MessageCircle, Star, ShieldCheck, Zap } from 'lucide-react';
import AppTile from './AppTile';
import { useCounter } from '../lib/hooks';

function Stat({ to, suffix, label }) {
  const [ref, value] = useCounter(to);
  return (
    <div ref={ref} className="text-center sm:text-left">
      <div className="font-display text-2xl font-extrabold text-white sm:text-3xl">
        {value.toLocaleString('en-US')}
        <span className="text-amber-400">{suffix}</span>
      </div>
      <div className="mt-0.5 text-[11px] uppercase tracking-[.14em] text-slate-500">{label}</div>
    </div>
  );
}

export default function Hero({ settings, products, onShop, onFeatured }) {
  const orbit = products.slice(0, 6);
  const featured = products.find((p) => p.featured) ?? products[0];

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="shell grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-10">
        {/* ---- copy ---- */}
        <div>
          <div className="rise inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[.14em] text-amber-300" style={{ animationDelay: '60ms' }}>
            <Zap size={12} /> Instant delivery · Demo store
          </div>

          <h1 className="rise mt-5 font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]" style={{ animationDelay: '140ms' }}>
            Authentic Software.
            <br />
            <span className="text-grad">Unbeatable Prices.</span>
          </h1>

          <p className="rise mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg" style={{ animationDelay: '220ms' }}>
            Genuine licences and keys, made accessible. {settings.tagline}
          </p>

          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ animationDelay: '300ms' }}>
            <button onClick={onShop} className="shimmer group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-7 py-4 font-bold text-[#070B14] shadow-xl shadow-amber-500/25 transition hover:brightness-110 active:scale-[.98]">
              Browse products
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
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
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <ShieldCheck size={15} className="text-teal-400" /> Official licences. Never cracked.
            </span>
          </div>

          <div className="rise mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-7" style={{ animationDelay: '460ms' }}>
            <Stat to={5000} suffix="+" label="Customers" />
            <Stat to={100} suffix="%" label="Genuine" />
            <Stat to={12} suffix="m" label="Warranty" />
          </div>
        </div>

        {/* ---- orbit visual ---- */}
        <div className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[420px] lg:max-w-none">
          <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,.42),transparent_68%)] blur-2xl" />
          <div className="absolute inset-[14%] rounded-full border border-white/8" />
          <div className="absolute inset-[30%] rounded-full border border-white/8" />

          {/* outer ring */}
          <div className="orbit absolute inset-[6%]">
            {orbit.map((p, i) => {
              const a = (i / Math.max(orbit.length, 1)) * 2 * Math.PI - Math.PI / 2;
              return (
                <div
                  key={p.id}
                  className="orbit-rev absolute"
                  style={{
                    left: `${50 + 47 * Math.cos(a)}%`,
                    top: `${50 + 47 * Math.sin(a)}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <div className="orbit-rev">
                    <AppTile mark={p.mark} from={p.from} to={p.to} logo={p.logo} size={52} className="sm:scale-110" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* core */}
          <div className="bob absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="pulse-ring relative grid h-28 w-28 place-items-center rounded-[26%] bg-gradient-to-br from-violet-400 via-violet-500 to-indigo-700 shadow-[0_30px_70px_-20px_rgba(124,58,237,.8)] ring-1 ring-white/20 sm:h-36 sm:w-36">
              <span className="font-display text-5xl font-extrabold text-white sm:text-6xl">N</span>
            </div>
          </div>

        </div>

        {/* featured deal chip — static so it can never collide with the orbit */}
        {featured && (
          <button
            onClick={() => onFeatured(featured)}
            className="glass relative mx-auto -mt-2 flex w-full max-w-[340px] items-center gap-3 p-3.5 text-left lg:col-start-2"
          >
            <AppTile mark={featured.mark} from={featured.from} to={featured.to} logo={featured.logo} size={42} />
            <span className="min-w-0 flex-1">
              <span className="block text-[9px] font-bold uppercase tracking-[.16em] text-amber-400">Featured deal</span>
              <span className="block truncate text-sm font-bold text-white">{featured.name}</span>
            </span>
            <span className="shrink-0 text-right">
              <span className="block font-display text-base font-extrabold text-white">{settings.currency} {featured.price.toLocaleString('en-US')}</span>
              <span className="block text-[10px] text-slate-500">{featured.unit}</span>
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
