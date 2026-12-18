import { MessageCircle, Mail, Instagram, Facebook, ShieldCheck, ArrowRight } from 'lucide-react';
import { go, asset } from '../lib/hooks';
import { CATEGORIES } from '../lib/seed';

export function PageHead({ eyebrow, title, accent, lead, children }) {
  return (
    <section className="pt-[132px] pb-12 md:pt-[164px] md:pb-16">
      <div className="shell">
        <div className="max-w-4xl">
          {eyebrow && <p className="rise text-[11px] font-bold uppercase tracking-[.22em] text-accent-soft">{eyebrow}</p>}
          <h1 className="rise mt-3 font-display text-[2.35rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.75rem]" style={{ animationDelay: '80ms' }}>
            {title} {accent && <span className="text-grad">{accent}</span>}
          </h1>
          {lead && <p className="rise mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg" style={{ animationDelay: '160ms' }}>{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, accent, lead, tone = 'accent' }) {
  const tones = { accent: 'text-accent-soft', warm: 'text-warm', 'warm-soft': 'text-warm-soft' };
  const bars = {
    accent: 'bg-gradient-to-b from-accent-soft to-accent-deep',
    warm: 'bg-gradient-to-b from-warm to-accent',
    'warm-soft': 'bg-gradient-to-b from-warm-soft to-accent',
  };
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <div className="flex items-stretch gap-4 sm:gap-5 lg:max-w-2xl">
        <span aria-hidden="true" className={`w-1 shrink-0 rounded-full ${bars[tone] || bars.accent}`} />
        <div className="min-w-0">
          {eyebrow && <p className={`text-[11px] font-bold uppercase tracking-[.22em] ${tones[tone] || tones.accent}`}>{eyebrow}</p>}
          <h2 className="mt-2 font-display text-[2.15rem] font-extrabold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.5rem]">
            {title} {accent && <span className="text-grad">{accent}</span>}
          </h2>
        </div>
      </div>
      {lead && <p className="max-w-md text-base leading-relaxed text-slate-400 lg:pb-1 lg:text-[17px]">{lead}</p>}
    </div>
  );
}

export function MissingSoftware({ settings }) {
  return (
    <section className="py-16 md:py-24">
      <div className="shell">
        <div className="glass relative flex flex-col items-start gap-6 overflow-hidden p-7 md:flex-row md:items-center md:justify-between md:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-20 hidden h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(255,107,87,.18),transparent_68%)] sm:block" />
          <div className="relative max-w-xl">
            <h3 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">Can’t find the software you need?</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">Send us the name on WhatsApp. We source most titles within a day and quote you a local price before you commit to anything.</p>
          </div>
          <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="relative inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 font-bold text-[#052e22] shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 active:scale-[.98]">
            <MessageCircle size={18} /> Request on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ settings }) {
  return (
    <section className="py-20 md:py-32">
      <div className="shell">
        <div className="glass relative overflow-hidden p-9 text-center md:p-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 hidden h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,.26),transparent_68%)] sm:block" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-24 hidden h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,107,87,.18),transparent_68%)] sm:block" />
          <div className="relative">
            <h2 className="font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">Go genuine <span className="text-grad">today</span></h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">Official licences, local prices and a real person on WhatsApp when you need help.</p>
            <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
              <button onClick={() => go('/products')} className="accent-glow shimmer group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-soft to-accent-deep px-8 py-4 font-bold text-white transition hover:brightness-110 active:scale-[.97]">
                Browse products <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
              <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-emerald-500 px-8 py-4 font-bold text-[#052e22] shadow-xl shadow-emerald-500/20 transition hover:bg-emerald-400 active:scale-[.98]">
                <MessageCircle size={18} /> Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ settings, products }) {
  const cats = CATEGORIES.filter((c) => products.some((p) => p.category === c.id));
  const Col = ({ title, items }) => (
    <div>
      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">{title}</h3>
      <ul className="mt-4 space-y-0.5 text-sm text-slate-400">
        {items.map(([label, to]) => (
          <li key={label}><button onClick={() => go(to)} className="inline-flex min-h-[44px] min-w-[44px] items-center rounded-md py-1 text-left transition hover:translate-x-0.5 hover:text-accent-soft lg:min-h-[34px]">{label}</button></li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="border-t border-white/10 bg-white/[.02]">
      <div className="shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            {settings.logo_url
              ? <img src={asset(settings.logo_url)} alt={settings.store_name} width={36} height={36} loading="lazy" decoding="async" className="h-9 w-auto max-w-[150px] object-contain" />
              : <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#FDE68A] via-gold to-[#D97706] font-display text-lg font-extrabold text-[#070B14]">N</span>}
            <span className="font-display text-lg font-extrabold text-white">{settings.store_name} <span className="text-accent-soft/85">{settings.store_suffix}</span></span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            Genuine software licences, keys and ready accounts at local prices — with instant delivery and a warranty on every order.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-accent/15 px-3 py-2 text-xs text-accent-soft ring-1 ring-accent-soft/25">
            <ShieldCheck size={13} className="text-success" /> Demo site — sample data only.
          </p>
        </div>

        <Col title="Shop" items={[['All products', '/products'], ...cats.slice(0, 5).map((c) => [c.label, `/products/${c.id}`])]} />
        <Col title="Company" items={[['About us', '/about'], ['Contact', '/contact'], ['FAQ', '/faq'], ['How it works', '/how-it-works'], ['Activation guides', '/guides/activation'], ['Download guides', '/guides/download']]} />

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li><a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center gap-2 transition hover:text-white"><MessageCircle size={14} className="text-emerald-400" /> {settings.whatsapp_display}</a></li>
            <li className="inline-flex items-center gap-2 break-all"><Mail size={14} className="text-warm-soft" /> {settings.email}</li>
            <li className="inline-flex items-center gap-2"><Instagram size={14} className="text-pink-400" /> {settings.instagram}</li>
            <li className="inline-flex items-center gap-2"><Facebook size={14} className="text-blue-400" /> {settings.facebook}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {settings.store_name} {settings.store_suffix}. Demo project.</p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => go('/faq')} className="inline-flex min-h-[44px] min-w-[44px] items-center transition hover:text-accent-soft lg:min-h-0">Refund policy</button>
            <button onClick={() => go('/guides/download')} className="inline-flex min-h-[44px] min-w-[44px] items-center transition hover:text-accent-soft lg:min-h-0">Delivery guide</button>
            <button onClick={() => go('/admin')} className="inline-flex min-h-[44px] min-w-[44px] items-center transition hover:text-accent-soft lg:min-h-0">Admin</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
