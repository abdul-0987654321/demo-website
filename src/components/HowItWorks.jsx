import { CreditCard, KeyRound, MousePointerClick } from 'lucide-react';
import { ORDER_STEPS } from '../data/catalog';
import { getStaggerStyle, useScrollReveal } from '../hooks/useScrollReveal';
import MagicCard from './MagicCard';

const STEP_ICONS = [MousePointerClick, CreditCard, KeyRound];

export default function HowItWorks() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className={`reveal ${isVisible ? 'is-visible' : ''} border-y border-[#1E293B] bg-[#070B14]/70 py-16 sm:py-20`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-amber-300 uppercase">
            Simple 3-Step Process
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            How Ordering Works
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            No international credit card needed. Order in seconds and activate in
            minutes.
          </p>
        </div>

        {/* 3-Step Horizontal Timeline */}
        <div className="relative mt-12">
          {/* Desktop Connector Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-16 left-16 hidden h-px bg-gradient-to-r from-amber-500/40 via-teal-400/40 to-sky-400/40 lg:block"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ORDER_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx];
              const accent = idx === 0 ? 'gold' : idx === 1 ? 'teal' : 'sky';
              const stepAccent =
                idx === 0
                  ? 'border-amber-500/40 text-amber-400 bg-amber-500/10'
                  : idx === 1
                    ? 'border-teal-500/40 text-teal-400 bg-teal-500/10'
                    : 'border-sky-500/40 text-sky-400 bg-sky-500/10';

              return (
                <div
                  key={item.step}
                  style={getStaggerStyle(idx, 75)}
                  className={`reveal-stagger-item flex min-w-0 w-full ${
                    idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <MagicCard accent={accent} className="w-full rounded-2xl p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-xl border ${stepAccent}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono-num rounded-full border border-[#1E293B] bg-[#070B14] px-3 py-1 text-xs font-semibold text-slate-300">
                          {item.badge}
                        </span>
                      </div>

                      <div className="mt-5 flex items-baseline gap-2.5">
                        <span className="font-mono-num text-sm font-bold text-amber-400">
                          {item.step} ·
                        </span>
                        <h3 className="font-display text-xl font-bold text-white">
                          {item.title}
                        </h3>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </MagicCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
