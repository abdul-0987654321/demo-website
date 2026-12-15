import { ArrowRight, Building2, FileText, Headphones, Layers } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function BusinessBanner({ onRequestBusinessQuote }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="for-businesses"
      ref={sectionRef}
      className={`reveal ${isVisible ? 'is-visible' : ''} mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8`}
    >
      <div className="relative overflow-hidden rounded-3xl border border-amber-500/35 bg-gradient-to-br from-amber-500/15 via-[#0F172A]/95 to-teal-500/10 p-7 shadow-[0_24px_60px_-20px_rgba(245,158,11,0.28)] backdrop-blur-xl sm:p-10 lg:p-12">
        {/* Decorative Gold Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl"
        />

        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/15 px-3.5 py-1 text-xs font-semibold tracking-wider text-amber-300 uppercase">
              <Building2 className="h-3.5 w-3.5" />
              For Businesses, Agencies &amp; Schools
            </span>

            <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Equip Your Entire Team with Volume Licensing
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Unlock special bulk demo pricing on{' '}
              <span className="font-semibold text-white">5+ licences</span> across
              OS Pro Workstation, CloudOffice 365, Office Desktop Plus, and DesignSuite Pro —
              complete with official invoices and dedicated onboarding support.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-xl border border-[#1E293B] bg-[#070B14]/75 px-3.5 py-2 text-xs font-medium text-slate-200 sm:text-sm">
                <Layers className="h-4 w-4 text-amber-400" />
                Bulk Pricing (5+ Seats)
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-[#1E293B] bg-[#070B14]/75 px-3.5 py-2 text-xs font-medium text-slate-200 sm:text-sm">
                <FileText className="h-4 w-4 text-teal-400" />
                Official Company Invoices
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-[#1E293B] bg-[#070B14]/75 px-3.5 py-2 text-xs font-medium text-slate-200 sm:text-sm">
                <Headphones className="h-4 w-4 text-sky-400" />
                Dedicated Setup Support
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <button
              type="button"
              onClick={onRequestBusinessQuote}
              className="btn-shimmer btn-shimmer-auto inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-6 py-4 text-sm font-bold text-slate-950 shadow-[0_12px_32px_-8px_rgba(245,158,11,0.6)] transition duration-200 hover:-translate-y-0.5 hover:from-amber-400 hover:to-yellow-300 active:scale-95 sm:w-auto sm:text-base"
            >
              <span className="relative z-10">Request Business Quote</span>
              <ArrowRight className="relative z-10 h-4 w-4" />
            </button>
            <p className="text-xs text-slate-400 lg:text-right">
              Fast response for software houses, schools &amp; corporate offices
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
