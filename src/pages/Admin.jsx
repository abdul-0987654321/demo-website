import { useState } from 'react';
import { Lock, Plus, Trash2, Save, RotateCcw, ArrowLeft, Package, Settings as Cog, Receipt, Pencil, X } from 'lucide-react';
import AppTile from '../components/AppTile';
import { go } from '../lib/hooks';
import { CATEGORIES, saveProducts, saveSettings, resetDemo, categoryLabel } from '../lib/store';

const FIELD = 'w-full rounded-lg border border-white/12 bg-white/[.04] px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-amber-400/50';
const LABEL = 'mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400';

const blank = () => ({
  id: `product-${Date.now()}`,
  name: '', category: 'creative', tagline: '',
  price: 1000, compareAt: 2000, unit: '/year',
  delivery: 'Licence key', badge: '', featured: false,
  mark: 'Nk', from: '#38BDF8', to: '#6366F1',
  features: [], stock: 'In stock',
});

/* ---------------- product editor ---------------- */
function ProductForm({ value, onSave, onCancel }) {
  const [p, setP] = useState(value);
  const set = (k, v) => setP((x) => ({ ...x, [k]: v }));

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSave({ ...p, price: Number(p.price) || 0, compareAt: Number(p.compareAt) || 0 }); }}
      className="glass relative p-5 md:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-base font-extrabold text-white">{value.name ? 'Edit product' : 'New product'}</h3>
        <button type="button" onClick={onCancel} aria-label="Cancel" className="grid h-8 w-8 place-items-center rounded-lg bg-white/6 text-slate-300"><X size={15} /></button>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2"><span className={LABEL}>Name</span><input className={FIELD} required value={p.name} onChange={(e) => set('name', e.target.value)} /></label>
        <label className="sm:col-span-2"><span className={LABEL}>Tagline</span><input className={FIELD} value={p.tagline} onChange={(e) => set('tagline', e.target.value)} /></label>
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
        <label><span className={LABEL}>Compare-at price</span><input className={FIELD} type="number" min="0" value={p.compareAt} onChange={(e) => set('compareAt', e.target.value)} /></label>
        <label><span className={LABEL}>Unit</span><input className={FIELD} value={p.unit} onChange={(e) => set('unit', e.target.value)} placeholder="/year or lifetime" /></label>
        <label><span className={LABEL}>Badge (optional)</span><input className={FIELD} value={p.badge || ''} onChange={(e) => set('badge', e.target.value)} placeholder="Best seller" /></label>
        <label className="sm:col-span-2"><span className={LABEL}>Features (one per line)</span>
          <textarea className={`${FIELD} min-h-24 resize-y`} value={(p.features || []).join('\n')} onChange={(e) => set('features', e.target.value.split('\n').map((s) => s.trim()).filter(Boolean))} />
        </label>

        <div className="sm:col-span-2 rounded-xl border border-white/10 bg-white/[.03] p-4">
          <p className={LABEL}>Icon tile</p>
          <div className="flex flex-wrap items-center gap-4">
            <AppTile mark={p.mark} from={p.from} to={p.to} size={56} />
            <label className="w-24"><span className={LABEL}>Mark</span><input className={FIELD} maxLength={3} value={p.mark} onChange={(e) => set('mark', e.target.value)} /></label>
            <label className="w-28"><span className={LABEL}>Colour A</span><input className={`${FIELD} h-10 p-1`} type="color" value={p.from} onChange={(e) => set('from', e.target.value)} /></label>
            <label className="w-28"><span className={LABEL}>Colour B</span><input className={`${FIELD} h-10 p-1`} type="color" value={p.to} onChange={(e) => set('to', e.target.value)} /></label>
          </div>
          <label className="mt-3 block"><span className={LABEL}>Logo image URL (optional — replaces the mark)</span>
            <input className={FIELD} value={p.logo || ''} onChange={(e) => set('logo', e.target.value)} placeholder="https://… or ./logos/name.svg" />
          </label>
        </div>

        <label className="flex items-center gap-2.5 sm:col-span-2">
          <input type="checkbox" checked={!!p.featured} onChange={(e) => set('featured', e.target.checked)} className="h-4 w-4 accent-amber-500" />
          <span className="text-sm text-slate-300">Show in the hero orbit / featured deal</span>
        </label>
      </div>

      <div className="mt-6 flex gap-3">
        <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 px-5 py-3 text-sm font-bold text-[#070B14]"><Save size={15} /> Save product</button>
        <button type="button" onClick={onCancel} className="rounded-xl bg-white/8 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/12">Cancel</button>
      </div>
    </form>
  );
}

/* ---------------- admin shell ---------------- */
export default function Admin({ products, settings, orders }) {
  const [authed, setAuthed] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [tab, setTab] = useState('products');
  const [editing, setEditing] = useState(null);
  const [draftSettings, setDraftSettings] = useState(settings);
  const [saved, setSaved] = useState('');

  if (!authed) {
    return (
      <section className="shell grid min-h-screen place-items-center py-24">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pin === settings.adminPin) { setAuthed(true); setError(''); }
            else setError('Wrong PIN. The demo PIN is 1234.');
          }}
          className="sheet-up glass relative w-full max-w-sm p-7"
        >
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25"><Lock size={20} /></span>
          <h1 className="mt-4 font-display text-xl font-extrabold text-white">Admin dashboard</h1>
          <p className="mt-1 text-sm text-slate-400">Demo PIN: <span className="font-mono text-amber-400">1234</span></p>
          <input
            className={`${FIELD} mt-5 text-center font-mono text-lg tracking-[.4em]`}
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            type="password"
            inputMode="numeric"
            placeholder="••••"
            autoFocus
          />
          {error && <p className="mt-2 text-xs text-rose-400">{error}</p>}
          <button className="mt-4 w-full rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 px-5 py-3 font-bold text-[#070B14]">Unlock</button>
          <button type="button" onClick={() => go('/')} className="mt-3 w-full text-center text-xs text-slate-500 hover:text-slate-300">Back to store</button>
        </form>
      </section>
    );
  }

  const upsert = (p) => {
    const exists = products.some((x) => x.id === p.id);
    saveProducts(exists ? products.map((x) => (x.id === p.id ? p : x)) : [...products, p]);
    setEditing(null);
    setSaved('Product saved.');
    setTimeout(() => setSaved(''), 2200);
  };

  const remove = (id) => {
    if (!window.confirm('Delete this product from the demo catalog?')) return;
    saveProducts(products.filter((p) => p.id !== id));
  };

  const TABS = [
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: `Orders (${orders.length})`, icon: Receipt },
    { id: 'settings', label: 'Settings', icon: Cog },
  ];

  return (
    <section className="pt-24 pb-20 md:pt-28">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <button onClick={() => go('/')} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={15} /> Back to store</button>
            <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">Admin dashboard</h1>
            <p className="mt-1 text-sm text-slate-400">Demo data is stored in this browser only.</p>
          </div>
          <button
            onClick={() => { if (window.confirm('Reset all demo data back to the seeded catalog?')) resetDemo(); }}
            className="inline-flex items-center gap-2 rounded-xl bg-white/8 px-4 py-2.5 text-sm font-semibold text-slate-300 ring-1 ring-white/12 hover:text-white"
          >
            <RotateCcw size={15} /> Reset demo data
          </button>
        </div>

        <div className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); setEditing(null); }}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${tab === t.id ? 'bg-gradient-to-r from-amber-400 to-amber-600 text-[#070B14]' : 'bg-white/5 text-slate-300 ring-1 ring-white/10 hover:text-white'}`}
            >
              <t.icon size={15} /> {t.label}
            </button>
          ))}
        </div>

        {saved && <p className="mt-4 rounded-xl bg-teal-400/10 px-4 py-2.5 text-sm text-teal-300 ring-1 ring-teal-400/20">{saved}</p>}

        {/* ---- products ---- */}
        {tab === 'products' && (
          <div className="mt-6 space-y-5">
            {editing ? (
              <ProductForm value={editing} onSave={upsert} onCancel={() => setEditing(null)} />
            ) : (
              <button onClick={() => setEditing(blank())} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 px-5 py-3 text-sm font-bold text-[#070B14]"><Plus size={16} /> Add product</button>
            )}

            <div className="grid gap-3">
              {products.map((p) => (
                <div key={p.id} className="glass relative flex flex-wrap items-center gap-4 p-4">
                  <AppTile mark={p.mark} from={p.from} to={p.to} logo={p.logo} size={44} />
                  <div className="min-w-[180px] flex-1">
                    <p className="font-display text-sm font-bold text-white">{p.name} {p.featured && <span className="ml-1 rounded bg-amber-400/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-amber-300">Featured</span>}</p>
                    <p className="text-xs text-slate-500">{categoryLabel(p.category)} · {p.delivery}</p>
                  </div>
                  <p className="font-display text-sm font-extrabold text-white">{settings.currency} {Number(p.price).toLocaleString('en-US')}<span className="ml-1 text-[11px] font-normal text-slate-500">{p.unit}</span></p>
                  <div className="flex gap-2">
                    <button onClick={() => setEditing(p)} aria-label={`Edit ${p.name}`} className="grid h-9 w-9 place-items-center rounded-lg bg-white/6 text-slate-300 ring-1 ring-white/12 hover:text-white"><Pencil size={15} /></button>
                    <button onClick={() => remove(p.id)} aria-label={`Delete ${p.name}`} className="grid h-9 w-9 place-items-center rounded-lg bg-rose-500/12 text-rose-300 ring-1 ring-rose-400/25 hover:bg-rose-500/20"><Trash2 size={15} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ---- orders ---- */}
        {tab === 'orders' && (
          <div className="mt-6 grid gap-3">
            {!orders.length && <p className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-slate-500">No demo orders yet. Place one from the store to see it here.</p>}
            {orders.map((o) => (
              <div key={o.ref} className="glass relative p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-sm font-bold text-amber-400">{o.ref}</p>
                  <span className="rounded-full bg-white/8 px-3 py-1 text-[11px] font-semibold text-slate-300">{o.status}</span>
                </div>
                <p className="mt-2 font-display text-base font-bold text-white">{o.productName} × {o.quantity}</p>
                <p className="mt-1 text-sm text-slate-400">
                  {o.isQuote ? 'Custom quote' : `${settings.currency} ${o.total.toLocaleString('en-US')}`} · {o.method}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  {o.customer.name} · {o.customer.whatsapp}{o.customer.city ? ` · ${o.customer.city}` : ''} · {new Date(o.createdAt).toLocaleString()}
                </p>
                {o.notes && <p className="mt-2 rounded-lg bg-white/4 px-3 py-2 text-xs text-slate-400">{o.notes}</p>}
              </div>
            ))}
          </div>
        )}

        {/* ---- settings ---- */}
        {tab === 'settings' && (
          <form
            onSubmit={(e) => { e.preventDefault(); saveSettings(draftSettings); setSaved('Settings saved.'); setTimeout(() => setSaved(''), 2200); }}
            className="glass relative mt-6 p-5 md:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label><span className={LABEL}>Store name</span><input className={FIELD} value={draftSettings.storeName} onChange={(e) => setDraftSettings({ ...draftSettings, storeName: e.target.value })} /></label>
              <label><span className={LABEL}>Suffix</span><input className={FIELD} value={draftSettings.storeSuffix} onChange={(e) => setDraftSettings({ ...draftSettings, storeSuffix: e.target.value })} /></label>
              <label className="sm:col-span-2"><span className={LABEL}>Tagline</span><input className={FIELD} value={draftSettings.tagline} onChange={(e) => setDraftSettings({ ...draftSettings, tagline: e.target.value })} /></label>
              <label><span className={LABEL}>WhatsApp (digits only, with country code)</span><input className={FIELD} value={draftSettings.whatsapp} onChange={(e) => setDraftSettings({ ...draftSettings, whatsapp: e.target.value.replace(/\D/g, '') })} /></label>
              <label><span className={LABEL}>WhatsApp (display)</span><input className={FIELD} value={draftSettings.whatsappDisplay} onChange={(e) => setDraftSettings({ ...draftSettings, whatsappDisplay: e.target.value })} /></label>
              <label><span className={LABEL}>Email</span><input className={FIELD} value={draftSettings.email} onChange={(e) => setDraftSettings({ ...draftSettings, email: e.target.value })} /></label>
              <label><span className={LABEL}>Instagram</span><input className={FIELD} value={draftSettings.instagram} onChange={(e) => setDraftSettings({ ...draftSettings, instagram: e.target.value })} /></label>
              <label><span className={LABEL}>Currency prefix</span><input className={FIELD} value={draftSettings.currency} onChange={(e) => setDraftSettings({ ...draftSettings, currency: e.target.value })} /></label>
              <label><span className={LABEL}>Admin PIN</span><input className={FIELD} value={draftSettings.adminPin} onChange={(e) => setDraftSettings({ ...draftSettings, adminPin: e.target.value })} /></label>
            </div>

            <h3 className="mt-7 font-display text-sm font-extrabold uppercase tracking-wider text-white">Payment accounts</h3>
            <p className="mt-1 text-xs text-slate-500">These are shown to the customer after checkout.</p>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              {draftSettings.payments.map((m, i) => (
                <div key={m.id} className="rounded-xl border border-white/10 bg-white/[.03] p-4">
                  <div className="grid gap-3">
                    {[['label', 'Method name'], ['note', 'Short note'], ['bank', 'Bank / wallet name'], ['title', 'Account title'], ['number', 'Account number / IBAN'], ['extra', 'Extra line']].map(([k, lbl]) => (
                      <label key={k}><span className={LABEL}>{lbl}</span>
                        <input
                          className={FIELD}
                          value={m[k] || ''}
                          onChange={(e) => {
                            const next = draftSettings.payments.map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x));
                            setDraftSettings({ ...draftSettings, payments: next });
                          }}
                        />
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 px-5 py-3 text-sm font-bold text-[#070B14]"><Save size={15} /> Save settings</button>
          </form>
        )}
      </div>
    </section>
  );
}
