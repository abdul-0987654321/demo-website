import { useEffect, useMemo, useState } from 'react';
import {
  Lock,
  Plus,
  Trash2,
  Save,
  ArrowLeft,
  ArrowRight,
  Package,
  Settings as Cog,
  Receipt,
  Pencil,
  X,
  Loader2,
  Database,
  LogOut,
  ShoppingBag,
  Clock,
  CheckCircle2,
  Wallet,
  BarChart3,
  AlertTriangle,
  FileText,
  Users,
  FolderPlus,
  ChevronDown,
  Mail,
  Send,
  Layers,
  KeyRound,
  Search as SearchIcon,
  HelpCircle,
} from 'lucide-react';
import ProductImage from '../components/ProductImage';
import ImageUpload from '../components/ImageUpload';
import { go, useBodyLock, useCounter, cardSpotlight } from '../lib/hooks';
import { upsertProduct, deleteProduct, saveSettings, updateOrderStatus, sendOrderEmail, adminSignIn, adminSignOut, adminChangePassword, restoreSession, onAuthExpired, MODE } from '../lib/db';
import { getCategories, getContent, getTeam, DEFAULT_CONTENT, DEFAULT_TEAM, isOutOfStock, getProductPlans, formatLicenceTerm } from '../lib/seed';

const FIELD = 'w-full rounded-lg border border-white/12 bg-white/[.04] px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-accent-soft/50';
const LABEL = 'mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400';
const HELP = 'mt-1.5 block text-xs leading-relaxed text-slate-500';
const SESSION = 'novakey.admin.session';

const slug = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `item-${Date.now()}`;
const uniqueSlug = (s, existing = []) => {
  const base = slug(s);
  if (!existing.includes(base)) return base;
  let i = 2;
  while (existing.includes(`${base}-${i}`)) i += 1;
  return `${base}-${i}`;
};

const blank = () => ({
  _draftKey: `new-${Date.now()}`,
  id: '', name: '', category: 'creative', tagline: '', description: '',
  price: 1000, compare_at: 2000, unit: '/month', licence_term: '', delivery: 'Licence key',
  badge: '', featured: false, best_seller: false, image_url: '',
  features: [], plans: [], stock: 'In stock', sort: 99, track_stock: false, stock_quantity: 0,
});

/* ---------------- dashboard stat card ---------------- */
function StatCard({ icon: Icon, label, value, prefix = '', tone = 'accent', spanClass = '' }) {
  const [ref, count] = useCounter(value);
  const tones = {
    accent: 'bg-accent/15 text-accent-soft ring-accent-soft/25',
    warm: 'bg-warm/15 text-warm-soft ring-warm/25',
    'warm-soft': 'bg-warm-soft/15 text-warm-soft ring-warm-soft/25',
    success: 'bg-success/15 text-success ring-success/25',
    violet: 'bg-violet-400/15 text-violet-300 ring-violet-400/25',
    rose: 'bg-rose-500/15 text-rose-300 ring-rose-400/25',
  };

  return (
    <div ref={ref} className={`glass relative p-4 sm:p-5 ${spanClass}`} onMouseMove={cardSpotlight}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{label}</span>
        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ring-1 ${tones[tone]}`}>
          <Icon size={15} />
        </span>
      </div>
      <p className="mt-3 font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
        {prefix}{prefix ? ' ' : ''}{count.toLocaleString('en-US')}
      </p>
    </div>
  );
}

/* ---------------- 14-day orders SVG bar chart ---------------- */
function OrdersChart({ orders }) {
  const days = useMemo(() => {
    const counts = new Map();
    orders.forEach((o) => {
      if (!o.created_at) return;
      const d = new Date(o.created_at);
      if (Number.isNaN(d.getTime())) return;
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      counts.set(key, (counts.get(key) || 0) + 1);
    });

    const list = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      list.push({
        key,
        short: `${d.getDate()}/${d.getMonth() + 1}`,
        label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        count: counts.get(key) || 0,
      });
    }
    return list;
  }, [orders]);

  const maxCount = Math.max(...days.map((d) => d.count), 1);

  return (
    <div className="glass relative p-5 sm:p-6" onMouseMove={cardSpotlight}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent/15 text-accent-soft ring-1 ring-accent-soft/25">
            <BarChart3 size={15} />
          </span>
          <div>
            <h2 className="font-display text-sm font-extrabold text-white">Orders per day</h2>
            <p className="text-xs text-slate-500">Last 14 days</p>
          </div>
        </div>
        {orders.length > 0 && (
          <span className="text-xs text-slate-400">
            Peak: <strong className="text-white">{Math.max(...days.map((d) => d.count))}</strong> / day
          </span>
        )}
      </div>

      {!orders.length ? (
        <p className="mt-5 rounded-xl border border-dashed border-white/12 bg-white/[.02] px-4 py-8 text-center text-sm text-slate-400">
          No orders yet. Daily order activity for the last 14 days will appear here once customers place orders.
        </p>
      ) : (
        <div className="mt-4">
          <svg
            viewBox="0 0 560 176"
            className="h-44 w-full overflow-visible"
            role="img"
            aria-label="Bar chart of orders per day over the last 14 days"
          >
            <defs>
              <linearGradient id="admin-bar-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-accent-soft)" />
                <stop offset="100%" stopColor="var(--color-accent-deep)" stopOpacity="0.88" />
              </linearGradient>
            </defs>

            {/* Horizontal guides */}
            {[0, 0.5, 1].map((t) => {
              const y = 132 - t * 104;
              return (
                <line
                  key={t}
                  x1="8"
                  y1={y}
                  x2="552"
                  y2={y}
                  stroke="rgba(148, 163, 184, 0.14)"
                  strokeDasharray={t > 0 ? '3 4' : undefined}
                />
              );
            })}

            {days.map((d, idx) => {
              const slotW = 544 / 14;
              const barW = Math.min(24, slotW - 10);
              const x = 8 + idx * slotW + (slotW - barW) / 2;
              const barH = d.count > 0 ? Math.max((d.count / maxCount) * 100, 8) : 3;
              const y = 132 - barH;
              const showLabel = idx === 0 || idx === 13 || idx % 3 === 0;

              return (
                <g key={d.key}>
                  <title>{`${d.label}: ${d.count} order${d.count === 1 ? '' : 's'}`}</title>
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={barH}
                    rx="5"
                    fill={d.count > 0 ? 'url(#admin-bar-grad)' : 'rgba(148, 163, 184, 0.16)'}
                  />
                  {d.count > 0 && (
                    <text
                      x={x + barW / 2}
                      y={y - 6}
                      textAnchor="middle"
                      fill="#FDE68A"
                      fontSize="10"
                      fontWeight="700"
                    >
                      {d.count}
                    </text>
                  )}
                  {showLabel && (
                    <text
                      x={x + barW / 2}
                      y="156"
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="10"
                    >
                      {d.short}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </div>
  );
}

/* ---------------- 3-step centered product modal ---------------- */
const FORM_STEPS = [
  { id: 1, title: 'Product info', short: 'Info', hint: 'Enter the product name, short summary, full details, and pick or create a category.' },
  { id: 2, title: 'Price, stock & plans', short: 'Pricing', hint: 'Set the price, pick Monthly / Yearly / Lifetime, set stock, or add multiple plans.' },
  { id: 3, title: 'Photo & highlights', short: 'Photo', hint: 'Upload your product photo or logo, list bullet highlights, then save.' },
];

function ProductFormModal({ value, categories, existingIds, onAddCategory, onSave, onCancel }) {
  const [p, setP] = useState(() => ({
    ...value,
    plans: Array.isArray(value.plans)
      ? value.plans.map((pl, idx) => ({
          ...pl,
          id: pl.id || `plan-${idx + 1}`,
          featuresText: Array.isArray(pl.features) ? pl.features.join('\n') : (pl.featuresText || ''),
        }))
      : [],
  }));
  const [featuresText, setFeaturesText] = useState(() => (value.features || []).join('\n'));
  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);
  const [imgBusy, setImgBusy] = useState(false);
  const [error, setError] = useState('');
  const [newCatOpen, setNewCatOpen] = useState(false);
  const [newCatLabel, setNewCatLabel] = useState('');
  const [newCatBlurb, setNewCatBlurb] = useState('');
  const [catBusy, setCatBusy] = useState(false);
  useBodyLock(true);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && !busy && !imgBusy) onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [busy, imgBusy, onCancel]);

  const set = (k, v) => {
    setError('');
    setP((x) => ({ ...x, [k]: v }));
  };

  const validateStep = (targetStep) => {
    if (targetStep === 1) {
      if (!String(p.name || '').trim()) {
        return { step: 1, message: 'Product name is required.' };
      }
    }
    if (targetStep === 2) {
      const priceNum = Number(p.price);
      const compareNum = Number(p.compare_at);
      if (p.price === '' || Number.isNaN(priceNum) || priceNum < 0) {
        return { step: 2, message: 'Please enter a valid price (0 or higher).' };
      }
      if (p.compare_at !== '' && (Number.isNaN(compareNum) || compareNum < 0)) {
        return { step: 2, message: 'Compare-at price must be 0 or higher.' };
      }
      if (p.track_stock) {
        const qtyNum = Number(p.stock_quantity);
        if (p.stock_quantity === '' || Number.isNaN(qtyNum) || qtyNum < 0) {
          return { step: 2, message: 'Quantity in stock must be 0 or higher.' };
        }
      }
    }
    return null;
  };

  const handleNext = () => {
    const err = validateStep(step);
    if (err) {
      setError(err.message);
      return;
    }
    setError('');
    setStep((s) => Math.min(3, s + 1));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    if (busy || imgBusy) return;
    if (step < 3) {
      handleNext();
      return;
    }
    const step1Err = validateStep(1);
    if (step1Err) {
      setStep(1);
      setError(step1Err.message);
      return;
    }
    const step2Err = validateStep(2);
    if (step2Err) {
      setStep(2);
      setError(step2Err.message);
      return;
    }

    setError('');
    setBusy(true);
    try {
      const parsedFeatures = featuresText.split('\n').map((s) => s.trim()).filter(Boolean);
      const parsedPlans = (p.plans || [])
        .filter((pl) => String(pl.name || '').trim())
        .map((pl, idx) => ({
          id: pl.id || slug(pl.name) || `plan-${idx + 1}`,
          name: String(pl.name).trim(),
          badge: String(pl.badge || '').trim(),
          price: Number(pl.price) || 0,
          compare_at: Number(pl.compare_at) || 0,
          unit: String(pl.unit ?? p.unit ?? '').trim(),
          licence_term: String(pl.licence_term || '').trim(),
          delivery: String(pl.delivery || '').trim(),
          features: String(pl.featuresText || '').split('\n').map((s) => s.trim()).filter(Boolean),
        }));
      await onSave({
        ...p,
        _draftKey: undefined,
        name: p.name.trim(),
        id: p.id || uniqueSlug(p.name, existingIds),
        features: parsedFeatures,
        plans: parsedPlans,
        licence_term: String(p.licence_term || '').trim(),
        price: Number(p.price) || 0,
        compare_at: Number(p.compare_at) || 0,
        sort: Number(p.sort) || 99,
        stock: p.stock || 'In stock',
        track_stock: Boolean(p.track_stock),
        stock_quantity: Math.max(0, Math.floor(Number(p.stock_quantity) || 0)),
      });
    } catch (err) {
      setError(err.message || 'Could not save.');
      setBusy(false);
    }
  };

  const stockMode = p.track_stock ? 'limited' : (isOutOfStock(p) ? 'out' : 'in');
  const setPlan = (idx, patch) => set('plans', (p.plans || []).map((pl, j) => (j === idx ? { ...pl, ...patch } : pl)));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* Dimmed backdrop intentionally does not discard an open product draft */}
      <div className="fade-in absolute inset-0 bg-[#070B14]/82 backdrop-blur-sm" />

      <form
        noValidate
        onSubmit={(e) => e.preventDefault()}
        onClick={(e) => e.stopPropagation()}
        className="sheet-up glass relative flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden border border-white/15 bg-[#0B1220]/98 shadow-2xl"
      >
        {/* Modal Header + Step Indicator */}
        <div className="shrink-0 border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 id="product-modal-title" className="font-display text-base font-extrabold text-white sm:text-lg">
                {value.id ? 'Edit product' : 'New product'}
              </h3>
              <p className="mt-0.5 text-xs text-slate-400">
                Step {step} of 3 — {FORM_STEPS[step - 1].title}
              </p>
            </div>
            <button
              type="button"
              disabled={busy}
              onClick={onCancel}
              aria-label="Close modal"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/6 text-slate-300 ring-1 ring-white/10 transition hover:bg-white/14 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          {/* Step Indicator */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {FORM_STEPS.map((s) => {
              const active = step === s.id;
              const done = step > s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    if (s.id < step) {
                      setError('');
                      setStep(s.id);
                    } else if (s.id > step) {
                      const err = validateStep(step);
                      if (err) {
                        setError(err.message);
                        return;
                      }
                      if (s.id === 3 && step === 1) {
                        const err2 = validateStep(2);
                        if (err2) {
                          setStep(2);
                          setError(err2.message);
                          return;
                        }
                      }
                      setError('');
                      setStep(s.id);
                    }
                  }}
                  className={`flex min-h-[38px] items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-xs transition ${
                    active
                      ? 'border-accent-soft/50 bg-accent/15 text-violet-200'
                      : done
                        ? 'border-success/35 bg-success/10 text-emerald-200 hover:bg-success/15'
                        : 'border-white/10 bg-white/[.03] text-slate-400 hover:bg-white/[.06]'
                  }`}
                >
                  <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full font-mono text-[10px] font-bold ${
                    active
                      ? 'bg-accent text-white'
                      : done
                        ? 'bg-success text-[#052e22]'
                        : 'bg-white/10 text-slate-400'
                  }`}>
                    {s.id}
                  </span>
                  <span className="truncate font-semibold sm:hidden">{s.short}</span>
                  <span className="hidden truncate font-semibold sm:inline">{s.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Step Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <p className="mb-4 rounded-xl border border-white/10 bg-white/[.03] px-3.5 py-2.5 text-xs leading-relaxed text-slate-300">
            {FORM_STEPS[step - 1].hint}
          </p>
          {step === 1 && (
            <div className="grid gap-4">
              <label>
                <span className={LABEL}>Name *</span>
                <input
                  className={FIELD}
                  value={p.name}
                  onChange={(e) => set('name', e.target.value)}
                  placeholder="e.g. DesignSuite Pro"
                  autoFocus
                />
              </label>

              <label>
                <span className={LABEL}>Tagline (one line, shown on cards)</span>
                <input
                  className={FIELD}
                  value={p.tagline || ''}
                  onChange={(e) => set('tagline', e.target.value)}
                  placeholder="Short one-line summary"
                />
              </label>

              <label>
                <span className={LABEL}>Description (shown on the product page)</span>
                <textarea
                  className={`${FIELD} min-h-28 resize-y`}
                  value={p.description || ''}
                  onChange={(e) => set('description', e.target.value)}
                  placeholder="Detailed product overview..."
                />
              </label>

              <div>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Category</span>
                  <button
                    type="button"
                    onClick={() => { setNewCatOpen((v) => !v); setError(''); }}
                    className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-semibold text-accent-soft transition hover:bg-accent/15 hover:text-white"
                  >
                    <FolderPlus size={13} /> {newCatOpen ? 'Close' : '+ Add category'}
                  </button>
                </div>
                <select className={FIELD} value={p.category} onChange={(e) => set('category', e.target.value)}>
                  {categories.map((c) => <option key={c.id} value={c.id} className="bg-[#0B1220]">{c.label}</option>)}
                  {!categories.some((c) => c.id === p.category) && p.category && (
                    <option value={p.category} className="bg-[#0B1220]">{p.category}</option>
                  )}
                </select>

                {newCatOpen && (
                  <div className="mt-3 rounded-xl border border-accent-soft/30 bg-accent/10 p-3.5">
                    <p className="text-xs font-semibold text-white">New category</p>
                    <div className="mt-2.5 grid gap-2.5">
                      <input
                        className={FIELD}
                        value={newCatLabel}
                        onChange={(e) => setNewCatLabel(e.target.value)}
                        placeholder="Category name (e.g. Gaming Keys)"
                      />
                      <input
                        className={FIELD}
                        value={newCatBlurb}
                        onChange={(e) => setNewCatBlurb(e.target.value)}
                        placeholder="Short description (optional)"
                      />
                      <div className="flex justify-end">
                        <button
                          type="button"
                          disabled={catBusy || !newCatLabel.trim()}
                          onClick={async () => {
                            if (!newCatLabel.trim() || catBusy) return;
                            setCatBusy(true);
                            setError('');
                            try {
                              const created = await onAddCategory(newCatLabel.trim(), newCatBlurb.trim());
                              set('category', created.id);
                              setNewCatLabel('');
                              setNewCatBlurb('');
                              setNewCatOpen(false);
                            } catch (err) {
                              setError(err.message || 'Could not add category.');
                            } finally {
                              setCatBusy(false);
                            }
                          }}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-bold text-white transition hover:brightness-110 disabled:opacity-60"
                        >
                          {catBusy ? <Loader2 size={13} className="animate-spin" /> : <Plus size={13} />} Create & select
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                <span className={LABEL}>Price</span>
                <input className={FIELD} type="number" min="0" value={p.price} onChange={(e) => set('price', e.target.value)} />
              </label>

              <label>
                <span className={LABEL}>Old / Original price (crossed out)</span>
                <input className={FIELD} type="number" min="0" value={p.compare_at} onChange={(e) => set('compare_at', e.target.value)} />
                <span className={HELP}>Shown crossed out to display the discount. Leave as 0 to hide it.</span>
              </label>

              <label>
                <span className={LABEL}>Unit (e.g. /month, /year, lifetime)</span>
                <input className={FIELD} value={p.unit || ''} onChange={(e) => set('unit', e.target.value)} placeholder="/month, /year or lifetime" />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[
                    ['Monthly', '/month'],
                    ['3 Months', '/3 months'],
                    ['Yearly', '/year'],
                    ['Lifetime', 'lifetime'],
                  ].map(([lbl, val]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => set('unit', val)}
                      className={`rounded-md px-2 py-1 text-[11px] font-semibold ring-1 transition ${p.unit === val ? 'bg-accent/25 text-white ring-accent-soft/50' : 'bg-white/5 text-slate-400 ring-white/10 hover:text-white'}`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </label>

              <label>
                <span className={LABEL}>Licence term label (optional)</span>
                <input
                  className={FIELD}
                  value={p.licence_term || ''}
                  onChange={(e) => set('licence_term', e.target.value)}
                  placeholder={`Auto: ${formatLicenceTerm(p.unit)}`}
                />
                <span className={HELP}>Shows automatically from Unit (e.g. /month → Monthly), or type a custom label like &quot;3 Months&quot;.</span>
              </label>

              <label>
                <span className={LABEL}>How customer receives it</span>
                <select className={FIELD} value={p.delivery} onChange={(e) => set('delivery', e.target.value)}>
                  {['Licence key', 'Own Email activation', 'Ready account', 'Mixed delivery'].map((d) => <option key={d} value={d} className="bg-[#0B1220]">{d}</option>)}
                </select>
              </label>

              <label>
                <span className={LABEL}>Tag on card (optional)</span>
                <input className={FIELD} value={p.badge || ''} onChange={(e) => set('badge', e.target.value)} placeholder="Best seller" />
                <span className={HELP}>Small badge shown at top of card, e.g. Best seller. Leave blank for none.</span>
              </label>

              <label className="sm:col-span-2">
                <span className={LABEL}>Display position</span>
                <input className={FIELD} type="number" value={p.sort} onChange={(e) => set('sort', e.target.value)} />
                <span className={HELP}>Lower numbers show first (1 shows before 2).</span>
              </label>

              {/* Availability & Stock Control */}
              <div className="rounded-xl border border-white/10 bg-white/[.02] p-4 sm:col-span-2">
                <span className={LABEL}>Availability</span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {[
                    ['in', 'In stock'],
                    ['out', 'Out of stock'],
                    ['limited', 'Limited qty'],
                  ].map(([mode, lbl]) => {
                    const active = stockMode === mode;
                    const activeStyle = mode === 'out'
                      ? 'border-rose-500/60 bg-rose-500/15 text-rose-200'
                      : 'border-accent-soft/60 bg-accent/18 text-white';
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => {
                          if (mode === 'in') setP((x) => ({ ...x, stock: 'In stock', track_stock: false }));
                          else if (mode === 'out') setP((x) => ({ ...x, stock: 'Out of stock', track_stock: false }));
                          else setP((x) => ({ ...x, stock: 'In stock', track_stock: true }));
                        }}
                        className={`min-h-[40px] rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${active ? activeStyle : 'border-white/10 bg-white/[.03] text-slate-400 hover:text-white'}`}
                      >
                        {lbl}
                      </button>
                    );
                  })}
                </div>
                <span className={HELP}>
                  {stockMode === 'out'
                    ? 'Product appears greyed out with a red Out of stock badge and cannot be ordered.'
                    : stockMode === 'limited'
                      ? 'Quantity counts down automatically as orders are placed. Reaching 0 marks it Out of stock.'
                      : 'Unlimited digital stock — customers can always order.'}
                </span>

                {stockMode === 'limited' && (
                  <label className="mt-4 block border-t border-white/10 pt-4">
                    <span className={LABEL}>Quantity in stock</span>
                    <input
                      className={FIELD}
                      type="number"
                      min="0"
                      value={p.stock_quantity ?? 0}
                      onChange={(e) => set('stock_quantity', e.target.value)}
                    />
                    <span className={HELP}>When this reaches zero the product shows as out of stock and cannot be ordered.</span>
                  </label>
                )}
              </div>

              {/* Packages / Variants Builder */}
              <div className="rounded-xl border border-accent-soft/20 bg-accent/[.04] p-4 sm:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white">
                      <Layers size={14} className="text-accent-soft" /> Packages / Variants (optional)
                    </span>
                    <p className="mt-0.5 text-xs text-slate-400">Add multiple plans (e.g. Standard, Individual, Pro or 1 Month / 3 Months / Yearly) inside this single product.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => set('plans', [
                      ...(p.plans || []),
                      {
                        id: `plan-${Date.now().toString(36)}`,
                        name: '',
                        badge: '',
                        price: p.price || 1000,
                        compare_at: p.compare_at || 0,
                        unit: p.unit || '/month',
                        licence_term: '',
                        delivery: '',
                        featuresText: '',
                      },
                    ])}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/16"
                  >
                    <Plus size={14} /> Add plan
                  </button>
                </div>

                {!!(p.plans || []).length && (
                  <div className="mt-4 space-y-3">
                    {(p.plans || []).map((pl, idx) => (
                      <div key={pl.id || idx} className="rounded-xl border border-white/10 bg-[#070B14]/65 p-3.5 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-accent-soft">Plan #{idx + 1}</span>
                          <button
                            type="button"
                            onClick={() => set('plans', (p.plans || []).filter((_, j) => j !== idx))}
                            aria-label="Remove plan"
                            className="grid h-8 w-8 place-items-center rounded-lg bg-rose-500/12 text-rose-300 ring-1 ring-rose-400/25 transition hover:bg-rose-500/25"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          <label><span className={LABEL}>Plan name *</span><input className={FIELD} value={pl.name || ''} placeholder="e.g. Standard / 1 Month / Pro" onChange={(e) => setPlan(idx, { name: e.target.value })} /></label>
                          <label><span className={LABEL}>Badge (optional)</span><input className={FIELD} value={pl.badge || ''} placeholder="e.g. Popular" onChange={(e) => setPlan(idx, { badge: e.target.value })} /></label>
                          <label><span className={LABEL}>Price</span><input className={FIELD} type="number" min="0" value={pl.price} onChange={(e) => setPlan(idx, { price: e.target.value })} /></label>
                          <label><span className={LABEL}>Compare-at</span><input className={FIELD} type="number" min="0" value={pl.compare_at} onChange={(e) => setPlan(idx, { compare_at: e.target.value })} /></label>
                          <label><span className={LABEL}>Unit</span><input className={FIELD} value={pl.unit ?? ''} placeholder="/month or /year" onChange={(e) => setPlan(idx, { unit: e.target.value })} /></label>
                          <label>
                            <span className={LABEL}>Delivery override (optional)</span>
                            <select className={FIELD} value={pl.delivery || ''} onChange={(e) => setPlan(idx, { delivery: e.target.value })}>
                              <option value="" className="bg-[#0B1220]">Use main product delivery</option>
                              {['Licence key', 'Own Email activation', 'Ready account', 'Mixed delivery'].map((d) => <option key={d} value={d} className="bg-[#0B1220]">{d}</option>)}
                            </select>
                          </label>
                        </div>
                        <label className="block">
                          <span className={LABEL}>Plan-specific features (one per line, leave empty to use main product features)</span>
                          <textarea className={`${FIELD} min-h-16 resize-y`} value={pl.featuresText || ''} onChange={(e) => setPlan(idx, { featuresText: e.target.value })} placeholder={'All 20+ apps\nOwn email invite'} />
                        </label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-5">
              <ImageUpload value={p.image_url} onBusyChange={setImgBusy} onChange={(url) => set('image_url', url)} label="Product image" />

              <label>
                <span className={LABEL}>Features (one per line)</span>
                <textarea
                  className={`${FIELD} min-h-28 resize-y`}
                  value={featuresText}
                  onChange={(e) => setFeaturesText(e.target.value)}
                  placeholder={'Lifetime activation\nOfficial updates\nWhatsApp support'}
                />
                <span className={HELP}>Press Enter after each item to put it on its own line.</span>
              </label>

              <div className="flex flex-wrap gap-5 pt-1">
                <label className="flex min-h-[44px] items-center gap-2.5">
                  <input type="checkbox" checked={!!p.featured} onChange={(e) => set('featured', e.target.checked)} className="h-4 w-4 accent-accent" />
                  <span className="text-sm text-slate-300">Featured on the home page</span>
                </label>
                <label className="flex min-h-[44px] items-center gap-2.5">
                  <input type="checkbox" checked={!!p.best_seller} onChange={(e) => set('best_seller', e.target.checked)} className="h-4 w-4 accent-accent" />
                  <span className="text-sm text-slate-300">Show in best sellers</span>
                </label>
              </div>
            </div>
          )}

          {error && (
            <p className="mt-4 rounded-lg bg-rose-500/10 px-4 py-2.5 text-sm text-rose-300 ring-1 ring-rose-400/25">
              {error}
            </p>
          )}
        </div>

        {/* Sticky Modal Footer */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4 sm:px-6">
          <div className="flex gap-2">
            {step > 1 && (
              <button
                type="button"
                disabled={busy}
                onClick={() => { setError(''); setStep((s) => s - 1); }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-white/8 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/12 transition hover:bg-white/14"
              >
                <ArrowLeft size={15} /> Back
              </button>
            )}
            <button
              type="button"
              disabled={busy}
              onClick={onCancel}
              className="min-h-[44px] rounded-xl bg-white/6 px-4 py-2.5 text-sm font-semibold text-slate-300 ring-1 ring-white/10 transition hover:bg-white/12 hover:text-white"
            >
              Cancel
            </button>
          </div>

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="accent-glow inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-accent-soft to-accent-deep px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-110 active:scale-[.98]"
            >
              Next <ArrowRight size={15} />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={busy || imgBusy}
              className="accent-glow inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-accent-soft to-accent-deep px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-110 active:scale-[.98] disabled:opacity-70"
            >
              {busy || imgBusy ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} {imgBusy ? 'Uploading image…' : 'Save product'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

/* ---------------- stylish dark-glass confirmation modal ---------------- */
function ConfirmModal({ title, message, confirmLabel = 'Delete', tone = 'danger', busy = false, onCancel, onConfirm }) {
  useBodyLock(true);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && !busy) onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [busy, onCancel]);

  const isDanger = tone === 'danger';

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="confirm-modal-title" className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div onClick={() => { if (!busy) onCancel(); }} className="fade-in absolute inset-0 bg-[#070B14]/82 backdrop-blur-sm" />
      <div className="sheet-up glass relative w-full max-w-md border border-white/15 bg-[#0B1220]/98 p-6 shadow-2xl">
        <div className="flex items-start gap-4">
          <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ring-1 ${isDanger ? 'bg-rose-500/15 text-rose-300 ring-rose-500/35' : 'bg-accent/18 text-accent-soft ring-accent-soft/35'}`}>
            {isDanger ? <Trash2 size={18} /> : <AlertTriangle size={18} />}
          </span>
          <div className="min-w-0 flex-1">
            <h3 id="confirm-modal-title" className="font-display text-lg font-extrabold text-white">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{message}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-2.5">
          <button
            type="button"
            disabled={busy}
            onClick={onCancel}
            className="min-h-[44px] rounded-xl bg-white/8 px-4 py-2.5 text-sm font-semibold text-slate-200 ring-1 ring-white/12 transition hover:bg-white/14 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white transition active:scale-[.98] disabled:opacity-60 ${
              isDanger
                ? 'bg-gradient-to-r from-rose-500 to-rose-600 shadow-lg shadow-rose-500/25 hover:brightness-110'
                : 'accent-glow bg-gradient-to-r from-accent-soft to-accent-deep hover:brightness-110'
            }`}
          >
            {busy && <Loader2 size={15} className="animate-spin" />}
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- accordion ---------------- */
function Accordion({ title, subtitle, count, open, onToggle, children }) {
  return (
    <div className={`glass relative overflow-hidden transition ${open ? 'ring-1 ring-accent-soft/30' : ''}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex min-h-[56px] w-full items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-white/[.03]"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-base font-extrabold text-white">{title}</h2>
            {count !== undefined && (
              <span className="rounded-full bg-white/8 px-2 py-0.5 text-[11px] font-semibold text-slate-300 ring-1 ring-white/10">
                {count}
              </span>
            )}
          </div>
          {subtitle && <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>}
        </div>
        <ChevronDown
          size={18}
          className={`shrink-0 text-slate-400 transition-transform duration-300 ${open ? 'rotate-180 text-accent-soft' : ''}`}
        />
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <div className="border-t border-white/10 px-5 py-5 md:px-7 md:py-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- admin ---------------- */
export default function Admin({ products, settings, orders }) {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION) === 'ok');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');
  const [expiredNotice, setExpiredNotice] = useState('');
  const [tab, setTab] = useState('products');
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState(settings);
  const [flash, setFlash] = useState('');
  const [busy, setBusy] = useState(false);
  const [openAcc, setOpenAcc] = useState(null);
  const [testMailState, setTestMailState] = useState({ sending: false, ok: false, msg: '' });
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwState, setPwState] = useState({ saving: false, ok: false, msg: '' });
  const [prodQuery, setProdQuery] = useState('');
  const [orderFilter, setOrderFilter] = useState('All');
  const [guideOpen, setGuideOpen] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState(null);

  useEffect(() => {
    const token = restoreSession();
    if (MODE === 'supabase' && !token) {
      sessionStorage.removeItem(SESSION);
      setAuthed(false);
    }
    return onAuthExpired((msg) => {
      sessionStorage.removeItem(SESSION);
      setAuthed(false);
      setPw('');
      setError('');
      setExpiredNotice(msg || 'Your admin session expired. Please sign in again.');
    });
  }, []);

  useEffect(() => { setDraft(settings); }, [settings]);

  const note = (m) => { setFlash(m); setTimeout(() => setFlash(''), 2400); };

  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const awaiting = orders.filter((o) => o.status === 'Awaiting payment').length;
    const delivered = orders.filter((o) => o.status === 'Delivered').length;
    const revenue = orders
      .filter((o) => o.status === 'Delivered' && !o.is_quote)
      .reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const outOfStock = products.filter((p) => isOutOfStock(p)).length;
    return { totalOrders, awaiting, delivered, revenue, totalProducts: products.length, outOfStock };
  }, [orders, products]);

  if (!authed) {
    return (
      <section className="shell grid min-h-screen place-items-center py-16">
        <div className="w-full max-w-sm">
          {expiredNotice && (
            <p className="mb-4 rounded-xl bg-rose-500/10 px-4 py-2.5 text-sm text-rose-300 ring-1 ring-rose-400/25">
              {expiredNotice}
            </p>
          )}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (busy) return;
              setError('');
              setExpiredNotice('');
              setBusy(true);
              try {
                const res = await adminSignIn(email.trim(), pw);
                if (res.ok) {
                  sessionStorage.setItem(SESSION, 'ok');
                  setAuthed(true);
                } else setError(res.error || 'Incorrect password.');
              } catch (err) {
                setError(err.message || 'Could not sign in.');
              } finally {
                setBusy(false);
              }
            }}
            className="sheet-up glass relative w-full p-7"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent/15 text-accent-soft ring-1 ring-accent-soft/25"><Lock size={20} /></span>
            <h1 className="mt-4 font-display text-xl font-extrabold text-white">Admin dashboard</h1>
            <p className="mt-1 text-sm text-slate-400">
              {MODE === 'supabase' ? 'Sign in with your admin email and password.' : 'Enter your password to continue.'}
            </p>
            {MODE === 'supabase' && (
              <input className={`${FIELD} mt-5`} value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Admin email" autoFocus autoComplete="email" />
            )}
            <input className={`${FIELD} ${MODE === 'supabase' ? 'mt-3' : 'mt-5'}`} value={pw} onChange={(e) => setPw(e.target.value)} type="password" required placeholder="Password" autoFocus={MODE !== 'supabase'} autoComplete="current-password" />
            {error && <p className="mt-2 text-xs text-rose-400">{error}</p>}
            <button disabled={busy} className="accent-glow mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-soft to-accent-deep px-5 py-3 font-bold text-white transition hover:brightness-110 active:scale-[.98] disabled:opacity-70">
              {busy && <Loader2 size={15} className="animate-spin" />} Unlock
            </button>
            <button type="button" onClick={() => go('/')} className="mt-3 min-h-[44px] w-full text-center text-xs text-slate-500 transition hover:text-slate-300">Back to store</button>
          </form>
        </div>
      </section>
    );
  }

  const run = async (fn, msg) => {
    setBusy(true);
    try { await fn(); note(msg); }
    catch (e) { note(e.message || 'Something went wrong.'); }
    finally { setBusy(false); }
  };

  const TABS = [
    { id: 'products', label: `Products (${products.length})`, icon: Package },
    { id: 'orders', label: `Orders (${orders.length})`, icon: Receipt },
    { id: 'content', label: 'Site Content', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Cog },
  ];

  const categories = getCategories(settings);
  const draftCats = getCategories(draft);
  const draftContent = getContent(draft);
  const draftTeam = getTeam(draft);
  const setContent = (k, v) => setDraft((d) => ({ ...d, site_content: { ...getContent(d), [k]: v } }));
  const addCategory = async (label, blurb) => {
    const existing = getCategories(settings);
    const id = uniqueSlug(label, existing.map((c) => c.id));
    const nextCat = { id, label, blurb: blurb || `${label} software licences and plans.` };
    const nextCategories = [...existing, nextCat];
    await saveSettings({ ...settings, categories: nextCategories });
    note('Category added.');
    return nextCat;
  };

  const toggleAcc = (id) => setOpenAcc((cur) => (cur === id ? null : id));

  const sendTestAlert = async () => {
    setTestMailState({ sending: true, ok: false, msg: '' });
    try {
      const toAddr = (draftContent.alert_email || draft.email || '').trim();
      if (!toAddr) {
        setTestMailState({ sending: false, ok: false, msg: 'Please enter an Order Alert Email or Store Email first.' });
        return;
      }
      await sendOrderEmail({
        ref: 'NK-TEST01',
        created_at: new Date().toISOString(),
        is_quote: false,
        product_name: 'Test Notification Order',
        quantity: 1,
        total: 3000,
        method: 'Bank Transfer',
        customer_name: 'Test Customer',
        customer_whatsapp: draft.whatsapp_display || '+92 300 0000000',
        customer_email: toAddr,
        customer_city: 'Lahore',
        customer_organization: 'Test Studio',
        notes: 'This is a test order alert sent from your Admin Dashboard.',
      }, draft);
      setTestMailState({ sending: false, ok: true, msg: `Test email sent to ${toAddr}! Check your inbox (and spam folder).` });
    } catch (err) {
      setTestMailState({ sending: false, ok: false, msg: err.message || 'Could not send test email.' });
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Minimal Admin Header (replaces public navbar) */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070B14]/90 backdrop-blur-xl">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-3.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <button onClick={() => go('/')} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-1 text-xs font-medium text-slate-400 transition hover:text-white">
                <ArrowLeft size={14} /> Back to store
              </button>
              <span className="hidden text-slate-700 sm:inline">·</span>
              <h1 className="font-display text-base font-extrabold tracking-tight text-white sm:text-lg">
                {settings.store_name} <span className="text-accent-soft/85">Admin</span>
              </h1>
            </div>
            <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-slate-500">
              <Database size={12} /> {MODE === 'supabase' ? 'Live store — changes update your website automatically' : 'Local browser mode (demo)'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setGuideOpen((v) => !v)}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold ring-1 transition ${guideOpen ? 'bg-accent/20 text-white ring-accent-soft/45' : 'bg-white/6 text-slate-300 ring-white/12 hover:bg-white/12 hover:text-white'}`}
            >
              <HelpCircle size={15} /> How to use
            </button>
            <button
              onClick={() => { adminSignOut(); sessionStorage.removeItem(SESSION); setAuthed(false); setPw(''); setEmail(''); }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/8 px-4 py-2.5 text-sm font-semibold text-slate-300 ring-1 ring-white/12 transition hover:bg-white/14 hover:text-white"
            >
              <LogOut size={15} /> Sign out
            </button>
          </div>
        </div>
      </header>

      <section className="pt-6 sm:pt-8">
        <div className="shell">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {TABS.map((t) => (
              <button key={t.id} onClick={() => { setTab(t.id); setEditing(null); }} className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${tab === t.id ? 'bg-gradient-to-r from-accent-soft to-accent-deep text-white' : 'bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'}`}>
                <t.icon size={15} /> {t.label}
              </button>
            ))}
          </div>

          {guideOpen && (
            <div className="mt-4 grid gap-3 rounded-2xl border border-accent-soft/25 bg-accent/[.06] p-4 text-xs leading-relaxed text-slate-300 sm:grid-cols-2 lg:grid-cols-4">
              <div><p className="font-bold text-white">1. Products & Plans</p><p className="mt-1 text-slate-400">Click <strong>Add product</strong> for a 3-step form. Add multiple plans (like 1 Month / Pro) inside Step 2, or tap <strong>Mark Out of stock</strong> to pause sales.</p></div>
              <div><p className="font-bold text-white">2. Orders</p><p className="mt-1 text-slate-400">Filter pending orders, update status to <strong>Delivered</strong> after payment, and reply on WhatsApp in one tap.</p></div>
              <div><p className="font-bold text-white">3. Site Content</p><p className="mt-1 text-slate-400">Click any section tag to open it, edit text, FAQs, Reviews, or Meet the Team (Founder, CEO, Ops), then click <strong>Save site content</strong>.</p></div>
              <div><p className="font-bold text-white">4. Settings & Password</p><p className="mt-1 text-slate-400">Upload your store logo, change your Order Alert Email anytime, edit payment accounts, or update your admin password.</p></div>
            </div>
          )}

          {flash && <p className="mt-4 rounded-xl bg-success/10 px-4 py-2.5 text-sm text-success ring-1 ring-success/20">{flash}</p>}

          {tab === 'products' && (
            <div className="mt-6 space-y-6">
              {/* Dashboard Overview Stat Cards */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                <StatCard icon={ShoppingBag} label="Total orders" value={stats.totalOrders} tone="violet" />
                <StatCard icon={Clock} label="Awaiting payment" value={stats.awaiting} tone="warm" />
                <StatCard icon={CheckCircle2} label="Delivered" value={stats.delivered} tone="success" />
                <StatCard icon={Package} label="Total products" value={stats.totalProducts} tone="accent" />
                <StatCard icon={AlertTriangle} label="Out of stock" value={stats.outOfStock} tone="rose" />
                <StatCard icon={Wallet} label="Delivered revenue" value={stats.revenue} prefix={settings.currency} tone="success" />
              </div>

              {/* 14-day Orders Inline SVG Bar Chart */}
              <OrdersChart orders={orders} />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="font-display text-base font-extrabold text-white">Catalog ({products.length})</h2>
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <div className="relative">
                    <SearchIcon size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      value={prodQuery}
                      onChange={(e) => setProdQuery(e.target.value)}
                      placeholder="Search products…"
                      className="min-h-[44px] w-full rounded-xl border border-white/12 bg-white/[.04] pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-accent-soft/50 sm:w-56"
                    />
                  </div>
                  <button onClick={() => setEditing(blank())} className="accent-glow inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-soft to-accent-deep px-5 py-3 text-sm font-bold text-white transition hover:brightness-110 active:scale-[.98]">
                    <Plus size={16} /> Add product
                  </button>
                </div>
              </div>

              <div className="grid gap-3">
                {products
                  .filter((p) => !prodQuery.trim() || `${p.name} ${p.category} ${p.tagline}`.toLowerCase().includes(prodQuery.trim().toLowerCase()))
                  .map((p) => {
                  const tracked = Boolean(p.track_stock);
                  const stockQty = Math.max(0, Number(p.stock_quantity) || 0);
                  const oos = isOutOfStock(p);
                  const planCount = getProductPlans(p).length;
                  const stockTone = oos
                    ? 'bg-rose-500/20 text-rose-300 ring-rose-400/35'
                    : stockQty <= 5
                      ? 'bg-warm/15 text-warm-soft ring-warm/30'
                      : 'bg-white/8 text-slate-300 ring-white/12';

                  return (
                    <div key={p.id} className={`glass relative flex flex-wrap items-center gap-4 p-4 ${oos ? 'opacity-75' : ''}`}>
                      <ProductImage src={p.image_url} name={p.name} size={44} />
                      <div className="min-w-[180px] flex-1">
                        <p className="font-display text-sm font-bold text-white">
                          {p.name}
                          {p.featured && <span className="ml-2 rounded bg-accent/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-accent-soft">Featured</span>}
                          {p.best_seller && <span className="ml-1.5 rounded bg-violet-400/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-violet-300">Best seller</span>}
                          {planCount > 0 && <span className="ml-1.5 rounded bg-white/10 px-1.5 py-0.5 text-[9px] font-bold uppercase text-slate-300">{planCount} plans</span>}
                        </p>
                        <p className="text-xs text-slate-500">{categories.find((c) => c.id === p.category)?.label ?? p.category} · {p.delivery}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        {oos ? (
                          <span className="rounded-full bg-rose-500/20 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-rose-300 ring-1 ring-rose-500/40">
                            Out of stock
                          </span>
                        ) : tracked ? (
                          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${stockTone}`}>
                            {stockQty} left
                          </span>
                        ) : null}
                        <p className="font-display text-sm font-extrabold text-white">{settings.currency} {Number(p.price).toLocaleString('en-US')}<span className="ml-1 text-[11px] font-normal text-slate-500">{p.unit}</span></p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => run(
                            () => upsertProduct({ ...p, stock: oos ? 'In stock' : 'Out of stock', track_stock: false }),
                            oos ? `${p.name} marked In stock.` : `${p.name} marked Out of stock.`
                          )}
                          className={`min-h-[44px] rounded-lg px-3 py-2 text-xs font-semibold ring-1 transition ${
                            oos
                              ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/30 hover:bg-emerald-500/25'
                              : 'bg-rose-500/12 text-rose-300 ring-rose-400/25 hover:bg-rose-500/22'
                          }`}
                        >
                          {oos ? 'Mark In stock' : 'Mark Out of stock'}
                        </button>
                        <button onClick={() => setEditing(p)} aria-label={`Edit ${p.name}`} className="grid h-11 w-11 place-items-center rounded-lg bg-white/6 text-slate-300 ring-1 ring-white/12 transition hover:bg-white/14 hover:text-white"><Pencil size={15} /></button>
                        <button
                          disabled={busy}
                          onClick={() => setConfirmDialog({
                            title: 'Delete product?',
                            message: `This will permanently remove “${p.name}” from your catalog.`,
                            confirmLabel: 'Yes, delete',
                            tone: 'danger',
                            action: () => deleteProduct(p.id),
                            doneMsg: `“${p.name}” deleted.`,
                          })}
                          aria-label={`Delete ${p.name}`}
                          className="grid h-11 w-11 place-items-center rounded-lg bg-rose-500/12 text-rose-300 ring-1 ring-rose-400/25 transition hover:bg-rose-500/25"
                        ><Trash2 size={15} /></button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'orders' && (
            <div className="mt-6 space-y-4">
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                {['All', 'Awaiting payment', 'Payment received', 'Delivered', 'Cancelled'].map((status) => {
                  const count = status === 'All' ? orders.length : orders.filter((o) => o.status === status).length;
                  const active = orderFilter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setOrderFilter(status)}
                      className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${active ? 'bg-accent text-white' : 'bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'}`}
                    >
                      {status} <span className="opacity-70">({count})</span>
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-3">
                {!orders.filter((o) => orderFilter === 'All' || o.status === orderFilter).length && (
                  <p className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-slate-500">No orders in this filter.</p>
                )}
                {orders
                  .filter((o) => orderFilter === 'All' || o.status === orderFilter)
                  .map((o) => (
                <div key={o.ref} className="glass relative p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-sm font-bold text-accent-soft">{o.ref}</p>
                    <select
                      value={o.status}
                      disabled={busy}
                      onChange={(e) => run(() => updateOrderStatus(o.ref, e.target.value), 'Status updated.')}
                      className="min-h-[44px] rounded-full bg-white/8 px-3.5 py-2 text-[11px] font-semibold text-slate-200 ring-1 ring-white/12 transition hover:bg-white/14"
                    >
                      {['Awaiting payment', 'Payment received', 'Delivered', 'Cancelled'].map((s) => <option key={s} value={s} className="bg-[#0B1220]">{s}</option>)}
                    </select>
                  </div>
                  <p className="mt-2 font-display text-base font-bold text-white">{o.product_name} × {o.quantity}</p>
                  <p className="mt-1 text-sm text-slate-400">{o.is_quote ? 'Custom quote' : `${settings.currency} ${Number(o.total).toLocaleString('en-US')}`} · {o.method}</p>
                  <p className="mt-2 text-xs text-slate-500">
                    {o.customer_name} · {o.customer_whatsapp}{o.customer_city ? ` · ${o.customer_city}` : ''} · {new Date(o.created_at).toLocaleString()}
                  </p>
                  {o.notes && <p className="mt-2 rounded-lg bg-white/4 px-3 py-2 text-xs text-slate-400">{o.notes}</p>}
                  <a href={`https://wa.me/${String(o.customer_whatsapp).replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="mt-3 inline-block text-xs font-semibold text-emerald-400 hover:text-emerald-300">Message customer on WhatsApp →</a>
                </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'content' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const cleanList = (arr) => (arr || []).map((s) => String(s).trim()).filter(Boolean);
                const cleaned = {
                  ...draft,
                  site_content: {
                    ...draftContent,
                    hero_chips: cleanList(draftContent.hero_chips),
                    ticker: cleanList(draftContent.ticker),
                    cracked_points: cleanList(draftContent.cracked_points),
                    genuine_points: cleanList(draftContent.genuine_points),
                  },
                };
                run(() => saveSettings(cleaned), 'Site content saved.');
              }}
              className="mt-6 space-y-3"
            >
              <p className="text-xs text-slate-400">
                Tap any section below to expand and edit it, then click <span className="font-semibold text-white">Save site content</span> at the bottom to publish your changes.
              </p>

              {/* 1. Hero & Trust Stats */}
              <Accordion
                title="Hero & Trust Stats"
                subtitle="Main headline, badge, pills, CTA buttons, and top 3 stats"
                open={openAcc === 'hero'}
                onToggle={() => toggleAcc('hero')}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label><span className={LABEL}>Hero top badge</span><input className={FIELD} value={draftContent.hero_badge} onChange={(e) => setContent('hero_badge', e.target.value)} /></label>
                  <label><span className={LABEL}>Hero chips (comma-separated)</span><input className={FIELD} value={(draftContent.hero_chips || []).join(',')} onChange={(e) => setContent('hero_chips', e.target.value.split(','))} /></label>
                  <label><span className={LABEL}>Hero headline line 1</span><input className={FIELD} value={draftContent.hero_title_1} onChange={(e) => setContent('hero_title_1', e.target.value)} /></label>
                  <label><span className={LABEL}>Hero headline line 2 (gradient)</span><input className={FIELD} value={draftContent.hero_title_2} onChange={(e) => setContent('hero_title_2', e.target.value)} /></label>
                  <label className="sm:col-span-2"><span className={LABEL}>Hero subtitle (shown before tagline)</span><input className={FIELD} value={draftContent.hero_subtitle} onChange={(e) => setContent('hero_subtitle', e.target.value)} /></label>
                  <label><span className={LABEL}>Primary CTA button</span><input className={FIELD} value={draftContent.hero_primary_cta} onChange={(e) => setContent('hero_primary_cta', e.target.value)} /></label>
                  <label><span className={LABEL}>WhatsApp CTA button</span><input className={FIELD} value={draftContent.hero_whatsapp_cta} onChange={(e) => setContent('hero_whatsapp_cta', e.target.value)} /></label>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    ['stat_1', 'Stat 1'],
                    ['stat_2', 'Stat 2'],
                    ['stat_3', 'Stat 3'],
                  ].map(([prefix, title]) => (
                    <div key={prefix} className="rounded-xl border border-white/10 bg-white/[.03] p-3.5 space-y-2">
                      <p className="text-xs font-bold text-slate-300">{title}</p>
                      <div className="grid grid-cols-2 gap-2">
                        <input className={FIELD} type="number" value={draftContent[`${prefix}_value`]} onChange={(e) => setContent(`${prefix}_value`, Number(e.target.value) || 0)} placeholder="5000" />
                        <input className={FIELD} value={draftContent[`${prefix}_suffix`]} onChange={(e) => setContent(`${prefix}_suffix`, e.target.value)} placeholder="+" />
                      </div>
                      <input className={FIELD} value={draftContent[`${prefix}_label`]} onChange={(e) => setContent(`${prefix}_label`, e.target.value)} placeholder="Label" />
                    </div>
                  ))}
                </div>
              </Accordion>

              {/* 2. Product Categories */}
              <Accordion
                title="Product Categories"
                subtitle="Add, rename, or describe categories shown across the catalog"
                count={`${draftCats.length}`}
                open={openAcc === 'categories'}
                onToggle={() => toggleAcc('categories')}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-400">Categories that already contain products cannot be removed until moved.</p>
                  <button
                    type="button"
                    onClick={() => {
                      const nextId = uniqueSlug('category', draftCats.map((c) => c.id));
                      setDraft((d) => ({ ...d, categories: [...getCategories(d), { id: nextId, label: 'New Category', blurb: '' }] }));
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white/8 px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-white/12 transition hover:bg-white/14"
                  >
                    <Plus size={14} /> Add category
                  </button>
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {draftCats.map((cat, idx) => {
                    const usedCount = products.filter((p) => p.category === cat.id).length;
                    return (
                      <div key={cat.id} className="rounded-xl border border-white/10 bg-white/[.03] p-4 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-slate-500">{cat.id} · {usedCount} product{usedCount === 1 ? '' : 's'}</span>
                          <button
                            type="button"
                            disabled={usedCount > 0 || draftCats.length <= 1}
                            title={usedCount > 0 ? 'Move or delete products in this category first' : 'Delete category'}
                            onClick={() => setDraft((d) => ({ ...d, categories: getCategories(d).filter((_, j) => j !== idx) }))}
                            className="grid h-8 w-8 place-items-center rounded-lg bg-rose-500/12 text-rose-300 ring-1 ring-rose-400/25 transition hover:bg-rose-500/25 disabled:opacity-35"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                        <label className="block">
                          <span className={LABEL}>Label</span>
                          <input
                            className={FIELD}
                            value={cat.label}
                            onChange={(e) => setDraft((d) => ({
                              ...d,
                              categories: getCategories(d).map((x, j) => (j === idx ? { ...x, label: e.target.value } : x)),
                            }))}
                          />
                        </label>
                        <label className="block">
                          <span className={LABEL}>Short description</span>
                          <input
                            className={FIELD}
                            value={cat.blurb || ''}
                            onChange={(e) => setDraft((d) => ({
                              ...d,
                              categories: getCategories(d).map((x, j) => (j === idx ? { ...x, blurb: e.target.value } : x)),
                            }))}
                          />
                        </label>
                      </div>
                    );
                  })}
                </div>
              </Accordion>

              {/* 3. Section Headings */}
              <Accordion
                title="Section Headings & Copy"
                subtitle="Small labels, headings, highlighted words, and subtitles for Home sections"
                open={openAcc === 'headings'}
                onToggle={() => toggleAcc('headings')}
              >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <label><span className={LABEL}>Featured small label</span><input className={FIELD} value={draftContent.featured_eyebrow} onChange={(e) => setContent('featured_eyebrow', e.target.value)} /></label>
                  <label><span className={LABEL}>Featured title</span><input className={FIELD} value={draftContent.featured_title} onChange={(e) => setContent('featured_title', e.target.value)} /></label>
                  <label><span className={LABEL}>Featured highlighted word</span><input className={FIELD} value={draftContent.featured_accent} onChange={(e) => setContent('featured_accent', e.target.value)} /></label>
                  <label className="sm:col-span-2 lg:col-span-3"><span className={LABEL}>Featured subtitle</span><input className={FIELD} value={draftContent.featured_lead} onChange={(e) => setContent('featured_lead', e.target.value)} /></label>

                  <label><span className={LABEL}>Categories small label</span><input className={FIELD} value={draftContent.categories_eyebrow} onChange={(e) => setContent('categories_eyebrow', e.target.value)} /></label>
                  <label><span className={LABEL}>Categories title</span><input className={FIELD} value={draftContent.categories_title} onChange={(e) => setContent('categories_title', e.target.value)} /></label>
                  <label><span className={LABEL}>Categories highlighted word</span><input className={FIELD} value={draftContent.categories_accent} onChange={(e) => setContent('categories_accent', e.target.value)} /></label>
                  <label className="sm:col-span-2 lg:col-span-3"><span className={LABEL}>Categories subtitle</span><input className={FIELD} value={draftContent.categories_lead} onChange={(e) => setContent('categories_lead', e.target.value)} /></label>

                  <label><span className={LABEL}>Best sellers small label</span><input className={FIELD} value={draftContent.best_eyebrow} onChange={(e) => setContent('best_eyebrow', e.target.value)} /></label>
                  <label><span className={LABEL}>Best sellers title</span><input className={FIELD} value={draftContent.best_title} onChange={(e) => setContent('best_title', e.target.value)} /></label>
                  <label><span className={LABEL}>Best sellers highlighted word</span><input className={FIELD} value={draftContent.best_accent} onChange={(e) => setContent('best_accent', e.target.value)} /></label>

                  <label><span className={LABEL}>Comparison title</span><input className={FIELD} value={draftContent.comparison_title} onChange={(e) => setContent('comparison_title', e.target.value)} /></label>
                  <label><span className={LABEL}>Comparison highlighted word</span><input className={FIELD} value={draftContent.comparison_accent} onChange={(e) => setContent('comparison_accent', e.target.value)} /></label>
                  <label><span className={LABEL}>Comparison subtitle</span><input className={FIELD} value={draftContent.comparison_lead} onChange={(e) => setContent('comparison_lead', e.target.value)} /></label>

                  <label><span className={LABEL}>Payments title</span><input className={FIELD} value={draftContent.payments_title} onChange={(e) => setContent('payments_title', e.target.value)} /></label>
                  <label><span className={LABEL}>Payments highlighted word</span><input className={FIELD} value={draftContent.payments_accent} onChange={(e) => setContent('payments_accent', e.target.value)} /></label>
                  <label><span className={LABEL}>Payments subtitle</span><input className={FIELD} value={draftContent.payments_lead} onChange={(e) => setContent('payments_lead', e.target.value)} /></label>
                </div>
              </Accordion>

              {/* 4. Why Choose Us & Genuine vs Cracked */}
              <Accordion
                title="Why Choose Us & Genuine vs Cracked"
                subtitle="4 trust highlight cards and the Genuine vs Cracked comparison points"
                open={openAcc === 'why_comp'}
                onToggle={() => toggleAcc('why_comp')}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label><span className={LABEL}>Why section small label</span><input className={FIELD} value={draftContent.why_eyebrow} onChange={(e) => setContent('why_eyebrow', e.target.value)} /></label>
                  <label><span className={LABEL}>Why section title prefix</span><input className={FIELD} value={draftContent.why_title} onChange={(e) => setContent('why_title', e.target.value)} /></label>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {(draftContent.why_cards || []).map((card, idx) => (
                    <div key={idx} className="rounded-xl border border-white/10 bg-white/[.03] p-4 space-y-2.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Card #{idx + 1}</span>
                      <label className="block">
                        <span className={LABEL}>Title</span>
                        <input
                          className={FIELD}
                          value={card.title || ''}
                          onChange={(e) => setContent('why_cards', (draftContent.why_cards || []).map((x, j) => (j === idx ? { ...x, title: e.target.value } : x)))}
                        />
                      </label>
                      <label className="block">
                        <span className={LABEL}>Description</span>
                        <textarea
                          className={`${FIELD} min-h-16 resize-y`}
                          value={card.body || ''}
                          onChange={(e) => setContent('why_cards', (draftContent.why_cards || []).map((x, j) => (j === idx ? { ...x, body: e.target.value } : x)))}
                        />
                      </label>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
                  <div className="space-y-3">
                    <label className="block"><span className={LABEL}>Left card title (Cracked)</span><input className={FIELD} value={draftContent.cracked_title} onChange={(e) => setContent('cracked_title', e.target.value)} /></label>
                    <label className="block">
                      <span className={LABEL}>Cracked risk points (one per line)</span>
                      <textarea className={`${FIELD} min-h-32 resize-y`} value={(draftContent.cracked_points || []).join('\n')} onChange={(e) => setContent('cracked_points', e.target.value.split('\n'))} />
                    </label>
                  </div>
                  <label className="block">
                    <span className={LABEL}>Genuine guarantee points (one per line)</span>
                    <textarea className={`${FIELD} min-h-44 resize-y`} value={(draftContent.genuine_points || []).join('\n')} onChange={(e) => setContent('genuine_points', e.target.value.split('\n'))} />
                  </label>
                </div>
              </Accordion>

              {/* 5. Customer Reviews */}
              <Accordion
                title="Customer Reviews & Testimonials"
                subtitle="Customer quote cards shown on the home page"
                count={`${(draftContent.reviews || []).length}`}
                open={openAcc === 'reviews'}
                onToggle={() => toggleAcc('reviews')}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="grid flex-1 gap-3 sm:grid-cols-3">
                    <label><span className={LABEL}>Section title</span><input className={FIELD} value={draftContent.reviews_title} onChange={(e) => setContent('reviews_title', e.target.value)} /></label>
                    <label><span className={LABEL}>Highlighted word</span><input className={FIELD} value={draftContent.reviews_accent} onChange={(e) => setContent('reviews_accent', e.target.value)} /></label>
                    <label><span className={LABEL}>Subtitle</span><input className={FIELD} value={draftContent.reviews_lead} onChange={(e) => setContent('reviews_lead', e.target.value)} /></label>
                  </div>
                  <button
                    type="button"
                    onClick={() => setContent('reviews', [...(draftContent.reviews || []), { name: '', handle: '', product: '', stars: 5, text: '' }])}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white/8 px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-white/12 transition hover:bg-white/14"
                  >
                    <Plus size={14} /> Add review
                  </button>
                </div>

                <div className="mt-4 grid gap-3 lg:grid-cols-2">
                  {(draftContent.reviews || []).map((rev, idx) => (
                    <div key={idx} className="rounded-xl border border-white/10 bg-white/[.03] p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Review #{idx + 1}</span>
                        <button
                          type="button"
                          onClick={() => setContent('reviews', (draftContent.reviews || []).filter((_, j) => j !== idx))}
                          className="grid h-8 w-8 place-items-center rounded-lg bg-rose-500/12 text-rose-300 ring-1 ring-rose-400/25 transition hover:bg-rose-500/25"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        <label><span className={LABEL}>Customer name</span><input className={FIELD} value={rev.name || ''} onChange={(e) => setContent('reviews', (draftContent.reviews || []).map((x, j) => (j === idx ? { ...x, name: e.target.value } : x)))} /></label>
                        <label><span className={LABEL}>Handle (@username)</span><input className={FIELD} value={rev.handle || ''} onChange={(e) => setContent('reviews', (draftContent.reviews || []).map((x, j) => (j === idx ? { ...x, handle: e.target.value } : x)))} /></label>
                        <label><span className={LABEL}>Product bought</span><input className={FIELD} value={rev.product || ''} onChange={(e) => setContent('reviews', (draftContent.reviews || []).map((x, j) => (j === idx ? { ...x, product: e.target.value } : x)))} /></label>
                        <label><span className={LABEL}>Stars (1-5)</span><input type="number" min="1" max="5" className={FIELD} value={rev.stars ?? 5} onChange={(e) => setContent('reviews', (draftContent.reviews || []).map((x, j) => (j === idx ? { ...x, stars: Math.min(5, Math.max(1, Number(e.target.value) || 5)) } : x)))} /></label>
                      </div>
                      <label className="block">
                        <span className={LABEL}>Quote</span>
                        <textarea className={`${FIELD} min-h-16 resize-y`} value={rev.text || ''} onChange={(e) => setContent('reviews', (draftContent.reviews || []).map((x, j) => (j === idx ? { ...x, text: e.target.value } : x)))} />
                      </label>
                    </div>
                  ))}
                </div>
              </Accordion>

              {/* 6. How It Works & FAQs */}
              <Accordion
                title="How It Works & FAQs"
                subtitle="3 ordering steps on the home page plus all questions & answers on the FAQ page"
                count={`${(draftContent.faqs || []).length} FAQs`}
                open={openAcc === 'how_faq'}
                onToggle={() => toggleAcc('how_faq')}
              >
                <div className="grid gap-4 sm:grid-cols-3">
                  <label><span className={LABEL}>How section title</span><input className={FIELD} value={draftContent.how_title} onChange={(e) => setContent('how_title', e.target.value)} /></label>
                  <label><span className={LABEL}>Highlighted word</span><input className={FIELD} value={draftContent.how_accent} onChange={(e) => setContent('how_accent', e.target.value)} /></label>
                  <label><span className={LABEL}>Walkthrough link label</span><input className={FIELD} value={draftContent.steps_link} onChange={(e) => setContent('steps_link', e.target.value)} /></label>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {(draftContent.steps || []).map((st, idx) => (
                    <div key={idx} className="rounded-xl border border-white/10 bg-white/[.03] p-4 space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Step 0{idx + 1}</span>
                      <input className={FIELD} value={st.title || ''} placeholder="Step title" onChange={(e) => setContent('steps', (draftContent.steps || []).map((x, j) => (j === idx ? { ...x, title: e.target.value } : x)))} />
                      <textarea className={`${FIELD} min-h-20 resize-y`} value={st.body || ''} placeholder="Step description" onChange={(e) => setContent('steps', (draftContent.steps || []).map((x, j) => (j === idx ? { ...x, body: e.target.value } : x)))} />
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-sm font-extrabold text-white">Frequently Asked Questions</h3>
                    <button
                      type="button"
                      onClick={() => setContent('faqs', [...(draftContent.faqs || []), { q: '', a: '' }])}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white/8 px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-white/12 transition hover:bg-white/14"
                    >
                      <Plus size={14} /> Add FAQ
                    </button>
                  </div>
                  <div className="mt-4 grid gap-3">
                    {(draftContent.faqs || []).map((f, idx) => (
                      <div key={idx} className="rounded-xl border border-white/10 bg-white/[.03] p-4 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Question #{idx + 1}</span>
                          <button
                            type="button"
                            onClick={() => setContent('faqs', (draftContent.faqs || []).filter((_, j) => j !== idx))}
                            className="grid h-8 w-8 place-items-center rounded-lg bg-rose-500/12 text-rose-300 ring-1 ring-rose-400/25 transition hover:bg-rose-500/25"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                        <input className={FIELD} value={f.q || ''} placeholder="Question" onChange={(e) => setContent('faqs', (draftContent.faqs || []).map((x, j) => (j === idx ? { ...x, q: e.target.value } : x)))} />
                        <textarea className={`${FIELD} min-h-20 resize-y`} value={f.a || ''} placeholder="Answer" onChange={(e) => setContent('faqs', (draftContent.faqs || []).map((x, j) => (j === idx ? { ...x, a: e.target.value } : x)))} />
                      </div>
                    ))}
                  </div>
                </div>
              </Accordion>

              {/* 7. Banners & CTAs */}
              <Accordion
                title="Banners (Business, Missing Software & Bottom CTA)"
                subtitle="Promotional call-to-action banners on the home page"
                open={openAcc === 'banners'}
                onToggle={() => toggleAcc('banners')}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label><span className={LABEL}>Business banner small label</span><input className={FIELD} value={draftContent.business_eyebrow} onChange={(e) => setContent('business_eyebrow', e.target.value)} /></label>
                  <label><span className={LABEL}>Business banner heading</span><input className={FIELD} value={draftContent.business_title} onChange={(e) => setContent('business_title', e.target.value)} /></label>
                  <label><span className={LABEL}>Business button</span><input className={FIELD} value={draftContent.business_cta} onChange={(e) => setContent('business_cta', e.target.value)} /></label>
                  <label className="sm:col-span-2"><span className={LABEL}>Business banner text</span><textarea className={`${FIELD} min-h-20 resize-y`} value={draftContent.business_body} onChange={(e) => setContent('business_body', e.target.value)} /></label>
                  <label><span className={LABEL}>Missing software title</span><input className={FIELD} value={draftContent.missing_title} onChange={(e) => setContent('missing_title', e.target.value)} /></label>
                  <label><span className={LABEL}>Missing software button</span><input className={FIELD} value={draftContent.missing_cta} onChange={(e) => setContent('missing_cta', e.target.value)} /></label>
                  <label className="sm:col-span-2"><span className={LABEL}>Missing software body</span><textarea className={`${FIELD} min-h-16 resize-y`} value={draftContent.missing_body} onChange={(e) => setContent('missing_body', e.target.value)} /></label>
                  <label><span className={LABEL}>Bottom CTA title</span><input className={FIELD} value={draftContent.final_title} onChange={(e) => setContent('final_title', e.target.value)} /></label>
                  <label><span className={LABEL}>Bottom CTA highlighted word</span><input className={FIELD} value={draftContent.final_accent} onChange={(e) => setContent('final_accent', e.target.value)} /></label>
                  <label className="sm:col-span-2"><span className={LABEL}>Bottom CTA subtitle</span><input className={FIELD} value={draftContent.final_body} onChange={(e) => setContent('final_body', e.target.value)} /></label>
                </div>
              </Accordion>

              {/* 8. About Us, Stats, Values & Leadership Team */}
              <Accordion
                title="About Us, Stats, Values & Leadership Team"
                subtitle="Company story, 4 value cards, 3 stats, and Founder / CEO / Manager photos & bios"
                count={`${draftTeam.length} members`}
                open={openAcc === 'about_team'}
                onToggle={() => toggleAcc('about_team')}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label><span className={LABEL}>About page small label</span><input className={FIELD} value={draftContent.about_eyebrow} onChange={(e) => setContent('about_eyebrow', e.target.value)} /></label>
                  <label><span className={LABEL}>About intro (after tagline)</span><textarea className={`${FIELD} min-h-16 resize-y`} value={draftContent.about_lead_extra} onChange={(e) => setContent('about_lead_extra', e.target.value)} /></label>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {(draftContent.about_stats || []).map((st, idx) => (
                    <div key={idx} className="rounded-xl border border-white/10 bg-white/[.03] p-3.5 space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">About Stat #{idx + 1}</span>
                      <input className={FIELD} value={st.value || ''} placeholder="5,000+" onChange={(e) => setContent('about_stats', (draftContent.about_stats || []).map((x, j) => (j === idx ? { ...x, value: e.target.value } : x)))} />
                      <input className={FIELD} value={st.label || ''} placeholder="Orders delivered" onChange={(e) => setContent('about_stats', (draftContent.about_stats || []).map((x, j) => (j === idx ? { ...x, label: e.target.value } : x)))} />
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {(draftContent.about_values || []).map((val, idx) => (
                    <div key={idx} className="rounded-xl border border-white/10 bg-white/[.03] p-4 space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Value #{idx + 1}</span>
                      <input className={FIELD} value={val.title || ''} placeholder="Value title" onChange={(e) => setContent('about_values', (draftContent.about_values || []).map((x, j) => (j === idx ? { ...x, title: e.target.value } : x)))} />
                      <textarea className={`${FIELD} min-h-16 resize-y`} value={val.body || ''} placeholder="Value description" onChange={(e) => setContent('about_values', (draftContent.about_values || []).map((x, j) => (j === idx ? { ...x, body: e.target.value } : x)))} />
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/15 text-accent-soft ring-1 ring-accent-soft/25">
                        <Users size={16} />
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-extrabold text-white">Team & Leadership</h3>
                        <p className="text-xs text-slate-400">Founder, CEO, and Manager profiles on the About page.</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setDraft((d) => ({ ...d, about_team: DEFAULT_TEAM }))}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white/6 px-3.5 py-2 text-xs font-semibold text-slate-300 ring-1 ring-white/10 transition hover:bg-white/12 hover:text-white"
                      >
                        Load 3 roles (Founder, CEO, Ops)
                      </button>
                      <button
                        type="button"
                        onClick={() => setDraft((d) => ({
                          ...d,
                          about_team: [...getTeam(d), { id: `member-${Date.now()}`, name: '', role: '', bio: '', image_url: '' }],
                        }))}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white/8 px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-white/12 transition hover:bg-white/14"
                      >
                        <Plus size={14} /> Add member
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <label><span className={LABEL}>Section small label</span><input className={FIELD} value={draftContent.team_eyebrow} onChange={(e) => setContent('team_eyebrow', e.target.value)} /></label>
                    <label><span className={LABEL}>Section title</span><input className={FIELD} value={draftContent.team_title} onChange={(e) => setContent('team_title', e.target.value)} /></label>
                    <label><span className={LABEL}>Highlighted word</span><input className={FIELD} value={draftContent.team_accent} onChange={(e) => setContent('team_accent', e.target.value)} /></label>
                    <label><span className={LABEL}>Section subtitle</span><input className={FIELD} value={draftContent.team_lead} onChange={(e) => setContent('team_lead', e.target.value)} /></label>
                  </div>

                  <div className="mt-4 grid gap-4 lg:grid-cols-2">
                    {draftTeam.map((m, idx) => (
                      <div key={m.id || idx} className="rounded-xl border border-white/10 bg-white/[.03] p-4 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Member #{idx + 1}</span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={idx === 0}
                              aria-label="Move member earlier"
                              onClick={() => setDraft((d) => {
                                const list = [...getTeam(d)];
                                [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
                                return { ...d, about_team: list };
                              })}
                              className="grid h-9 w-9 place-items-center rounded-lg bg-white/6 text-slate-300 ring-1 ring-white/10 transition hover:bg-white/12 disabled:opacity-30"
                            >
                              <ArrowLeft size={13} />
                            </button>
                            <button
                              type="button"
                              disabled={idx === draftTeam.length - 1}
                              aria-label="Move member later"
                              onClick={() => setDraft((d) => {
                                const list = [...getTeam(d)];
                                [list[idx], list[idx + 1]] = [list[idx + 1], list[idx]];
                                return { ...d, about_team: list };
                              })}
                              className="grid h-9 w-9 place-items-center rounded-lg bg-white/6 text-slate-300 ring-1 ring-white/10 transition hover:bg-white/12 disabled:opacity-30"
                            >
                              <ArrowRight size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDraft((d) => ({ ...d, about_team: getTeam(d).filter((_, j) => j !== idx) }))}
                              aria-label="Remove team member"
                              className="grid h-9 w-9 place-items-center rounded-lg bg-rose-500/12 text-rose-300 ring-1 ring-rose-400/25 transition hover:bg-rose-500/25"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                        <ImageUpload
                          value={m.image_url}
                          folder="team"
                          label="Photo"
                          onChange={(url) => setDraft((d) => ({
                            ...d,
                            about_team: getTeam(d).map((x, j) => (j === idx ? { ...x, image_url: url } : x)),
                          }))}
                        />
                        <div className="grid gap-3 sm:grid-cols-2">
                          <label>
                            <span className={LABEL}>Name</span>
                            <input
                              className={FIELD}
                              value={m.name || ''}
                              placeholder="Full name"
                              onChange={(e) => setDraft((d) => ({
                                ...d,
                                about_team: getTeam(d).map((x, j) => (j === idx ? { ...x, name: e.target.value } : x)),
                              }))}
                            />
                          </label>
                          <label>
                            <span className={LABEL}>Role / Title</span>
                            <input
                              className={FIELD}
                              value={m.role || ''}
                              placeholder="Founder & CEO"
                              onChange={(e) => setDraft((d) => ({
                                ...d,
                                about_team: getTeam(d).map((x, j) => (j === idx ? { ...x, role: e.target.value } : x)),
                              }))}
                            />
                          </label>
                        </div>
                        <label className="block">
                          <span className={LABEL}>Bio / Info</span>
                          <textarea
                            className={`${FIELD} min-h-20 resize-y`}
                            value={m.bio || ''}
                            placeholder="About their role and work..."
                            onChange={(e) => setDraft((d) => ({
                              ...d,
                              about_team: getTeam(d).map((x, j) => (j === idx ? { ...x, bio: e.target.value } : x)),
                            }))}
                          />
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </Accordion>

              {/* 9. Top Ticker & Footer */}
              <Accordion
                title="Top Ticker & Footer"
                subtitle="Announcement bar items at the very top and footer description text"
                open={openAcc === 'ticker_footer'}
                onToggle={() => toggleAcc('ticker_footer')}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label><span className={LABEL}>Footer notice / badge</span><input className={FIELD} value={draftContent.footer_badge} onChange={(e) => setContent('footer_badge', e.target.value)} /></label>
                  <label><span className={LABEL}>Top ticker items (one per line)</span><textarea className={`${FIELD} min-h-24 resize-y`} value={(draftContent.ticker || []).join('\n')} onChange={(e) => setContent('ticker', e.target.value.split('\n'))} /></label>
                  <label className="sm:col-span-2"><span className={LABEL}>Footer description</span><textarea className={`${FIELD} min-h-20 resize-y`} value={draftContent.footer_blurb} onChange={(e) => setContent('footer_blurb', e.target.value)} /></label>
                </div>
              </Accordion>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button disabled={busy} className="accent-glow inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-accent-soft to-accent-deep px-6 py-3 text-sm font-bold text-white transition hover:brightness-110 active:scale-[.98] disabled:opacity-70">
                  {busy ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} Save site content
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setConfirmDialog({
                    title: 'Reset text to defaults?',
                    message: 'This restores all headings, reviews, and FAQs back to the default store text. Click Save site content afterward to publish.',
                    confirmLabel: 'Reset text',
                    tone: 'accent',
                    action: async () => { setDraft((d) => ({ ...d, site_content: DEFAULT_CONTENT })); },
                    doneMsg: 'Default text restored in draft — click Save site content to publish.',
                  })}
                  className="min-h-[44px] rounded-xl bg-white/8 px-4 py-3 text-xs font-semibold text-slate-300 ring-1 ring-white/12 transition hover:bg-white/14 hover:text-white"
                >
                  Reset text to defaults
                </button>
              </div>
            </form>
          )}

          {tab === 'settings' && (
            <form onSubmit={(e) => { e.preventDefault(); run(() => saveSettings(draft), 'Settings saved.'); }} className="glass relative mt-6 p-5 md:p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <label><span className={LABEL}>Store name</span><input className={FIELD} value={draft.store_name} onChange={(e) => setDraft({ ...draft, store_name: e.target.value })} /></label>
                <label><span className={LABEL}>Suffix</span><input className={FIELD} value={draft.store_suffix} onChange={(e) => setDraft({ ...draft, store_suffix: e.target.value })} /></label>
                <label className="sm:col-span-2"><span className={LABEL}>Tagline</span><input className={FIELD} value={draft.tagline} onChange={(e) => setDraft({ ...draft, tagline: e.target.value })} /></label>
                <div className="sm:col-span-2"><ImageUpload value={draft.logo_url} onChange={(url) => setDraft({ ...draft, logo_url: url })} label="Store logo" /></div>
                <label><span className={LABEL}>WhatsApp (digits with country code)</span><input className={FIELD} value={draft.whatsapp} onChange={(e) => setDraft({ ...draft, whatsapp: e.target.value.replace(/\D/g, '') })} /></label>
                <label><span className={LABEL}>WhatsApp (display)</span><input className={FIELD} value={draft.whatsapp_display} onChange={(e) => setDraft({ ...draft, whatsapp_display: e.target.value })} /></label>
                <label><span className={LABEL}>Store Email</span><input className={FIELD} value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} /></label>
                <label><span className={LABEL}>Instagram</span><input className={FIELD} value={draft.instagram} onChange={(e) => setDraft({ ...draft, instagram: e.target.value })} /></label>
                <label><span className={LABEL}>Facebook</span><input className={FIELD} value={draft.facebook || ''} onChange={(e) => setDraft({ ...draft, facebook: e.target.value })} /></label>
                <label><span className={LABEL}>Currency prefix</span><input className={FIELD} value={draft.currency} onChange={(e) => setDraft({ ...draft, currency: e.target.value })} /></label>
              </div>

              {/* Order Email Alerts via Resend (Hostinger PHP) */}
              <div className="mt-8 rounded-2xl border border-accent-soft/25 bg-accent/5 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/20 text-accent-soft ring-1 ring-accent-soft/30">
                      <Mail size={16} />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-white">Order Email Alerts (Resend)</h3>
                      <p className="text-xs text-slate-400">New order notifications are sent automatically to the email below from <code className="text-slate-300">orders@octalsolution.com</code>.</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={testMailState.sending}
                    onClick={sendTestAlert}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/16 disabled:opacity-60"
                  >
                    {testMailState.sending ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                    Send test alert
                  </button>
                </div>

                <div className="mt-4">
                  <label className="block">
                    <span className={LABEL}>Order Alert Email (defaults to Store Email above if left blank)</span>
                    <input
                      type="email"
                      className={FIELD}
                      value={draftContent.alert_email || ''}
                      placeholder={draft.email || 'alerts@yourdomain.com'}
                      onChange={(e) => setContent('alert_email', e.target.value)}
                    />
                  </label>
                </div>

                {testMailState.msg && (
                  <p className={`mt-3 rounded-xl px-3.5 py-2 text-xs ring-1 ${testMailState.ok ? 'bg-success/10 text-success ring-success/25' : 'bg-rose-500/10 text-rose-300 ring-rose-400/25'}`}>
                    {testMailState.msg}
                  </p>
                )}
              </div>

              {/* Change Admin Password */}
              <div className="mt-6 rounded-2xl border border-white/12 bg-white/[.03] p-5">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-slate-200 ring-1 ring-white/15">
                    <KeyRound size={16} />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-white">Change Admin Password</h3>
                    <p className="text-xs text-slate-400">Update your admin login password directly (stored in Supabase Authentication).</p>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                  <label>
                    <span className={LABEL}>New password (min 6 chars)</span>
                    <input type="password" className={FIELD} value={newPw} onChange={(e) => setNewPw(e.target.value)} placeholder="New password" autoComplete="new-password" />
                  </label>
                  <label>
                    <span className={LABEL}>Confirm new password</span>
                    <input type="password" className={FIELD} value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} placeholder="Confirm password" autoComplete="new-password" />
                  </label>
                  <button
                    type="button"
                    disabled={pwState.saving}
                    onClick={async () => {
                      if (newPw.length < 6) {
                        setPwState({ saving: false, ok: false, msg: 'Password must be at least 6 characters.' });
                        return;
                      }
                      if (newPw !== confirmPw) {
                        setPwState({ saving: false, ok: false, msg: 'Passwords do not match.' });
                        return;
                      }
                      setPwState({ saving: true, ok: false, msg: '' });
                      try {
                        const res = await adminChangePassword(newPw);
                        if (res.ok) {
                          setNewPw('');
                          setConfirmPw('');
                          setPwState({ saving: false, ok: true, msg: 'Admin password updated! Use your new password next time you sign in.' });
                        } else {
                          setPwState({ saving: false, ok: false, msg: res.error || 'Could not update password.' });
                        }
                      } catch (err) {
                        setPwState({ saving: false, ok: false, msg: err?.message || 'Could not update password.' });
                      }
                    }}
                    className="min-h-[42px] rounded-xl bg-white/10 px-4 py-2.5 text-xs font-bold text-white ring-1 ring-white/15 transition hover:bg-white/16 disabled:opacity-60"
                  >
                    {pwState.saving ? 'Updating…' : 'Update password'}
                  </button>
                </div>
                {pwState.msg && (
                  <p className={`mt-3 rounded-xl px-3.5 py-2 text-xs ring-1 ${pwState.ok ? 'bg-success/10 text-success ring-success/25' : 'bg-rose-500/10 text-rose-300 ring-rose-400/25'}`}>
                    {pwState.msg}
                  </p>
                )}
              </div>

              <h3 className="mt-7 font-display text-sm font-extrabold uppercase tracking-wider text-white">Payment accounts</h3>
              <p className="mt-1 text-xs text-slate-500">Shown to the customer after checkout.</p>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                {(draft.payments || []).map((m, i) => (
                  <div key={m.id} className="rounded-xl border border-white/10 bg-white/[.03] p-4">
                    <div className="grid gap-3">
                      {[['label', 'Method name'], ['note', 'Short note'], ['bank', 'Bank / wallet name'], ['title', 'Account title'], ['number', 'Account number / IBAN'], ['extra', 'Extra line']].map(([k, lbl]) => (
                        <label key={k}><span className={LABEL}>{lbl}</span>
                          <input className={FIELD} value={m[k] || ''} onChange={(e) => setDraft({ ...draft, payments: draft.payments.map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x)) })} />
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button disabled={busy} className="accent-glow mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-accent-soft to-accent-deep px-5 py-3 text-sm font-bold text-white transition hover:brightness-110 active:scale-[.98] disabled:opacity-70">
                {busy ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} Save settings
              </button>
            </form>
          )}
        </div>
      </section>

      {editing && (
        <ProductFormModal
          key={editing.id || editing._draftKey || 'new'}
          value={editing}
          categories={categories}
          existingIds={products.map((x) => x.id)}
          onAddCategory={addCategory}
          onCancel={() => setEditing(null)}
          onSave={async (p) => {
            const clean = { ...p };
            delete clean._draftKey;
            await upsertProduct(clean);
            setEditing(null);
            note('Product saved.');
          }}
        />
      )}

      {confirmDialog && (
        <ConfirmModal
          title={confirmDialog.title}
          message={confirmDialog.message}
          confirmLabel={confirmDialog.confirmLabel}
          tone={confirmDialog.tone}
          busy={busy}
          onCancel={() => setConfirmDialog(null)}
          onConfirm={async () => {
            const { action, doneMsg } = confirmDialog;
            await run(action, doneMsg);
            setConfirmDialog(null);
          }}
        />
      )}
    </div>
  );
}
