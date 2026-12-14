import { useState } from 'react';
import {
  ChevronDown,
  HelpCircle,
  Instagram,
  Mail,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  DISPLAY_WHATSAPP,
  FAQS,
  INSTAGRAM_HANDLE,
  SUPPORT_EMAIL,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function FaqAndFooter({ onOpenQuickOrder }) {
  const [openIndex, setOpenIndex] = useState(0);
  const [sectionRef, isVisible] = useScrollReveal();

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello NovaKey Digital (Demo)! I have a question about a demo software license.'
  )}`;

  const toggleFaq = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <>
      {/* Interactive FAQ Accordion */}
      <section
        id="faq"
        ref={sectionRef}
        className={`reveal ${isVisible ? 'is-visible' : ''} mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8`}
      >
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-sky-300 uppercase">
            <HelpCircle className="h-3.5 w-3.5" />
            Got Questions?
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Everything you need to know about authenticity, activation, payment
            options, and our 1-year warranty.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`glass-card rounded-2xl transition-colors duration-200 ${
                  isOpen ? 'border-amber-500/40' : 'hover:border-slate-700'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-base font-bold text-white sm:text-lg">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1E293B] bg-[#070B14] transition-transform duration-300 ${
                      isOpen ? 'rotate-180 border-amber-500/40 text-amber-400' : 'text-slate-400'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
                  <div className="accordion-inner">
                    <div className="border-t border-[#1E293B]/80 px-5 pt-3 pb-5 text-sm leading-relaxed text-slate-300 sm:px-6">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1E293B] bg-[#050811]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <a href="#top" className="inline-flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/30 bg-gradient-to-br from-amber-500/20 to-teal-500/20">
                  <ShieldCheck className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <span className="font-display text-lg font-bold text-white">
                    NovaKey <span className="text-amber-400">Digital</span>
                  </span>
                  <p className="text-[11px] font-medium tracking-wider text-teal-400 uppercase">
                    Authentic Software. Unbeatable Prices.
                  </p>
                </div>
              </a>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Demo digital storefront for DesignSuite Pro, CloudOffice 365, OS Pro
                Workstation, and CanvasMagic Pro licenses with instant delivery and
                1-year warranty.
              </p>

              <button
                type="button"
                onClick={onOpenQuickOrder}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-300 transition duration-200 hover:-translate-y-0.5 hover:bg-amber-500 hover:text-slate-950 active:scale-95"
              >
                Start Quick Order
              </button>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>
                  <a href="#catalog" className="nav-link-underline transition hover:text-amber-300">
                    Products Catalog
                  </a>
                </li>
                <li>
                  <a href="#genuine-check" className="nav-link-underline transition hover:text-amber-300">
                    Genuine Check
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="nav-link-underline transition hover:text-amber-300">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#for-businesses" className="nav-link-underline transition hover:text-amber-300">
                    For Businesses
                  </a>
                </li>
                <li>
                  <a href="#faq" className="nav-link-underline transition hover:text-amber-300">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Channels */}
            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
                Contact &amp; Support (7 Days)
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-slate-300 transition hover:text-teal-300"
                  >
                    <MessageCircle className="h-4 w-4 text-teal-400" />
                    <span className="font-mono-num">WhatsApp: {DISPLAY_WHATSAPP}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="inline-flex items-center gap-2.5 text-slate-300 transition hover:text-amber-300"
                  >
                    <Mail className="h-4 w-4 text-amber-400" />
                    <span>{SUPPORT_EMAIL}</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/novakey.demo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-slate-300 transition hover:text-sky-300"
                  >
                    <Instagram className="h-4 w-4 text-sky-400" />
                    <span>Instagram: {INSTAGRAM_HANDLE}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#1E293B] pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© 2026 NovaKey Digital (Demo). All rights reserved.</p>
            <p>Payments accepted: Mobile Wallet · Bank Transfer · Card</p>
          </div>
        </div>
      </footer>
    </>
  );
}
