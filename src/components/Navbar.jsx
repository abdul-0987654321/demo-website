import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle, ShieldCheck, LayoutDashboard } from 'lucide-react';
import { go, useScrollProgress, useBodyLock } from '../lib/hooks';

const LINKS = [
  { label: 'Products', to: '/#catalog' },
  { label: 'How it works', to: '/#how' },
  { label: 'FAQ', to: '/#faq' },
  { label: 'Contact', to: '/#contact' },
];

export default function Navbar({ settings }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const progress = useScrollProgress();
  useBodyLock(open);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jump = (to) => {
    setOpen(false);
    const [path, id] = to.split('#');
    if (window.location.hash.replace('#', '') !== (path || '/')) {
      window.location.hash = path || '/';
    }
    requestAnimationFrame(() => {
      const el = id && document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'bg-[#070B14]/85 backdrop-blur-xl border-b border-white/10' : 'border-b border-transparent'}`}>
        <div className="shell flex h-16 items-center justify-between gap-3 md:h-20">
          <button onClick={() => jump('/')} className="flex shrink-0 items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 font-display text-lg font-extrabold text-[#070B14]">N</span>
            <span className="text-left leading-tight">
              <span className="block font-display text-base font-extrabold tracking-tight text-white md:text-lg">{settings.storeName}</span>
              <span className="block text-[10px] font-medium uppercase tracking-[.18em] text-amber-400/80">{settings.storeSuffix}</span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <button key={l.label} onClick={() => jump(l.to)} className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white">
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/${settings.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden h-10 w-10 place-items-center rounded-full bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30 transition hover:bg-emerald-500/25 sm:grid"
            >
              <MessageCircle size={18} />
            </a>
            <button
              onClick={() => jump('/#catalog')}
              className="shimmer hidden rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-5 py-2.5 text-sm font-bold text-[#070B14] shadow-lg shadow-amber-500/25 transition hover:brightness-110 sm:block"
            >
              Shop now
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/12 bg-white/5 text-slate-200 lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <div className="h-[2px] w-full bg-white/5">
          <div className="h-full bg-gradient-to-r from-amber-400 via-teal-400 to-sky-400 transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button aria-label="Close menu" className="fade-in absolute inset-0 bg-[#070B14]/75 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="drawer-down absolute inset-x-0 top-16 mx-4 rounded-2xl border border-white/12 bg-[#0B1220]/97 p-3 shadow-2xl">
            {LINKS.map((l) => (
              <button key={l.label} onClick={() => jump(l.to)} className="block w-full rounded-xl px-4 py-3.5 text-left text-base font-semibold text-slate-200 active:bg-white/8">
                {l.label}
              </button>
            ))}
            <button onClick={() => { setOpen(false); go('/admin'); }} className="flex w-full items-center gap-2 rounded-xl px-4 py-3.5 text-left text-base font-semibold text-slate-400 active:bg-white/8">
              <LayoutDashboard size={16} /> Admin dashboard
            </button>
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
              <button onClick={() => jump('/#catalog')} className="rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 px-4 py-3 text-sm font-bold text-[#070B14]">Shop now</button>
              <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="grid place-items-center rounded-xl bg-emerald-500 px-4 py-3 text-sm font-bold text-[#052e22]">WhatsApp</a>
            </div>
            <p className="flex items-center justify-center gap-1.5 pt-3 text-[11px] text-slate-500">
              <ShieldCheck size={12} /> Demo store — no real payments
            </p>
          </div>
        </div>
      )}
    </>
  );
}
