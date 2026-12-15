import { useRef } from 'react';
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
import AnimatedCounter from './AnimatedCounter';

const TRUST_ITEMS = [
  {
    icon: Users,
    target: 5000,
    suffix: '+ Demo Users',
    color: 'text-amber-400',
  },
  {
    icon: ShieldCheck,
    target: 100,
    suffix: '% Genuine',
    color: 'text-teal-400',
  },
  {
    icon: Award,
    target: 1,
    suffix: ' Year Warranty',
    color: 'text-sky-400',
  },
  {
    icon: Headphones,
    target: 7,
    suffix: ' Days Support',
    color: 'text-amber-300',
  },
];

export default function Hero({ onSelectProduct }) {
  const heroSpotlightRef = useRef(null);

  const handleHeroMouseMove = (e) => {
    const el = heroSpotlightRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello! I want to inquire about demo software licenses from NovaKey Digital.'
  )}`;

  return (
    <section
      id="top"
      onMouseMove={handleHeroMouseMove}
      className="hero-aurora relative overflow-hidden border-b border-[#1E293B]"
    >
      {/* Hero Mouse-Tracking Aurora Spotlight */}
      <div
        ref={heroSpotlightRef}
        aria-hidden="true"
        className="cursor-spotlight pointer-events-none absolute inset-0 z-0"
      />

      {/* Subtle Gold Dot-Grid SVG Pattern */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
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

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-9 sm:gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column with Staggered Load Entrances */}
          <div className="min-w-0 lg:col-span-7">
            {/* Eyebrow Badge with Pulsing Live Status Dot */}
            <div
              style={{ animationDelay: '0ms' }}
              className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-teal-500/30 bg-[#0F172A]/85 px-4 py-1.5 text-xs font-semibold text-teal-300 shadow-[0_0_24px_-8px_rgba(20,184,166,0.5)] backdrop-blur-md sm:text-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-400" />
              </span>
              <span>NovaKey Digital · Demo Digital Solutions Storefront</span>
            </div>

            {/* Headline */}
            <h1
              style={{ animationDelay: '100ms' }}
              className="hero-stagger mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:mt-6 sm:text-5xl lg:text-6xl lg:leading-[1.08]"
            >
              Authentic Software.{' '}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200 bg-clip-text text-transparent">
                Unbeatable Prices.
              </span>
            </h1>

            {/* Subtext */}
            <p
              style={{ animationDelay: '200ms' }}
              className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Skip risky cracks and overpriced renewals. Get genuine DesignSuite Pro,
              CloudOffice 365, OS Pro Workstation, and CanvasMagic Pro demo licenses
              with transparent pricing — pay easily via{' '}
              <span className="font-medium text-amber-300">
                Mobile Wallet, Bank Transfer, or Card
              </span>{' '}
              with instant digital delivery.
            </p>

            {/* Primary & Ghost CTAs */}
            <div
              style={{ animationDelay: '300ms' }}
              className="hero-stagger mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <a
                href="#catalog"
                className="btn-shimmer btn-shimmer-auto inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_12px_32px_-8px_rgba(245,158,11,0.6)] transition duration-200 hover:-translate-y-0.5 hover:from-amber-400 hover:to-yellow-300 active:scale-95 sm:w-auto sm:text-base"
              >
                <span className="relative z-10">Explore Catalog</span>
                <ArrowRight className="relative z-10 h-4 w-4" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#1E293B] bg-[#0F172A]/75 px-5 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-teal-400/50 hover:text-teal-300 active:scale-95 sm:w-auto sm:text-base"
              >
                <MessageCircle className="h-4 w-4 text-teal-400" />
                <span>WhatsApp: {DISPLAY_WHATSAPP}</span>
              </a>
            </div>

            {/* 4-Item Trust Bar with Animated Counters */}
            <div
              style={{ animationDelay: '400ms' }}
              className="hero-stagger mt-8 grid grid-cols-2 gap-2.5 sm:mt-10 sm:grid-cols-4 sm:gap-3"
            >
              {TRUST_ITEMS.map(({ icon: Icon, target, suffix, color }) => (
                <div
                  key={suffix}
                  className="flex min-w-0 items-center gap-2 rounded-xl border border-[#1E293B] bg-[#0F172A]/70 px-3 py-2.5 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-amber-400/40 sm:gap-2.5 sm:px-3.5"
                >
                  <Icon className={`h-4 w-4 shrink-0 ${color}`} />
                  <span className="text-[11px] font-semibold leading-tight text-slate-200 sm:text-xs md:text-sm">
                    <AnimatedCounter target={target} suffix={suffix} />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Floating Glassmorphic Instant Activation Quick-Pick Card */}
          <div
            style={{ animationDelay: '250ms' }}
            className="hero-stagger min-w-0 w-full lg:col-span-5"
          >
            <div className="animate-float min-w-0 w-full">
              <div className="glass-card relative min-w-0 w-full rounded-2xl p-4 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)] transition-colors duration-300 hover:border-amber-400/40 sm:p-6">
                {/* Top Accent Line */}
                <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />

                <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#1E293B] pb-4">
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-amber-400 uppercase sm:text-xs">
                      <Zap className="h-3.5 w-3.5 shrink-0" />
                      <span>Instant Activation · Featured Deals</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      Click any deal to reserve your Order ID immediately
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-1 text-[11px] font-semibold text-teal-300">
                    <CheckCircle2 className="h-3 w-3" />
                    Live Stock
                  </span>
                </div>

                <div className="mt-4 space-y-2.5 sm:space-y-3">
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
                        className="group flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-[#1E293B] bg-[#070B14]/75 px-3.5 py-3 text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:border-amber-400/50 hover:bg-[#0F172A] hover:shadow-[0_10px_28px_-10px_rgba(245,158,11,0.28)] active:scale-[0.98] sm:px-4 sm:py-3.5"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                            <span className="font-display text-sm font-bold text-white transition-colors group-hover:text-amber-300 sm:text-base">
                              {deal.name}
                            </span>
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${badgeColors}`}
                            >
                              {deal.tag}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs text-slate-400 sm:truncate">
                            {deal.subtitle}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
                          <span className="font-mono-num text-sm font-bold text-amber-400 sm:text-base">
                            {deal.price}
                          </span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#1E293B] bg-[#0F172A] text-slate-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-amber-400/50 group-hover:bg-amber-400 group-hover:text-slate-950">
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1E293B] bg-[#070B14]/60 px-3.5 py-2.5 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                    <span>Pay via Mobile Wallet · Bank Transfer · Card</span>
                  </span>
                  <span className="font-mono-num shrink-0 text-teal-400">5–15 min</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
