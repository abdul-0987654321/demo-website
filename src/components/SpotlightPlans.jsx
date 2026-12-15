import { ArrowRight, Check, Flame, ShieldCheck, Sparkles } from 'lucide-react';
import { SPOTLIGHT_PLANS } from '../data/catalog';
import { getStaggerStyle, useScrollReveal } from '../hooks/useScrollReveal';
import MagicCard from './MagicCard';

export default function SpotlightPlans({ onSelectProduct }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      ref={sectionRef}
      className={`reveal ${isVisible ? 'is-visible' : ''} mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8`}
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-amber-300 uppercase">
            <Flame className="h-3.5 w-3.5" />
            Most Popular Plans
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Top 3 Bestselling Plans
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Our highest-rated demo licenses built for designers, developers,
            students, and remote teams.
          </p>
        </div>

        <a
          href="#catalog"
          className="nav-link-underline inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-amber-400 transition hover:text-amber-300"
        >
          <span>View full catalog</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </a>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SPOTLIGHT_PLANS.map((plan, idx) => {
          const isGold = plan.badgeVariant === 'gold';
          const isTeal = plan.badgeVariant === 'teal';
          const accent = isGold ? 'gold' : isTeal ? 'teal' : 'sky';

          const badgeStyles = isGold
            ? 'border-amber-500/35 bg-amber-500/15 text-amber-300'
            : isTeal
              ? 'border-teal-500/35 bg-teal-500/15 text-teal-300'
              : 'border-sky-500/35 bg-sky-500/15 text-sky-300';

          const checkStyles = isGold
            ? 'text-amber-400 bg-amber-500/10 border-amber-500/25'
            : isTeal
              ? 'text-teal-400 bg-teal-500/10 border-teal-500/25'
              : 'text-sky-400 bg-sky-500/10 border-sky-500/25';

          const ctaStyles = isGold
            ? 'btn-shimmer btn-shimmer-auto bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 hover:from-amber-400 hover:to-yellow-300 shadow-[0_10px_28px_-8px_rgba(245,158,11,0.55)]'
            : isTeal
              ? 'border border-teal-500/40 bg-teal-500/15 text-teal-200 hover:bg-teal-500 hover:text-slate-950'
              : 'border border-sky-500/40 bg-sky-500/15 text-sky-200 hover:bg-sky-400 hover:text-slate-950';

          return (
            <div
              key={plan.id}
              style={getStaggerStyle(idx, 75)}
              className={`reveal-stagger-item flex min-w-0 w-full ${
                idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <MagicCard
                as="article"
                accent={accent}
                style={{ borderTopColor: plan.topBorderColor, borderTopWidth: '3px' }}
                className="w-full rounded-2xl p-6 sm:p-7"
              >
                <div>
                  {/* Badge + Billing Note */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${badgeStyles}`}
                    >
                      {isGold ? (
                        <Sparkles className="h-3 w-3" />
                      ) : (
                        <ShieldCheck className="h-3 w-3" />
                      )}
                      {plan.badge}
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      {plan.billingNote}
                    </span>
                  </div>

                  {/* Title & Price */}
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    {plan.name}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-mono-num text-3xl font-extrabold tracking-tight text-amber-400">
                      {plan.price}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {plan.summary}
                  </p>

                  {/* Feature List */}
                  <ul className="mt-6 space-y-3 border-t border-[#1E293B] pt-5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${checkStyles}`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onSelectProduct({
                      id: plan.id,
                      name: plan.name,
                      price: plan.price,
                      subtitle: plan.billingNote,
                    })
                  }
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition duration-200 active:scale-95 ${ctaStyles}`}
                >
                  <span className="relative z-10">{plan.ctaLabel}</span>
                  <ArrowRight className="relative z-10 h-4 w-4" />
                </button>
              </MagicCard>
            </div>
          );
        })}
      </div>
    </section>
  );
}
