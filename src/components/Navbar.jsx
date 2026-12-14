import { useState } from 'react';
import { Menu, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/catalog';

const NAV_LINKS = [
  { label: 'Products', href: '#catalog' },
  { label: 'Genuine Check', href: '#genuine-check' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'For Businesses', href: '#for-businesses' },
  { label: 'FAQ', href: '#faq' },
];

const TICKER_TEXT =
  '100% Genuine Demo Licenses · Instant Delivery · 1-Year Warranty · 5,000+ Demo Users Worldwide';

export default function Navbar({ onOpenQuickOrder }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello NovaKey Digital (Demo)! I would like to order a demo software license.'
  )}`;

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Announcement Seamless Marquee Ticker */}
      <div className="overflow-hidden border-b border-amber-500/20 bg-gradient-to-r from-[#090F1D] via-[#131C31] to-[#090F1D] py-2 text-xs font-medium text-amber-200/95">
        <div className="animate-ticker flex items-center whitespace-nowrap">
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 items-center gap-10 pr-10">
              {[0, 1, 2].map((idx) => (
                <span
                  key={`${group}-${idx}`}
                  className="inline-flex items-center gap-2.5 tracking-wide"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#F59E0B]" />
                  <span>{TICKER_TEXT}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Glass Navbar */}
      <nav
        aria-label="Primary Navigation"
        className="border-b border-[#1E293B]/90 bg-[#070B14]/80 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a href="#top" className="group flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/30 bg-gradient-to-br from-amber-500/20 via-amber-500/10 to-teal-500/20 shadow-[0_0_18px_-4px_rgba(245,158,11,0.45)] transition duration-300 group-hover:scale-105 group-hover:border-amber-400/60">
              <ShieldCheck className="h-5 w-5 text-amber-400" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                NovaKey <span className="text-amber-400">Digital</span>
              </span>
              <span className="text-[10px] font-medium tracking-wider text-teal-400/90 uppercase">
                Demo Storefront
              </span>
            </div>
          </a>

          {/* Desktop Links with Animated Gold Underline */}
          <div className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link-underline text-sm font-medium text-slate-300 transition-colors hover:text-amber-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer hidden items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_8px_24px_-6px_rgba(245,158,11,0.55)] transition duration-200 hover:-translate-y-0.5 hover:from-amber-400 hover:to-yellow-300 active:scale-95 sm:inline-flex"
            >
              <MessageCircle className="relative z-10 h-4 w-4" />
              <span className="relative z-10">Order on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center rounded-xl border border-[#1E293B] bg-[#0F172A]/80 p-2 text-slate-200 transition hover:border-amber-500/40 active:scale-95 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#1E293B] bg-[#070B14]/95 px-4 py-4 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800/70 hover:text-amber-300"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2.5 border-t border-[#1E293B] pt-3">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 active:scale-95"
                >
                  <MessageCircle className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">Order on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuickOrder();
                  }}
                  className="inline-flex items-center justify-center rounded-xl border border-[#1E293B] bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-slate-200 active:scale-95"
                >
                  Quick Order Form
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
