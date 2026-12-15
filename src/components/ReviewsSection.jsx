import { BadgeCheck, Instagram, Star } from 'lucide-react';
import { INSTAGRAM_HANDLE, REVIEWS } from '../data/catalog';
import { getStaggerStyle, useScrollReveal } from '../hooks/useScrollReveal';
import MagicCard from './MagicCard';

export default function ReviewsSection() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      ref={sectionRef}
      className={`reveal ${isVisible ? 'is-visible' : ''} border-y border-[#1E293B] bg-[#070B14]/70 py-16 sm:py-20`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-teal-300 uppercase">
              <Instagram className="h-3.5 w-3.5" />
              Verified Customer Reviews
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Trusted by 5,000+ Demo Users
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Sample feedback from demo community buyers on{' '}
              <span className="font-semibold text-amber-300">{INSTAGRAM_HANDLE}</span>.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl border border-[#1E293B] bg-[#0F172A]/85 px-4 py-2.5 text-xs font-semibold text-slate-200">
            <div className="flex items-center gap-0.5 text-amber-400">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} className="h-3.5 w-3.5 fill-amber-400" />
              ))}
            </div>
            <span>4.9 / 5.0 Verified Rating</span>
          </div>
        </div>

        {/* 2x2 Grid with Staggered Reveal & Magic Card Spotlights */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {REVIEWS.map((review, idx) => (
            <div
              key={review.handle}
              style={getStaggerStyle(idx, 75)}
              className="reveal-stagger-item flex min-w-0 w-full"
            >
              <MagicCard
                as="article"
                accent="teal"
                className="w-full rounded-2xl p-5 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-500/30 bg-gradient-to-br from-amber-500/20 to-teal-500/20 font-mono-num text-sm font-bold text-amber-300">
                        {review.handle.slice(1, 3).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono-num text-sm font-bold text-white">
                            {review.handle}
                          </span>
                          <BadgeCheck className="h-4 w-4 text-teal-400" />
                        </div>
                        <span className="text-xs text-slate-400">
                          {review.verifiedLabel}
                        </span>
                      </div>
                    </div>

                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
                      {review.tag}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#1E293B] pt-4 text-xs text-slate-400">
                  <span>{review.meta}</span>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-3 w-3 fill-amber-400" />
                    ))}
                  </div>
                </div>
              </MagicCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
