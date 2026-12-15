import { AlertTriangle, CheckCircle2, ShieldAlert, ShieldCheck, XCircle } from 'lucide-react';
import { CRACKED_RISKS, GENUINE_GUARANTEE } from '../data/catalog';
import { getStaggerStyle, useScrollReveal } from '../hooks/useScrollReveal';
import MagicCard from './MagicCard';

export default function ComparisonSection() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="genuine-check"
      ref={sectionRef}
      className={`reveal ${isVisible ? 'is-visible' : ''} mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8`}
    >
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-teal-300 uppercase">
          <ShieldCheck className="h-3.5 w-3.5" />
          Genuine Check
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Genuine vs. Cracked Software
        </h2>
        <p className="mt-3 text-sm text-slate-400 sm:text-base">
          Why 5,000+ demo freelancers, agencies, and students choose official
          licenses over risky pirated activators.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left Card: Cracked Software Risks (Rose/Red tint) */}
        <div style={getStaggerStyle(0, 75)} className="reveal-stagger-item flex min-w-0 w-full">
          <MagicCard
            accent="rose"
            className="w-full rounded-2xl border-rose-500/30 bg-gradient-to-br from-rose-950/35 via-[#0F172A]/90 to-[#0F172A]/90 p-5 sm:p-8"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-500/80 via-red-500/60 to-transparent" />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/15 text-rose-400">
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Cracked &amp; Pirated Software
                    </h3>
                    <p className="text-xs font-medium text-rose-300/90">
                      KMS activators, pre-cracked zips &amp; patched installers
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-[11px] font-semibold text-rose-300">
                  <AlertTriangle className="h-3 w-3" />
                  High Risk
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {CRACKED_RISKS.map((risk) => (
                  <li
                    key={risk}
                    className="flex items-start gap-3 rounded-xl border border-rose-500/15 bg-rose-950/20 px-4 py-3 text-sm text-slate-200 transition-colors hover:border-rose-500/30"
                  >
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MagicCard>
        </div>

        {/* Right Card: NovaKey Genuine Guarantee (Teal/Emerald tint) */}
        <div style={getStaggerStyle(1, 75)} className="reveal-stagger-item flex min-w-0 w-full">
          <MagicCard
            accent="teal"
            className="w-full rounded-2xl border-teal-500/35 bg-gradient-to-br from-teal-950/35 via-[#0F172A]/90 to-emerald-950/25 p-5 shadow-[0_0_40px_-18px_rgba(20,184,166,0.35)] sm:p-8"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-400 via-emerald-400 to-transparent" />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-500/30 bg-teal-500/15 text-teal-300">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      NovaKey Genuine Guarantee
                    </h3>
                    <p className="text-xs font-medium text-teal-300/90">
                      Official keys, cloud sync &amp; 7-day support
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-teal-500/30 bg-teal-500/15 px-2.5 py-1 text-[11px] font-semibold text-teal-300">
                  <CheckCircle2 className="h-3 w-3" />
                  100% Verified
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {GENUINE_GUARANTEE.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 rounded-xl border border-teal-500/20 bg-teal-950/20 px-4 py-3 text-sm text-slate-100 transition-colors hover:border-teal-400/35"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MagicCard>
        </div>
      </div>
    </section>
  );
}
