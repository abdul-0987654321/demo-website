import { useState } from 'react';
import { Plus, Minus, MessageCircle, Mail, Instagram, Facebook, MousePointerClick, CreditCard, Send, PackageCheck, ShieldCheck, Clock, Users, Target, Download, KeyRound, Check, UserRound } from 'lucide-react';
import { PageHead, SectionHead, FinalCta } from '../components/Shared';
import { useReveal, cardSpotlight, go, asset } from '../lib/hooks';
import { getContent, getTeam } from '../lib/seed';

/* ---------------- How it works ---------------- */
const FULL_STEPS = [
  { icon: MousePointerClick, title: 'Choose your product', body: 'Browse the catalog or search for what you need. Each product page lists exactly what is included, how it is delivered and how long the licence lasts. If you cannot find a title, message us and we will source it.' },
  { icon: CreditCard, title: 'Place the order and pay', body: 'Fill in your name and WhatsApp number at checkout and pick a payment method. The next screen shows our account details with copy buttons, the exact amount, and your order reference beginning NK-.' },
  { icon: Send, title: 'Send us the receipt', body: 'Tap the WhatsApp button on that screen. Your full order summary is already written for you — just attach the payment screenshot and send it.' },
  { icon: PackageCheck, title: 'Get activated', body: 'We confirm the payment and send your licence key or account credentials, usually within minutes. If you need help installing or activating, we walk you through it on the same chat.' },
];

export function HowItWorks({ settings }) {
  const ref = useReveal();
  return (
    <>
      <PageHead eyebrow="How it works" title="From order to" accent="activation" lead="Four steps, and a person on WhatsApp for all of them." />
      <section className="pb-20 md:pb-28">
        <div className="shell">
          <div ref={ref} className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {FULL_STEPS.map((s, i) => (
              <div key={s.title} data-reveal={i} className="reveal glass relative p-7" onMouseMove={cardSpotlight}>
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent-soft/20 to-accent/10 text-accent-soft ring-1 ring-white/10"><s.icon size={20} /></span>
                  <span className="font-mono text-sm font-semibold text-slate-600">0{i + 1}</span>
                </div>
                <h2 className="mt-4 font-display text-lg font-extrabold text-white">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-20 md:pb-28">
        <div className="shell">
          <SectionHead eyebrow="Payment" title="Accepted" accent="methods" tone="accent" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {settings.payments.map((m) => (
              <div key={m.id} className="glass relative p-6">
                <h3 className="font-display text-base font-bold text-white">{m.label}</h3>
                <p className="mt-1.5 text-sm text-slate-400">{m.note}</p>
                <p className="mt-3 text-xs text-slate-500">Account details appear on screen as soon as you place an order.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalCta settings={settings} />
    </>
  );
}

/* ---------------- About ---------------- */
const VALUES = [
  { icon: ShieldCheck, title: 'Only genuine licences', body: 'We do not sell cracked or patched software. Every key and account we hand over is an official licence that updates normally.' },
  { icon: Clock, title: 'Delivery in minutes', body: 'Orders are processed by a person, not a queue. Most customers are activated within minutes of sending their receipt.' },
  { icon: Users, title: 'Support that answers', body: 'Installation and activation help is included with every order, on the same WhatsApp chat you ordered from.' },
  { icon: Target, title: 'Priced for this market', body: 'International list prices do not work here. We price in rupees, for buyers here, with local payment methods.' },
];

export function About({ settings }) {
  const ref = useReveal();
  const teamRef = useReveal();
  const c = getContent(settings);
  const team = getTeam(settings);
  return (
    <>
      <PageHead eyebrow={c.about_eyebrow} title={`${c.about_eyebrow} ${settings.store_name}`} lead={`${settings.tagline} ${c.about_lead_extra}`} />
      <section className="pb-20 md:pb-28">
        <div className="shell">
          <div ref={ref} className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {VALUES.map((v, i) => (
              <div key={v.title} data-reveal={i} className="reveal glass relative p-7" onMouseMove={cardSpotlight}>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent-soft/20 to-accent/10 text-accent-soft ring-1 ring-white/10"><v.icon size={19} /></span>
                <h2 className="mt-4 font-display text-lg font-extrabold text-white">{v.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{v.body}</p>
              </div>
            ))}
          </div>
          <div className="glass relative mt-6 grid gap-6 p-8 text-center sm:grid-cols-3">
            {[['5,000+', 'Orders delivered'], ['Minutes', 'Typical delivery time'], ['12 months', 'Warranty on every order']].map(([a, b]) => (
              <div key={b}>
                <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">{a}</p>
                <p className="mt-1 text-xs uppercase tracking-[.14em] text-slate-500">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {!!team.length && (
        <section className="pb-20 md:pb-28">
          <div className="shell">
            <SectionHead eyebrow={c.team_eyebrow} title={c.team_title} accent={c.team_accent} lead={c.team_lead} />
            <div ref={teamRef} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((m, i) => (
                <article key={m.id || i} data-reveal={i} className="reveal glass relative flex flex-col p-6" onMouseMove={cardSpotlight}>
                  <div className="tile-img relative aspect-[4/3] w-full overflow-hidden rounded-xl ring-1 ring-white/12">
                    {m.image_url ? (
                      <img
                        src={asset(m.image_url)}
                        alt={m.name || 'Team member'}
                        width={400}
                        height={300}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="grid h-full w-full place-items-center bg-gradient-to-br from-accent/20 to-accent-deep/15 text-accent-soft">
                        <UserRound size={48} strokeWidth={1.5} />
                      </div>
                    )}
                  </div>
                  <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight text-white">{m.name}</h3>
                  {m.role && <p className="mt-1 text-xs font-semibold uppercase tracking-[.14em] text-accent-soft">{m.role}</p>}
                  {m.bio && <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-400">{m.bio}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCta settings={settings} />
    </>
  );
}

/* ---------------- FAQ ---------------- */
const FAQS = [
  { q: 'Is the software genuine?', a: 'Yes. Everything we sell is an official licence, key or account. We never sell cracked or patched software, and every order carries a warranty for its full term.' },
  { q: 'What is the difference between "Own Email" and "Ready Account"?', a: 'With Own Email, the activation or team invite is attached to your own email address, so the licence stays under your control. With Ready Account, you receive fresh dedicated credentials that are ready to log in with straight away.' },
  { q: 'How do I place an order?', a: 'Pick a product, click Order now, and fill in your name and WhatsApp number. You will get an order reference and our payment account details on the next screen, then send us the receipt on WhatsApp.' },
  { q: 'How fast is delivery?', a: 'Most orders are delivered within minutes of the payment receipt being confirmed. Bundles and business orders can take a little longer because more accounts have to be prepared.' },
  { q: 'Which payment methods do you accept?', a: 'Mobile wallet and bank transfer, both in rupees. You do not need a foreign card. The exact account details are shown on screen after you place an order.' },
  { q: 'What if my key stops working?', a: 'Message us with your order reference inside the warranty period and we will replace the key or re-issue the account at no cost. This covers things like hardware changes and account resets.' },
  { q: 'Do you offer refunds?', a: 'If we cannot deliver a working licence, you get a full refund. Once a key or account has been delivered and activated it cannot be refunded, which is standard for digital licences — but the warranty replacement covers you if it stops working.' },
  { q: 'Do you help with installation?', a: 'Yes. Setup and activation help over WhatsApp is included with every order at no extra cost.' },
  { q: 'Can I buy several licences for my team?', a: 'Yes. Request a business quote and we will price the seats together, send a single invoice and prepare all the accounts at once.' },
];

export function Faq({ settings }) {
  const [open, setOpen] = useState(0);
  const ref = useReveal();
  return (
    <>
      <PageHead eyebrow="FAQ" title="Questions," accent="answered" lead="Everything customers usually ask before ordering. If yours is not here, message us on WhatsApp." />
      <section className="pb-20 md:pb-28">
        <div className="shell">
          <div ref={ref} className="max-w-3xl space-y-3">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} data-reveal={i} className="reveal rounded-2xl border border-white/12 bg-white/[.035] transition hover:border-accent-soft/35 hover:bg-white/[.055]">
                  <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="group flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left">
                    <span className="font-display text-[15px] font-bold text-white transition-colors group-hover:text-accent-soft">{f.q}</span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/8 text-accent-soft transition group-hover:bg-accent/20">{isOpen ? <Minus size={14} /> : <Plus size={14} />}</span>
                  </button>
                  <div className="grid transition-[grid-template-rows] duration-300 ease-out" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                    <div className="overflow-hidden"><p className="px-5 pb-5 text-sm leading-relaxed text-slate-400">{f.a}</p></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <FinalCta settings={settings} />
    </>
  );
}

/* ---------------- Guides ---------------- */
const ACTIVATION = [
  { title: 'Licence key products', steps: ['Install the software from the official installer link we send you.', 'Open the app and choose "Activate" or "Enter licence key".', 'Paste the key exactly as sent, with no extra spaces.', 'Keep the key and your order reference saved — you will need both for a warranty replacement.'] },
  { title: 'Own Email activation', steps: ['Send us the email address you want the licence attached to.', 'Accept the invite that arrives in that inbox.', 'Sign in to the app with that same email.', 'The licence now follows your account on any device you sign in to.'] },
  { title: 'Ready account products', steps: ['We send you the email and password on WhatsApp.', 'Sign in on the app or website.', 'Do not change the recovery email, or the warranty cannot be honoured.', 'Stay signed in — repeated sign-outs can trigger a security check.'] },
];

const DOWNLOAD = [
  { title: 'Before you install', steps: ['Uninstall any cracked or trial version of the same software first.', 'Turn off any "activator" tool — these break genuine licences.', 'Make sure you have enough free disk space and a stable connection.'] },
  { title: 'Getting the installer', steps: ['Use only the official download link we send with your order.', 'Pick the right build for your system, Windows or Mac.', 'Large suites can take a while — let it finish before activating.'] },
  { title: 'If something goes wrong', steps: ['Send us a screenshot of the exact error on WhatsApp.', 'Tell us your order reference beginning NK-.', 'We will either fix it on the chat or replace the licence.'] },
];

export function Guides({ kind, settings }) {
  const download = kind === 'download';
  const data = download ? DOWNLOAD : ACTIVATION;
  const ref = useReveal([kind]);
  return (
    <>
      <PageHead
        eyebrow="Guides"
        title={download ? 'Download' : 'Activation'}
        accent="guides"
        lead={download ? 'How to get the installer, what to remove first, and what to do if an install fails.' : 'How to activate each kind of product we deliver.'}
      />
      <section className="pb-20 md:pb-28">
        <div className="shell">
          <div className="mb-10 flex gap-2">
            <button onClick={() => go('/guides/activation')} className={`min-h-[44px] rounded-full px-4 py-2.5 text-sm font-semibold transition ${!download ? 'bg-gradient-to-r from-accent-soft to-accent-deep text-white' : 'bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'}`}>Activation</button>
            <button onClick={() => go('/guides/download')} className={`min-h-[44px] rounded-full px-4 py-2.5 text-sm font-semibold transition ${download ? 'bg-gradient-to-r from-accent-soft to-accent-deep text-white' : 'bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'}`}>Download</button>
          </div>
          <div ref={ref} className="grid gap-5 lg:grid-cols-3">
            {data.map((g, i) => (
              <div key={g.title} data-reveal={i} className="reveal glass relative p-7" onMouseMove={cardSpotlight}>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent-soft/20 to-accent/10 text-accent-soft ring-1 ring-white/10">{download ? <Download size={19} /> : <KeyRound size={19} />}</span>
                <h2 className="mt-4 font-display text-lg font-extrabold text-white">{g.title}</h2>
                <ol className="mt-4 space-y-3">
                  {g.steps.map((s, k) => (
                    <li key={s} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/8 font-mono text-[10px] font-bold text-slate-400">{k + 1}</span>{s}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalCta settings={settings} />
    </>
  );
}

/* ---------------- Contact ---------------- */
export function Contact({ settings }) {
  const ref = useReveal();
  const cards = [
    { icon: MessageCircle, label: 'WhatsApp', value: settings.whatsapp_display, href: `https://wa.me/${settings.whatsapp}`, note: 'Fastest — usually a reply within minutes', tone: 'text-emerald-400' },
    { icon: Mail, label: 'Email', value: settings.email, href: `mailto:${settings.email}`, note: 'For invoices and business enquiries', tone: 'text-accent-soft' },
    { icon: Instagram, label: 'Instagram', value: settings.instagram, href: '#', note: 'Deals and customer reviews', tone: 'text-pink-400' },
    { icon: Facebook, label: 'Facebook', value: settings.facebook, href: '#', note: 'Announcements and support posts', tone: 'text-blue-400' },
  ];
  return (
    <>
      <PageHead eyebrow="Contact" title="Talk to" accent="us" lead="WhatsApp is the quickest way to reach us — that is where orders, delivery and support all happen." />
      <section className="pb-20 md:pb-28">
        <div className="shell">
          <div ref={ref} className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((c, i) => (
              <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" data-reveal={i} className="reveal glass relative block p-7" onMouseMove={cardSpotlight}>
                <c.icon size={22} className={c.tone} />
                <h2 className="mt-4 font-display text-base font-bold text-white">{c.label}</h2>
                <p className="mt-1 break-all text-sm text-slate-300">{c.value}</p>
                <p className="mt-2 text-xs text-slate-500">{c.note}</p>
              </a>
            ))}
          </div>

          <div className="glass relative mt-6 p-7 md:p-9">
            <h2 className="font-display text-lg font-extrabold text-white">Business and bulk orders</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">Licensing five seats or more? Request a quote and we will price the seats together, prepare the accounts at once and send a single invoice.</p>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {['Volume pricing', 'Single invoice', 'One point of contact', 'Setup support for your team'].map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-slate-300">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/15 text-success"><Check size={12} /></span>{f}
                </li>
              ))}
            </ul>
            <button onClick={() => go('/checkout/business-quote')} className="accent-glow shimmer mt-6 min-h-[46px] rounded-full bg-gradient-to-r from-accent-soft to-accent-deep px-6 py-3.5 font-bold text-white transition hover:brightness-110 active:scale-[.97]">Request business quote</button>
          </div>
        </div>
      </section>
      <FinalCta settings={settings} />
    </>
  );
}
