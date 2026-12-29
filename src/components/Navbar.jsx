import { useEffect, useRef, useState } from 'react';
import { Menu, X, Search as SearchIcon, ChevronDown, Check } from 'lucide-react';
import { WhatsAppIcon } from './Shared';
import { go, useScrollProgress, useBodyLock, useRoute, asset } from '../lib/hooks';
import { getCategories, getContent } from '../lib/seed';

const GUIDES = [
  { label: 'Activation guides', to: '/guides/activation' },
  { label: 'Download guides', to: '/guides/download' },
];

export default function Navbar({ settings, products, onSearch }) {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(null);
  const [solid, setSolid] = useState(false);
  const [mobileSub, setMobileSub] = useState(null);
  const progress = useScrollProgress();
  const { path } = useRoute();
  const navRef = useRef(null);
  const closeTimer = useRef(null);
  const productsBtnRef = useRef(null);
  const guidesBtnRef = useRef(null);
  useBodyLock(open);

  const canHover = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openOnHover = (name) => {
    if (!canHover()) return;
    cancelClose();
    setMenu(name);
  };

  const scheduleClose = () => {
    if (!canHover()) return;
    cancelClose();
    closeTimer.current = setTimeout(() => {
      setMenu(null);
      closeTimer.current = null;
    }, 180);
  };

  useEffect(() => () => cancelClose(), []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setSolid(window.scrollY > 20));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => { setOpen(false); setMenu(null); setMobileSub(null); }, [path]);

  useEffect(() => {
    const onDoc = (e) => { if (navRef.current && !navRef.current.contains(e.target)) { cancelClose(); setMenu(null); } };
    document.addEventListener('pointerdown', onDoc);
    return () => document.removeEventListener('pointerdown', onDoc);
  }, []);

  useEffect(() => {
    if (!menu) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      const prev = menu;
      cancelClose();
      setMenu(null);
      if (prev === 'products') productsBtnRef.current?.focus();
      else if (prev === 'guides') guidesBtnRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  const count = (id) => products.filter((p) => p.category === id).length;
  const allCats = getCategories(settings);
  const cats = allCats.filter((c) => count(c.id) > 0);
  const content = getContent(settings);
  const ticker = Array.isArray(content.ticker) && content.ticker.length ? content.ticker : ['100% Genuine'];
  const active = (to) => path === to || (to !== '/' && path.startsWith(to));

  return (
    <>
      {/* ticker strip */}
      <div className="fixed inset-x-0 top-0 z-50 overflow-hidden border-b border-white/10 bg-[#0B1220] py-1.5">
        <div className="marquee" aria-hidden="true">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex shrink-0 items-center gap-1.5 px-5 text-[11px] font-medium text-slate-400">
              <Check size={11} className="text-success" />{t}
            </span>
          ))}
        </div>
      </div>

      <header ref={navRef} className={`fixed inset-x-0 top-[29px] z-50 transition-colors duration-300 ${solid ? 'border-b border-white/10 bg-[#070B14]/90 backdrop-blur-xl' : 'border-b border-transparent'}`}>
        <div className="shell flex h-16 items-center justify-between gap-3 md:h-[68px]">
          <button onClick={() => go('/')} className="group flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-xl transition hover:opacity-90">
            {settings.logo_url
              ? <img src={asset(settings.logo_url)} alt={settings.store_name} width={36} height={36} loading="lazy" decoding="async" className="h-9 w-auto max-w-[160px] object-contain" />
              : <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#FDE68A] via-gold to-[#D97706] font-display text-lg font-extrabold text-[#070B14] transition-transform group-hover:scale-105">{String(settings.store_name || 'O').charAt(0)}</span>}
            <span className="text-left leading-tight">
              <span className="block font-display text-[15px] font-extrabold tracking-tight text-white md:text-[17px]">{settings.store_name}</span>
              {settings.store_suffix && (
                <span className="block text-[9px] font-semibold uppercase tracking-[.2em] text-accent-soft/85">{settings.store_suffix}</span>
              )}
            </span>
          </button>

          {/* desktop nav */}
          <nav className="hidden items-center gap-0.5 xl:flex">
            <div
              className="relative"
              onPointerEnter={() => openOnHover('products')}
              onPointerLeave={scheduleClose}
            >
              <button
                ref={productsBtnRef}
                type="button"
                aria-expanded={menu === 'products'}
                aria-haspopup="menu"
                onClick={() => { cancelClose(); setMenu(menu === 'products' ? null : 'products'); }}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-white/5 hover:text-white ${active('/products') ? 'text-white' : 'text-slate-300'}`}
              >
                Products <ChevronDown size={14} className={`transition-transform ${menu === 'products' ? 'rotate-180' : ''}`} />
              </button>
              {menu === 'products' && (
                <div className="absolute left-0 top-full pt-1.5" onPointerEnter={() => openOnHover('products')}>
                  <div role="menu" className="pop-in w-[300px] overflow-hidden rounded-2xl border border-white/12 bg-[#0B1220]/98 p-2 shadow-2xl">
                    <button role="menuitem" onClick={() => { cancelClose(); setMenu(null); go('/products'); }} className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/6">
                      All products <span className="text-xs text-slate-500">{products.length}</span>
                    </button>
                    <div className="my-1 h-px bg-white/8" />
                    {cats.map((c) => (
                      <button key={c.id} role="menuitem" onClick={() => { cancelClose(); setMenu(null); go(`/products/${c.id}`); }} className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm text-slate-300 transition hover:bg-white/6 hover:text-white">
                        {c.label} <span className="text-xs text-slate-600">{count(c.id)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div
              className="relative"
              onPointerEnter={() => openOnHover('guides')}
              onPointerLeave={scheduleClose}
            >
              <button
                ref={guidesBtnRef}
                type="button"
                aria-expanded={menu === 'guides'}
                aria-haspopup="menu"
                onClick={() => { cancelClose(); setMenu(menu === 'guides' ? null : 'guides'); }}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-white/5 hover:text-white ${active('/guides') ? 'text-white' : 'text-slate-300'}`}
              >
                Guides <ChevronDown size={14} className={`transition-transform ${menu === 'guides' ? 'rotate-180' : ''}`} />
              </button>
              {menu === 'guides' && (
                <div className="absolute left-0 top-full pt-1.5" onPointerEnter={() => openOnHover('guides')}>
                  <div role="menu" className="pop-in w-[240px] overflow-hidden rounded-2xl border border-white/12 bg-[#0B1220]/98 p-2 shadow-2xl">
                    {GUIDES.map((g) => (
                      <button key={g.to} role="menuitem" onClick={() => { cancelClose(); setMenu(null); go(g.to); }} className="block w-full rounded-xl px-3.5 py-2.5 text-left text-sm text-slate-300 transition hover:bg-white/6 hover:text-white">{g.label}</button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {[['How it works', '/how-it-works'], ['About', '/about'], ['FAQ', '/faq'], ['Contact', '/contact']].map(([label, to]) => (
              <button key={to} onClick={() => go(to)} className={`rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-white/5 hover:text-white ${active(to) ? 'text-white' : 'text-slate-300'}`}>{label}</button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={onSearch} aria-label="Search products" className="grid h-11 w-11 place-items-center rounded-full bg-white/6 text-slate-300 ring-1 ring-white/12 transition hover:bg-white/12 hover:text-white hover:ring-white/25 active:scale-95">
              <SearchIcon size={17} />
            </button>
            <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="hidden h-11 w-11 place-items-center rounded-full bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30 transition hover:bg-emerald-500/25 hover:ring-emerald-400/50 active:scale-95 sm:grid">
              <WhatsAppIcon size={18} />
            </a>
            <button onClick={() => go('/products')} className="accent-glow shimmer hidden min-h-[44px] rounded-full bg-gradient-to-r from-accent-soft to-accent-deep px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-110 active:scale-[.97] sm:block">
              Shop now
            </button>
            <button onClick={() => setOpen((v) => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/5 text-slate-200 transition hover:border-white/25 hover:bg-white/10 hover:text-white active:scale-95 xl:hidden">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <div className="h-[2px] w-full bg-white/5">
          <div className="h-full bg-gradient-to-r from-[#DDD6FE] via-accent-soft to-accent transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
        </div>
      </header>

      {/* mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 xl:hidden">
          <button aria-label="Close menu" className="overlay-in absolute inset-0 bg-[#070B14]/80 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="pop-in absolute inset-x-0 top-[97px] mx-3 max-h-[calc(100vh-115px)] overflow-y-auto rounded-2xl border border-white/12 bg-[#0B1220]/98 p-3 shadow-2xl">
            <button onClick={() => setMobileSub(mobileSub === 'p' ? null : 'p')} className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-semibold text-slate-100 transition hover:bg-white/6 active:bg-white/8">
              Products <ChevronDown size={16} className={`transition-transform ${mobileSub === 'p' ? 'rotate-180' : ''}`} />
            </button>
            {mobileSub === 'p' && (
              <div className="mb-1 ml-3 border-l border-white/10 pl-3">
                <button onClick={() => go('/products')} className="block min-h-[44px] w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-white transition hover:bg-white/6 active:bg-white/8">All products</button>
                {cats.map((c) => (
                  <button key={c.id} onClick={() => go(`/products/${c.id}`)} className="flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-slate-300 transition hover:bg-white/6 hover:text-white active:bg-white/8">
                    {c.label} <span className="text-xs text-slate-600">{count(c.id)}</span>
                  </button>
                ))}
              </div>
            )}

            <button onClick={() => setMobileSub(mobileSub === 'g' ? null : 'g')} className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-semibold text-slate-100 transition hover:bg-white/6 active:bg-white/8">
              Guides <ChevronDown size={16} className={`transition-transform ${mobileSub === 'g' ? 'rotate-180' : ''}`} />
            </button>
            {mobileSub === 'g' && (
              <div className="mb-1 ml-3 border-l border-white/10 pl-3">
                {GUIDES.map((g) => (
                  <button key={g.to} onClick={() => go(g.to)} className="block min-h-[44px] w-full rounded-lg px-3 py-2.5 text-left text-sm text-slate-300 transition hover:bg-white/6 hover:text-white active:bg-white/8">{g.label}</button>
                ))}
              </div>
            )}

            {[['How it works', '/how-it-works'], ['About', '/about'], ['FAQ', '/faq'], ['Contact', '/contact']].map(([label, to]) => (
              <button key={to} onClick={() => go(to)} className="block min-h-[44px] w-full rounded-xl px-4 py-3 text-left text-base font-semibold text-slate-100 transition hover:bg-white/6 active:bg-white/8">{label}</button>
            ))}

            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
              <button onClick={() => go('/products')} className="accent-glow min-h-[44px] rounded-xl bg-gradient-to-r from-accent-soft to-accent-deep px-4 py-3 text-sm font-bold text-white transition hover:brightness-110 active:scale-[.98]">Shop now</button>
              <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-bold text-[#052e22] transition hover:bg-emerald-400 active:scale-[.98]"><WhatsAppIcon size={16} /> WhatsApp</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
