import { Mail, Instagram, Facebook, ShieldCheck, ArrowRight } from 'lucide-react';
import { go, asset } from '../lib/hooks';
import { getCategories, getContent } from '../lib/seed';

export function WhatsAppIcon({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.25-1.64a11.9 11.9 0 0 0 5.81 1.48h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.24-6.2-3.51-8.4ZM12.07 21.82h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.22-3.71.97.99-3.62-.24-.37a9.9 9.9 0 0 1-1.52-5.24c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.9-9.92 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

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
  const tones = { accent: 'text-accent-soft', soft: 'text-violet-300' };
  const bars = {
    accent: 'bg-gradient-to-b from-accent-soft to-accent-deep',
    soft: 'bg-gradient-to-b from-[#DDD6FE] to-accent',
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
  const c = getContent(settings);
  return (
    <section className="py-16 md:py-24">
      <div className="shell">
        <div className="glass relative flex flex-col items-start gap-6 overflow-hidden p-7 md:flex-row md:items-center md:justify-between md:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-20 hidden h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,.20),transparent_68%)] sm:block" />
          <div className="relative max-w-xl">
            <h3 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">{c.missing_title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">{c.missing_body}</p>
          </div>
          <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="relative inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 font-bold text-[#052e22] shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 active:scale-[.98]">
            <WhatsAppIcon size={18} /> {c.missing_cta}
          </a>
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ settings }) {
  const c = getContent(settings);
  return (
    <section className="py-20 md:py-32">
      <div className="shell">
        <div className="glass relative overflow-hidden p-9 text-center md:p-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 hidden h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,.26),transparent_68%)] sm:block" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-24 hidden h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,.20),transparent_68%)] sm:block" />
          <div className="relative">
            <h2 className="font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">{c.final_title} <span className="text-grad">{c.final_accent}</span></h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">{c.final_body}</p>
            <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
              <button onClick={() => go('/products')} className="accent-glow shimmer group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-soft to-accent-deep px-8 py-4 font-bold text-white transition hover:brightness-110 active:scale-[.97]">
                {c.hero_primary_cta} <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
              <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-emerald-500 px-8 py-4 font-bold text-[#052e22] shadow-xl shadow-emerald-500/20 transition hover:bg-emerald-400 active:scale-[.98]">
                <WhatsAppIcon size={18} /> {c.hero_whatsapp_cta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ settings, products }) {
  const cats = getCategories(settings).filter((c) => products.some((p) => p.category === c.id));
  const content = getContent(settings);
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
              ? <img src={asset(settings.logo_url)} alt={settings.store_name} width={36} height={36} loading="lazy" decoding="async" className="h-9 w-auto max-w-[160px] object-contain" />
              : <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#FDE68A] via-gold to-[#D97706] font-display text-lg font-extrabold text-[#070B14]">{String(settings.store_name || 'O').charAt(0)}</span>}
            <span className="font-display text-lg font-extrabold text-white">{settings.store_name}{settings.store_suffix ? <span className="ml-1.5 text-accent-soft/85">{settings.store_suffix}</span> : null}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            {content.footer_blurb}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-accent/15 px-3 py-2 text-xs text-accent-soft ring-1 ring-accent-soft/25">
            <ShieldCheck size={13} className="text-success" /> {content.footer_badge}
          </p>
        </div>

        <Col title="Shop" items={[['All products', '/products'], ...cats.slice(0, 5).map((c) => [c.label, `/products/${c.id}`])]} />
        <Col title="Company" items={[['About us', '/about'], ['Contact', '/contact'], ['FAQ', '/faq'], ['How it works', '/how-it-works'], ['Activation guides', '/guides/activation'], ['Download guides', '/guides/download']]} />

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li><a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center gap-2 transition hover:text-white"><WhatsAppIcon size={15} className="text-emerald-400" /> {settings.whatsapp_display}</a></li>
            <li className="inline-flex items-center gap-2 break-all"><Mail size={14} className="text-accent-soft" /> {settings.email}</li>
            <li className="inline-flex items-center gap-2"><Instagram size={14} className="text-pink-400" /> {settings.instagram}</li>
            <li className="inline-flex items-center gap-2"><Facebook size={14} className="text-blue-400" /> {settings.facebook}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-5 pb-24 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:pb-6">
          <p>© {new Date().getFullYear()} {settings.store_name}{settings.store_suffix ? ` ${settings.store_suffix}` : ''}. All rights reserved.</p>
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
