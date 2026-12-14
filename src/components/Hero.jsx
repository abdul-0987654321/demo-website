import {
  ArrowRight,
  Award,
  CheckCircle2,
  Headphones,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { DISPLAY_WHATSAPP, HERO_QUICK_DEALS, WHATSAPP_NUMBER } from '../data/catalog';

const TRUST_ITEMS = [
  { icon: Users, label: '5,000+ Customers', color: 'text-amber-400' },
  { icon: ShieldCheck, label: '100% Genuine', color: 'text-teal-400' },
  { icon: Award, label: '1 Year Warranty', color: 'text-sky-400' },
  { icon: Headphones, label: '7 Days Support', color: 'text-amber-300' },
];

export default function Hero({ onSelectProduct }) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Assalam-o-Alaikum! I want to inquire about genuine software licenses from Tecvane Solutions.'
  )}`;

  return (
    <section
      id="top"
      className="hero-aurora relative overflow-hidden border-b border-[#1E293B]"
    >
      {/* Subtle Gold Dot-Grid SVG Pattern */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="gold-dot-grid"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.25" fill="rgba(245, 158, 11, 0.12)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gold-dot-grid)" />
      </svg>

      {/* Ambient Aurora Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            {/* Eyebrow Badge with Pulsing Live Status Dot */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-teal-500/30 bg-[#0F172A]/85 px-4 py-1.5 text-xs font-semibold text-teal-300 shadow-[0_0_24px_-8px_rgba(20,184,166,0.5)] backdrop-blur-md sm:text-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-400" />
              </span>
              <span>Pakistan&apos;s Trusted Digital Solutions Partner</span>
            </div>

            {/* Headline */}
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Authentic Software.{' '}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200 bg-clip-text text-transparent">
                Unbeatable Prices.
              </span>
            </h1>

            {/* Subtext */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Skip risky cracks and overpriced USD renewals. Get 100% genuine Adobe,
              Microsoft, Windows, and Canva Pro licenses priced transparently in{' '}
              <span className="font-semibold text-white">PKR</span> — pay easily via{' '}
              <span className="font-medium text-amber-300">
                NayaPay, SadaPay, Easypaisa, or Bank Transfer
              </span>{' '}
              with instant digital delivery.
            </p>

            {/* Primary & Ghost CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_12px_32px_-8px_rgba(245,158,11,0.6)] transition hover:-translate-y-0.5 hover:from-amber-400 hover:to-yellow-300 sm:text-base"
              >
                <span>Explore Catalog</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#1E293B] bg-[#0F172A]/75 px-5 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-teal-400/50 hover:text-teal-300 sm:text-base"
              >
                <MessageCircle className="h-4 w-4 text-teal-400" />
                <span>WhatsApp: {DISPLAY_WHATSAPP}</span>
              </a>
            </div>

            {/* 4-Item Trust Bar */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {TRUST_ITEMS.map(({ icon: Icon, label, color }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 rounded-xl border border-[#1E293B] bg-[#0F172A]/70 px-3.5 py-2.5 backdrop-blur-md"
                >
                  <Icon className={`h-4 w-4 shrink-0 ${color}`} />
                  <span className="text-xs font-semibold text-slate-200 sm:text-sm">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Glassmorphic Instant Activation Quick-Pick Card */}
          <div className="lg:col-span-5">
            <div className="glass-card relative rounded-2xl p-5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)] sm:p-6">
              {/* Top Accent Line */}
              <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />

              <div className="flex items-center justify-between gap-3 border-b border-[#1E293B] pb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-amber-400 uppercase">
                    <Zap className="h-3.5 w-3.5" />
                    <span>Instant Activation · PKR Deals</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Click any deal to reserve your Order ID immediately
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-1 text-[11px] font-semibold text-teal-300">
                  <CheckCircle2 className="h-3 w-3" />
                  Live Stock
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {HERO_QUICK_DEALS.map((deal) => {
                  const badgeColors =
                    deal.accent === 'teal'
                      ? 'border-teal-500/30 bg-teal-500/10 text-teal-300'
                      : deal.accent === 'sky'
                        ? 'border-sky-500/30 bg-sky-500/10 text-sky-300'
                        : 'border-amber-500/30 bg-amber-500/10 text-amber-300';

                  return (
                    <button
                      key={deal.id}
                      type="button"
                      onClick={() => onSelectProduct(deal)}
                      className="group flex w-full items-center justify-between gap-3 rounded-xl border border-[#1E293B] bg-[#070B14]/75 px-4 py-3.5 text-left transition duration-200 hover:-translate-y-0.5 hover:border-amber-400/50 hover:bg-[#0F172A]"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-sm font-bold text-white group-hover:text-amber-300 sm:text-base">
                            {deal.name}
                          </span>
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${badgeColors}`}
                          >
                            {deal.tag}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-slate-400">
                          {deal.subtitle}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="font-mono-num text-sm font-bold text-amber-400 sm:text-base">
                          {deal.price}
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#1E293B] bg-[#0F172A] text-slate-300 transition group-hover:border-amber-400/50 group-hover:bg-amber-400 group-hover:text-slate-950">
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-[#1E293B] bg-[#070B14]/60 px-3.5 py-2.5 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  Pay via NayaPay · SadaPay · Easypaisa · Bank
                </span>
                <span className="font-mono-num text-teal-400">5–15 min</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
