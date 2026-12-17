import { useEffect, useRef, useState, useCallback } from 'react';
import { loadAll, onChange } from './db';

/* ---------- hash router ---------- */
export function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash || '#/');
  useEffect(() => {
    const on = () => setHash(window.location.hash || '#/');
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const path = hash.replace(/^#/, '') || '/';
  const [clean, anchor] = path.split('#');
  const parts = clean.split('/').filter(Boolean);
  return { path: clean, parts, anchor };
}

export function go(to) {
  const [p, a] = to.split('#');
  window.location.hash = a ? `${p}#${a}` : p;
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
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.style.animationDelay = `${Math.min(Number(e.target.dataset.reveal) || 0, 8) * 70}ms`;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    items.forEach((el) => io.observe(el));
    const safety = setTimeout(() => items.forEach((el) => el.classList.add('in')), 2500);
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

/* ---------- cursor-follow parallax (hero visual) ---------- */
export function useParallax(strength = 22) {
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
        el.style.setProperty('--px', `${(-nx * strength).toFixed(2)}px`);
        el.style.setProperty('--py', `${(-ny * strength).toFixed(2)}px`);
        el.style.setProperty('--rx', `${(ny * 7).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${(-nx * 7).toFixed(2)}deg`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, [strength]);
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
