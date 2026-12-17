import { useEffect, useState } from 'react';
import { Lock, Plus, Trash2, Save, ArrowLeft, Package, Settings as Cog, Receipt, Pencil, X, Loader2, Database, LogOut } from 'lucide-react';
import ProductImage from '../components/ProductImage';
import ImageUpload from '../components/ImageUpload';
import { go } from '../lib/hooks';
import { upsertProduct, deleteProduct, saveSettings, updateOrderStatus, adminSignIn, adminSignOut, restoreSession, onAuthExpired, MODE } from '../lib/db';
import { CATEGORIES } from '../lib/seed';

const FIELD = 'w-full rounded-lg border border-white/12 bg-white/[.04] px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-amber-400/50';
const LABEL = 'mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400';
const SESSION = 'novakey.admin.session';

const slug = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `product-${Date.now()}`;

const blank = () => ({
  id: '', name: '', category: 'creative', tagline: '', description: '',
  price: 1000, compare_at: 2000, unit: '/year', delivery: 'Licence key',
  badge: '', featured: false, best_seller: false, image_url: '',
  features: [], stock: 'In stock', sort: 99,
});

/* ---------------- product form ---------------- */
function ProductForm({ value, onSave, onCancel }) {
  const [p, setP] = useState(value);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (k, v) => setP((x) => ({ ...x, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await onSave({
        ...p,
        id: p.id || slug(p.name),
        price: Number(p.price) || 0,
        compare_at: Number(p.compare_at) || 0,
        sort: Number(p.sort) || 99,
      });
    } catch (err) {
      setError(err.message || 'Could not save.');
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="glass relative p-5 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-base font-extrabold text-white">{value.id ? 'Edit product' : 'New product'}</h3>
        <button type="button" onClick={onCancel} aria-label="Cancel" className="grid h-8 w-8 place-items-center rounded-lg bg-white/6 text-slate-300"><X size={15} /></button>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2"><span className={LABEL}>Name</span><input className={FIELD} required value={p.name} onChange={(e) => set('name', e.target.value)} /></label>
        <label className="sm:col-span-2"><span className={LABEL}>Tagline (one line, shown on cards)</span><input className={FIELD} value={p.tagline} onChange={(e) => set('tagline', e.target.value)} /></label>
        <label className="sm:col-span-2"><span className={LABEL}>Description (shown on the product page)</span><textarea className={`${FIELD} min-h-24 resize-y`} value={p.description || ''} onChange={(e) => set('description', e.target.value)} /></label>

        <div className="sm:col-span-2"><ImageUpload value={p.image_url} onChange={(url) => set('image_url', url)} label="Product image" /></div>

        <label><span className={LABEL}>Category</span>
          <select className={FIELD} value={p.category} onChange={(e) => set('category', e.target.value)}>
            {CATEGORIES.map((c) => <option key={c.id} value={c.id} className="bg-[#0B1220]">{c.label}</option>)}
          </select>
        </label>
        <label><span className={LABEL}>Delivery</span>
          <select className={FIELD} value={p.delivery} onChange={(e) => set('delivery', e.target.value)}>
            {['Licence key', 'Own Email activation', 'Ready account', 'Mixed delivery'].map((d) => <option key={d} value={d} className="bg-[#0B1220]">{d}</option>)}
          </select>
        </label>
        <label><span className={LABEL}>Price</span><input className={FIELD} type="number" min="0" value={p.price} onChange={(e) => set('price', e.target.value)} /></label>
        <label><span className={LABEL}>Compare-at price</span><input className={FIELD} type="number" min="0" value={p.compare_at} onChange={(e) => set('compare_at', e.target.value)} /></label>
        <label><span className={LABEL}>Unit</span><input className={FIELD} value={p.unit} onChange={(e) => set('unit', e.target.value)} placeholder="/year or lifetime" /></label>
        <label><span className={LABEL}>Badge (optional)</span><input className={FIELD} value={p.badge || ''} onChange={(e) => set('badge', e.target.value)} placeholder="Best seller" /></label>
        <label><span className={LABEL}>Availability</span><input className={FIELD} value={p.stock || ''} onChange={(e) => set('stock', e.target.value)} /></label>
        <label><span className={LABEL}>Sort order</span><input className={FIELD} type="number" value={p.sort} onChange={(e) => set('sort', e.target.value)} /></label>

        <label className="sm:col-span-2"><span className={LABEL}>Features (one per line)</span>
          <textarea className={`${FIELD} min-h-24 resize-y`} value={(p.features || []).join('\n')} onChange={(e) => set('features', e.target.value.split('\n').map((s) => s.trim()).filter(Boolean))} />
        </label>

        <div className="flex flex-wrap gap-5 sm:col-span-2">
          <label className="flex items-center gap-2.5">
            <input type="checkbox" checked={!!p.featured} onChange={(e) => set('featured', e.target.checked)} className="h-4 w-4 accent-amber-500" />
            <span className="text-sm text-slate-300">Featured on the home page</span>
          </label>
          <label className="flex items-center gap-2.5">
            <input type="checkbox" checked={!!p.best_seller} onChange={(e) => set('best_seller', e.target.checked)} className="h-4 w-4 accent-amber-500" />
            <span className="text-sm text-slate-300">Show in best sellers</span>
          </label>
        </div>
      </div>

      {error && <p className="mt-5 rounded-lg bg-rose-500/10 px-4 py-2.5 text-sm text-rose-300 ring-1 ring-rose-400/25">{error}</p>}

      <div className="mt-6 flex gap-3">
        <button type="submit" disabled={busy} className="gold-glow inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 px-5 py-3 text-sm font-bold text-[#070B14] transition hover:brightness-110 active:scale-[.98] disabled:opacity-70">
          {busy ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} Save product
        </button>
        <button type="button" onClick={onCancel} className="min-h-[44px] rounded-xl bg-white/8 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/12 transition hover:bg-white/14">Cancel</button>
      </div>
    </form>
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

  if (!authed) {
    return (
      <section className="shell grid min-h-screen place-items-center py-24">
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
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Lock size={20} /></span>
            <h1 className="mt-4 font-display text-xl font-extrabold text-white">Admin dashboard</h1>
            <p className="mt-1 text-sm text-slate-400">
              {MODE === 'supabase' ? 'Sign in with your admin email and password.' : 'Enter your password to continue.'}
            </p>
            {MODE === 'supabase' && (
              <input className={`${FIELD} mt-5`} value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Admin email" autoFocus autoComplete="email" />
            )}
            <input className={`${FIELD} ${MODE === 'supabase' ? 'mt-3' : 'mt-5'}`} value={pw} onChange={(e) => setPw(e.target.value)} type="password" required placeholder="Password" autoFocus={MODE !== 'supabase'} autoComplete="current-password" />
            {error && <p className="mt-2 text-xs text-rose-400">{error}</p>}
            <button disabled={busy} className="gold-glow mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 px-5 py-3 font-bold text-[#070B14] transition hover:brightness-110 active:scale-[.98] disabled:opacity-70">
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
    { id: 'settings', label: 'Settings', icon: Cog },
  ];

  return (
    <section className="pt-[112px] pb-20">
      <div className="shell">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <button onClick={() => go('/')} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-1 text-sm text-slate-400 transition hover:text-white"><ArrowLeft size={15} /> Back to store</button>
            <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">Admin dashboard</h1>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
              <Database size={12} /> {MODE === 'supabase' ? 'Connected to Supabase' : 'Local storage — add Supabase keys to go live'}
            </p>
          </div>
          <button onClick={() => { adminSignOut(); sessionStorage.removeItem(SESSION); setAuthed(false); setPw(''); setEmail(''); }} className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/8 px-4 py-2.5 text-sm font-semibold text-slate-300 ring-1 ring-white/12 transition hover:bg-white/14 hover:text-white">
            <LogOut size={15} /> Sign out
          </button>
        </div>

        <div className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-1">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => { setTab(t.id); setEditing(null); }} className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${tab === t.id ? 'bg-gradient-to-r from-amber-400 to-amber-600 text-[#070B14]' : 'bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'}`}>
              <t.icon size={15} /> {t.label}
            </button>
          ))}
        </div>

        {flash && <p className="mt-4 rounded-xl bg-teal-400/10 px-4 py-2.5 text-sm text-teal-300 ring-1 ring-teal-400/20">{flash}</p>}

        {tab === 'products' && (
          <div className="mt-6 space-y-5">
            {editing ? (
              <ProductForm
                value={editing}
                onCancel={() => setEditing(null)}
                onSave={async (p) => { await upsertProduct(p); setEditing(null); note('Product saved.'); }}
              />
            ) : (
              <button onClick={() => setEditing(blank())} className="gold-glow inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 px-5 py-3 text-sm font-bold text-[#070B14] transition hover:brightness-110 active:scale-[.98]"><Plus size={16} /> Add product</button>
            )}

            <div className="grid gap-3">
              {products.map((p) => (
                <div key={p.id} className="glass relative flex flex-wrap items-center gap-4 p-4">
                  <ProductImage src={p.image_url} name={p.name} size={44} />
                  <div className="min-w-[180px] flex-1">
                    <p className="font-display text-sm font-bold text-white">
                      {p.name}
                      {p.featured && <span className="ml-2 rounded bg-amber-400/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-amber-300">Featured</span>}
                      {p.best_seller && <span className="ml-1.5 rounded bg-teal-400/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-teal-300">Best seller</span>}
                    </p>
                    <p className="text-xs text-slate-500">{CATEGORIES.find((c) => c.id === p.category)?.label} · {p.delivery}</p>
                  </div>
                  <p className="font-display text-sm font-extrabold text-white">{settings.currency} {Number(p.price).toLocaleString('en-US')}<span className="ml-1 text-[11px] font-normal text-slate-500">{p.unit}</span></p>
                  <div className="flex gap-2">
                    <button onClick={() => setEditing(p)} aria-label={`Edit ${p.name}`} className="grid h-11 w-11 place-items-center rounded-lg bg-white/6 text-slate-300 ring-1 ring-white/12 transition hover:bg-white/14 hover:text-white"><Pencil size={15} /></button>
                    <button
                      disabled={busy}
                      onClick={() => { if (window.confirm(`Delete “${p.name}”?`)) run(() => deleteProduct(p.id), 'Product deleted.'); }}
                      aria-label={`Delete ${p.name}`}
                      className="grid h-11 w-11 place-items-center rounded-lg bg-rose-500/12 text-rose-300 ring-1 ring-rose-400/25 transition hover:bg-rose-500/25"
                    ><Trash2 size={15} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'orders' && (
          <div className="mt-6 grid gap-3">
            {!orders.length && <p className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-slate-500">No orders yet.</p>}
            {orders.map((o) => (
              <div key={o.ref} className="glass relative p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-sm font-bold text-amber-400">{o.ref}</p>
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
              <label><span className={LABEL}>Email</span><input className={FIELD} value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} /></label>
              <label><span className={LABEL}>Instagram</span><input className={FIELD} value={draft.instagram} onChange={(e) => setDraft({ ...draft, instagram: e.target.value })} /></label>
              <label><span className={LABEL}>Facebook</span><input className={FIELD} value={draft.facebook || ''} onChange={(e) => setDraft({ ...draft, facebook: e.target.value })} /></label>
              <label><span className={LABEL}>Currency prefix</span><input className={FIELD} value={draft.currency} onChange={(e) => setDraft({ ...draft, currency: e.target.value })} /></label>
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

            <button disabled={busy} className="gold-glow mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 px-5 py-3 text-sm font-bold text-[#070B14] transition hover:brightness-110 active:scale-[.98] disabled:opacity-70">
              {busy ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} Save settings
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
