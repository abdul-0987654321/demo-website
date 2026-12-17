import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { getState } from './store';

/* ---- hash router (works on GitHub Pages subpaths) ---- */
export function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash || '#/');
  useEffect(() => {
    const onHash = () => setHash(window.location.hash || '#/');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const path = hash.replace(/^#/, '') || '/';
  const [, head = '', tail = ''] = path.split('/');
  return { path, head, tail };
}

export function go(path) {
  window.location.hash = path;
  window.scrollTo({ top: 0, behavior: 'auto' });
}

/* ---- live store subscription ---- */
function subscribe(cb) {
  window.addEventListener('novakey:store', cb);
  window.addEventListener('storage', cb);
  return () => {
    window.removeEventListener('novakey:store', cb);
    window.removeEventListener('storage', cb);
  };
}
let cached = null;
let cachedKey = '';
function snapshot() {
  const s = getState();
  const key = JSON.stringify(s);
  if (key !== cachedKey) {
    cachedKey = key;
    cached = s;
  }
  return cached;
}
export function useStore() {
  return useSyncExternalStore(subscribe, snapshot, snapshot);
}

/* ---- reveal on scroll, with stagger ---- */
export function useReveal() {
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
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const i = Number(entry.target.dataset.reveal) || 0;
          entry.target.style.animationDelay = `${Math.min(i, 8) * 80}ms`;
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

/* ---- count-up when visible ---- */
export function useCounter(target, duration = 1600) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      setValue(target);
      return undefined;
    }
    let raf = 0;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - p) ** 3;
        setValue(Math.round(target * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
        else setValue(target);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) run(); }, { threshold: 0.35 });
    io.observe(el);
    /* safety net: never leave the number sitting at 0 */
    const fallback = setTimeout(run, 1400);
    /* hard guarantee: if rAF never progresses, show the real figure anyway */
    const hardStop = setTimeout(() => { cancelAnimationFrame(raf); setValue(target); }, 1400 + duration + 600);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(fallback);
      clearTimeout(hardStop);
    };
  }, [target, duration]);
  return [ref, value];
}

/* ---- per-card spotlight position ---- */
export function cardSpotlight(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--cx', `${e.clientX - r.left}px`);
  el.style.setProperty('--cy', `${e.clientY - r.top}px`);
}

/* ---- scroll progress 0..1 ---- */
export function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        setP(h > 0 ? Math.min(window.scrollY / h, 1) : 0);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return p;
}

/* ---- lock body scroll ---- */
export function useBodyLock(active) {
  useEffect(() => {
    if (!active) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [active]);
}
