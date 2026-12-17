import { useState } from 'react';
import { MousePointerClick, CreditCard, MessageCircle, PackageCheck, Plus, Minus, Mail, Instagram, ShieldCheck, Clock, BadgeCheck, Headphones } from 'lucide-react';
import { useReveal, cardSpotlight } from '../lib/hooks';

/* ---------------- How it works ---------------- */
const STEPS = [
  { icon: MousePointerClick, title: 'Pick your product', body: 'Browse the catalog and choose the licence that fits. Every price is shown up front — no hidden extras.' },
  { icon: CreditCard, title: 'Checkout & pay', body: 'Fill in your details. You get our account number on screen with a copy button, plus your order reference.' },
  { icon: MessageCircle, title: 'Send the receipt', body: 'Tap the WhatsApp button — your order summary is already written. Just attach the payment screenshot.' },
  { icon: PackageCheck, title: 'Get your licence', body: 'We verify and deliver your key or account on WhatsApp, usually within minutes of confirmation.' },
];

export function HowItWorks() {
  const ref = useReveal();
  return (
    <section id="how" className="scroll-mt-24 py-20 md:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[.2em] text-teal-400">How it works</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Four steps, <span className="text-grad">minutes not days</span>
          </h2>
        </div>
        <div ref={ref} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.title} data-reveal={i} className="reveal glass relative p-6" onMouseMove={cardSpotlight}>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-400/20 to-teal-400/10 text-amber-300 ring-1 ring-white/10">
                  <s.icon size={19} />
                </span>
                <span className="font-mono text-xs font-semibold text-slate-600">0{i + 1}</span>
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Trust strip ---------------- */
const TRUST = [
  { icon: BadgeCheck, title: '100% genuine', body: 'Official licences only. Nothing cracked, nothing patched.' },
  { icon: Clock, title: 'Instant delivery', body: 'Most orders are delivered within minutes of payment confirmation.' },
  { icon: ShieldCheck, title: 'Warranty included', body: 'If a key stops working inside the warranty period, we replace it.' },
  { icon: Headphones, title: 'Real support', body: 'A person answers on WhatsApp — setup help included at no extra cost.' },
];

export function TrustStrip() {
  const ref = useReveal();
  return (
    <section className="py-16 md:py-20">
      <div className="shell">
        <div ref={ref} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map((t, i) => (
            <div key={t.title} data-reveal={i} className="reveal glass relative p-5" onMouseMove={cardSpotlight}>
              <t.icon size={20} className="text-teal-400" />
              <h3 className="mt-3 font-display text-base font-bold text-white">{t.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{t.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Business banner ---------------- */
export function BusinessBanner({ onQuote }) {
  return (
    <section className="py-10 md:py-14">
      <div className="shell">
        <div className="glass relative overflow-hidden p-8 md:p-12" onMouseMove={cardSpotlight}>
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-amber-500/18 blur-3xl" />
          <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-amber-400">For teams</p>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
                Licensing 5 seats or more?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-400">
                Volume pricing on workstation, office and creative licences, delivered against a single invoice with one point of contact.
              </p>
            </div>
            <button
              onClick={onQuote}
              className="shimmer shrink-0 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-7 py-4 font-bold text-[#070B14] shadow-xl shadow-amber-500/25 transition hover:brightness-110 active:scale-[.98]"
            >
              Request business quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
const FAQS = [
  { q: 'Are these licences genuine?', a: 'Yes. Everything we sell is an official licence, key or account. We never sell cracked or patched software, and every order carries a warranty.' },
  { q: 'How fast is delivery?', a: 'Most orders are delivered within minutes of the payment receipt being confirmed on WhatsApp. Bundles and business orders can take a little longer.' },
  { q: 'What is the difference between "Own Email" and "Ready Account"?', a: 'With Own Email, the activation or team invite is linked to your own email address. With Ready Account, you receive fresh dedicated credentials ready to log in with straight away.' },
  { q: 'Which payment methods do you accept?', a: 'Mobile wallet and bank transfer. The account details appear on screen as soon as you place an order, together with your order reference.' },
  { q: 'What happens if my key stops working?', a: 'Message us with your order reference inside the warranty period and we replace the key or re-issue the account at no cost.' },
  { q: 'Do you help with installation?', a: 'Yes. Setup and activation help over WhatsApp is included with every order.' },
];

export function Faq() {
  const [open, setOpen] = useState(0);
  const ref = useReveal();
  return (
    <section id="faq" className="scroll-mt-24 py-20 md:py-28">
      <div className="shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[.2em] text-sky-400">FAQ</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Questions, <span className="text-grad">answered</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Something not covered here? Message us on WhatsApp — we usually reply within a few minutes.
          </p>
        </div>
        <div ref={ref} className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} data-reveal={i} className="reveal rounded-2xl border border-white/12 bg-white/[.035] transition hover:border-white/20">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-display text-[15px] font-bold text-white">{f.q}</span>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/8 text-amber-300">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-300 ease-out" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-slate-400">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function Footer({ settings }) {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-white/10 bg-white/[.02]">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 font-display text-lg font-extrabold text-[#070B14]">N</span>
            <span className="font-display text-lg font-extrabold text-white">{settings.storeName} <span className="text-amber-400/80">{settings.storeSuffix}</span></span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            A demo digital storefront for genuine software licences, keys and ready accounts — with instant delivery and warranty on every order.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-amber-400/10 px-3 py-2 text-xs text-amber-300 ring-1 ring-amber-400/20">
            <ShieldCheck size={13} /> Demo site — all data and payments are sample data.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li>
              <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-white">
                <MessageCircle size={14} className="text-emerald-400" /> {settings.whatsappDisplay}
              </a>
            </li>
            <li className="inline-flex items-center gap-2 break-all"><Mail size={14} className="text-sky-400" /> {settings.email}</li>
            <li className="inline-flex items-center gap-2"><Instagram size={14} className="text-pink-400" /> {settings.instagram}</li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Store</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li><a href="#/#catalog" className="transition hover:text-white">All products</a></li>
            <li><a href="#/#how" className="transition hover:text-white">How it works</a></li>
            <li><a href="#/#faq" className="transition hover:text-white">FAQ</a></li>
            <li><a href="#/admin" className="transition hover:text-white">Admin dashboard</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {settings.storeName} {settings.storeSuffix}. Demo project.</p>
          <p>Built as a demonstration storefront — not a live business.</p>
        </div>
      </div>
    </footer>
  );
}
