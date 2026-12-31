import { useEffect, useRef, useState, useCallback } from 'react';
import { loadAll, onChange } from './db';

/* ---------- browser path router ---------- */
const ROUTE_BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
const NAV_EVENT = 'novakey:navigate';

function readRoute() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#/')) {
    const legacy = hash.slice(1);
    const [pathWithQ, anchor] = legacy.split('#');
    const [clean, q = ''] = pathWithQ.split('?');
    return {
      path: clean || '/',
      parts: (clean || '/').split('/').filter(Boolean),
      search: q ? `?${q}` : '',
      anchor: anchor || '',
    };
  }
  let p = window.location.pathname || '/';
  if (ROUTE_BASE && p.startsWith(ROUTE_BASE)) {
    p = p.slice(ROUTE_BASE.length) || '/';
  }
  const clean = p.startsWith('/') ? p : `/${p}`;
  const anchor = hash.startsWith('#') ? hash.slice(1) : '';
  return {
    path: clean,
    parts: clean.split('/').filter(Boolean),
    search: window.location.search || '',
    anchor,
  };
}

export function useRoute() {
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const on = () => setRoute(readRoute());
    window.addEventListener('popstate', on);
    window.addEventListener('hashchange', on);
    window.addEventListener(NAV_EVENT, on);
    return () => {
      window.removeEventListener('popstate', on);
      window.removeEventListener('hashchange', on);
      window.removeEventListener(NAV_EVENT, on);
    };
  }, []);
  return route;
}

export function go(to) {
  const [beforeHash, a = ''] = to.split('#');
  const [p, q = ''] = beforeHash.split('?');
  const norm = p.startsWith('/') ? p : `/${p}`;
  const targetUrl = `${ROUTE_BASE}${norm}${q ? `?${q}` : ''}${a ? `#${a}` : ''}` || '/';
  if (window.location.pathname + window.location.search + window.location.hash !== targetUrl) {
    window.history.pushState(null, '', targetUrl);
  }
  window.dispatchEvent(new Event(NAV_EVENT));
  if (!a) window.scrollTo({ top: 0, behavior: 'auto' });
}

/* ---------- data ---------- */
export function useData() {
  const [state, setState] = useState({ products: [], settings: null, orders: [], loading: true, error: null });

  const refresh = useCallback(async () => {
    try {
      const data = await loadAll();
      setState({ ...data, loading: false, error: null });
    } catch (e) {
      setState((s) => ({ ...s, loading: false, error: e.message || 'Could not load data.' }));
    }
  }, []);

  useEffect(() => {
    refresh();
    return onChange(refresh);
  }, [refresh]);

  return { ...state, refresh };
}

/* ---------- reveal on scroll ---------- */
export function useReveal(deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const items = root.querySelectorAll('[data-reveal]');
    if (!items.length) return undefined;
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const mobile = window.innerWidth < 768;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.style.animationDelay = mobile ? '0ms' : `${Math.min(Number(e.target.dataset.reveal) || 0, 8) * 60}ms`;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { rootMargin: mobile ? '0px 0px 120px 0px' : '0px 0px -6% 0px', threshold: 0.01 });
    items.forEach((el) => io.observe(el));
    const safety = setTimeout(() => items.forEach((el) => el.classList.add('in')), mobile ? 650 : 2000);
    return () => { io.disconnect(); clearTimeout(safety); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}

/* ---------- counter ---------- */
export function useCounter(target, duration = 1500) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setValue(target); return undefined; }
    let raf = 0; let started = false;
    const run = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min((now - t0) / duration, 1);
        setValue(Math.round(target * (1 - (1 - p) ** 3)));
        if (p < 1) raf = requestAnimationFrame(tick); else setValue(target);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(); } }, { threshold: 0.35 })
      : null;
    io?.observe(el);
    const fb = setTimeout(run, 1200);
    const hard = setTimeout(() => { cancelAnimationFrame(raf); setValue(target); }, 1200 + duration + 600);
    return () => { io?.disconnect(); cancelAnimationFrame(raf); clearTimeout(fb); clearTimeout(hard); };
  }, [target, duration]);
  return [ref, value];
}

/* ---------- card spotlight (rAF-throttled, fine pointers only) ---------- */
let spotlightRaf = 0;
export function cardSpotlight(e) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const el = e.currentTarget;
  const cx = e.clientX;
  const cy = e.clientY;
  cancelAnimationFrame(spotlightRaf);
  spotlightRaf = requestAnimationFrame(() => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--cx', `${cx - r.left}px`);
    el.style.setProperty('--cy', `${cy - r.top}px`);
  });
}

/* ---------- centre logo cursor tilt (max ±18deg) ---------- */
export function useLogoTilt(maxDeg = 18) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty('--ly', `${(nx * maxDeg * 2).toFixed(2)}deg`);
        el.style.setProperty('--lx', `${(-ny * maxDeg * 2).toFixed(2)}deg`);
      });
    };
    const reset = () => {
      cancelAnimationFrame(raf);
      el.style.setProperty('--ly', '0deg');
      el.style.setProperty('--lx', '0deg');
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      cancelAnimationFrame(raf);
    };
  }, [maxDeg]);
  return ref;
}

/* ---------- scroll progress ---------- */
export function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        setP(h > 0 ? Math.min(window.scrollY / h, 1) : 0);
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return p;
}

/* ---------- body scroll lock ---------- */
export function useBodyLock(active) {
  useEffect(() => {
    if (!active) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [active]);
}

/* ---------- asset path (handles the GitHub Pages subpath) ---------- */
export function asset(p) {
  if (!p) return p;
  if (/^(https?:|data:|blob:)/i.test(p)) return p;
  return `${import.meta.env.BASE_URL}${String(p).replace(/^\.?\//, '')}`;
}
