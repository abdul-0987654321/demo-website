import { useState } from 'react';
import { ArrowLeft, ShieldCheck, Lock, Check, Loader2 } from 'lucide-react';
import ProductImage from '../components/ProductImage';
import { go } from '../lib/hooks';
import { createOrder, newOrderRef, sendOrderEmail } from '../lib/db';
import { getCategories, getProductPlans, isOutOfStock } from '../lib/seed';

const BUSINESS = {
  id: 'business-quote', name: 'Volume Licensing (5+ seats)', category: 'bundle',
  tagline: 'Custom bulk quote across workstation, office and creative licences, on one invoice.',
  price: 0, unit: 'custom quote', image_url: '', is_quote: true,
  features: ['Volume pricing', 'Single invoice', 'One point of contact', 'Priority delivery'],
};

export default function Checkout({ productId, search = '', products, settings }) {
  const product = productId === 'business-quote' ? BUSINESS : products.find((p) => p.id === productId);
  const plans = product ? getProductPlans(product) : [];
  const requestedPlanId = new URLSearchParams(search || window.location.search || '').get('plan') || '';
  const activePlan = plans.find((pl) => pl.id === requestedPlanId) || plans[0] || null;

  const [form, setForm] = useState({ name: '', whatsapp: '', email: '', city: '', quantity: 1, seats: 5, organization: '', method: settings.payments[0]?.id ?? 'wallet', notes: '' });
  const [touched, setTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!product) {
    return (
      <section className="shell py-48 text-center">
        <h1 className="font-display text-2xl font-extrabold text-white">Product not found</h1>
        <button onClick={() => go('/products')} className="mt-6 min-h-[44px] rounded-full bg-white/10 px-6 py-3 font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/16">All products</button>
      </section>
    );
  }

  const isQuote = Boolean(product.is_quote);
  const unitPrice = isQuote ? 0 : Number(activePlan ? activePlan.price : product.price);
  const activeUnit = activePlan ? activePlan.unit : product.unit;
  const activeName = activePlan ? `${product.name} — ${activePlan.name}` : product.name;
  const activeFeatures = activePlan?.features?.length ? activePlan.features : (product.features || []);
  const tracked = !isQuote && Boolean(product.track_stock);
  const stockQty = Math.max(0, Number(product.stock_quantity) || 0);
  const outOfStock = !isQuote && isOutOfStock(product);
  const rawQty = Math.max(1, Number(form.quantity) || 1);
  const qty = tracked && stockQty > 0 ? Math.min(rawQty, stockQty) : rawQty;
  const total = isQuote ? 0 : unitPrice * qty;
  const set = (k) => (e) => {
    const val = e.target.value;
    if (k === 'quantity' && tracked && stockQty > 0) {
      const n = Number(val);
      if (val !== '' && !Number.isNaN(n) && n > stockQty) {
        setForm((f) => ({ ...f, quantity: stockQty }));
        return;
      }
    }
    setForm((f) => ({ ...f, [k]: val }));
  };
  const nameOk = form.name.trim().length >= 2;
  const waOk = form.whatsapp.replace(/\D/g, '').length >= 10;

  const submit = async (e) => {
    e.preventDefault();
    setTouched(true);
    setError('');
    if (outOfStock || !nameOk || !waOk || busy) return;
    setBusy(true);
    const ref = newOrderRef();
    try {
      const order = {
        ref,
        created_at: new Date().toISOString(),
        status: 'Awaiting payment',
        is_quote: isQuote,
        product_id: product.id,
        product_name: activeName,
        unit: activeUnit,
        quantity: isQuote ? Number(form.seats) || 5 : qty,
        unit_price: unitPrice,
        total,
        method: settings.payments.find((p) => p.id === form.method)?.label ?? form.method,
        method_id: form.method,
        customer_name: form.name.trim(),
        customer_whatsapp: form.whatsapp.trim(),
        customer_email: form.email.trim(),
        customer_city: form.city.trim(),
        customer_organization: form.organization.trim(),
        notes: form.notes.trim(),
      };
      await createOrder(order);
      sendOrderEmail(order, settings).catch(() => {});
      go(`/order/${ref}`);
    } catch (err) {
      setError(err.message || 'Could not place the order. Please try again.');
      setBusy(false);
    }
  };

  const field = 'w-full rounded-xl border border-white/12 bg-white/[.04] px-4 py-3 text-[15px] text-white placeholder:text-slate-600 transition focus:border-accent-soft/50';
  const cat = getCategories(settings).find((c) => c.id === product.category)?.label;

  return (
    <section className="pt-[120px] pb-20 md:pt-[150px]">
      <div className="shell">
        <button onClick={() => go(isQuote ? '/' : `/product/${product.id}`)} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-1 text-sm font-medium text-slate-400 transition hover:text-white">
          <ArrowLeft size={15} /> Back
        </button>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_.75fr] lg:items-start">
          <form onSubmit={submit} noValidate className="sheet-up glass relative p-6 md:p-8">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">{isQuote ? 'Request a business quote' : 'Checkout'}</h1>
            <p className="mt-2 text-sm text-slate-400">
              {isQuote ? 'Tell us the seat count and we send pricing plus an invoice on WhatsApp.' : 'Fill in your details. The payment account and your order reference appear on the next screen.'}
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">Full name *</span>
                <input className={field} value={form.name} onChange={set('name')} placeholder="Your name" autoComplete="name" />
                {touched && !nameOk && <span className="mt-1 block text-xs text-rose-400">Please enter your name.</span>}
              </label>
              <label>
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">WhatsApp number *</span>
                <input className={field} value={form.whatsapp} onChange={set('whatsapp')} placeholder="+92 300 0000000" inputMode="tel" autoComplete="tel" />
                {touched && !waOk && <span className="mt-1 block text-xs text-rose-400">Enter a valid WhatsApp number.</span>}
              </label>
              <label>
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">Email</span>
                <input className={field} value={form.email} onChange={set('email')} placeholder="you@example.com" inputMode="email" autoComplete="email" />
              </label>
              {isQuote ? (
                <>
                  <label><span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">Seats needed</span><input className={field} type="number" min="5" value={form.seats} onChange={set('seats')} /></label>
                  <label><span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">Organization</span><input className={field} value={form.organization} onChange={set('organization')} placeholder="Company name" /></label>
                </>
              ) : (
                <>
                  <label>
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">Quantity</span>
                    <input
                      className={field}
                      type="number"
                      min="1"
                      max={tracked && stockQty > 0 ? stockQty : 99}
                      disabled={outOfStock}
                      value={form.quantity}
                      onChange={set('quantity')}
                    />
                    {tracked && stockQty > 0 && (
                      <span className="mt-1 block text-xs font-semibold text-warm-soft">Only {stockQty} available</span>
                    )}
                  </label>
                  <label><span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">City</span><input className={field} value={form.city} onChange={set('city')} placeholder="City" autoComplete="address-level2" /></label>
                </>
              )}
            </div>

            <fieldset className="mt-7">
              <legend className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">Payment method</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {settings.payments.map((m) => (
                  <label key={m.id} className={`cursor-pointer rounded-xl border px-4 py-3.5 transition ${form.method === m.id ? 'border-accent-soft/55 bg-accent/12' : 'border-white/12 bg-white/[.03] hover:border-white/25'}`}>
                    <input type="radio" name="method" value={m.id} checked={form.method === m.id} onChange={set('method')} className="sr-only" />
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-white">{m.label}</span>
                      {form.method === m.id && <Check size={15} className="shrink-0 text-success" />}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-400">{m.note}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="mt-6 block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">Notes (optional)</span>
              <textarea className={`${field} min-h-24 resize-y`} value={form.notes} onChange={set('notes')} placeholder="Anything we should know about this order" />
            </label>

            {outOfStock && (
              <p className="mt-5 rounded-xl bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-300 ring-1 ring-rose-400/25">
                This product is currently out of stock and cannot be ordered.
              </p>
            )}

            {error && <p className="mt-5 rounded-xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300 ring-1 ring-rose-400/25">{error}</p>}

            <button type="submit" disabled={busy || outOfStock} className="accent-glow shimmer mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-soft to-accent-deep px-6 py-4 font-bold text-white transition hover:brightness-110 active:scale-[.98] disabled:opacity-60">
              {busy && <Loader2 size={17} className="animate-spin" />}
              {outOfStock ? 'Out of stock' : busy ? 'Placing order…' : isQuote ? 'Request quote' : 'Place order & get payment details'}
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500"><Lock size={12} /> Pay locally after placing your order.</p>
          </form>

          <aside className="sheet-up glass relative p-6 lg:sticky lg:top-[120px]" style={{ animationDelay: '90ms' }}>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Order summary</h2>
            <div className="mt-5 flex items-start gap-3.5">
              <ProductImage src={product.image_url} name={product.name} size={52} />
              <div className="min-w-0">
                {cat && <p className="text-[10px] font-semibold uppercase tracking-[.14em] text-slate-500">{cat}</p>}
                <h3 className="font-display text-base font-extrabold leading-snug text-white">{activeName}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{product.tagline}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-5">
              {activeFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2 text-[13px] text-slate-400"><Check size={13} className="mt-[3px] shrink-0 text-success" /><span className="min-w-0">{f}</span></li>
              ))}
            </ul>
            <dl className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm">
              {!isQuote && (
                <>
                  <div className="flex justify-between gap-3"><dt className="text-slate-400">Unit price</dt><dd className="text-white">{settings.currency} {Number(unitPrice).toLocaleString('en-US')}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-slate-400">Quantity</dt><dd className="text-white">× {qty}</dd></div>
                </>
              )}
              <div className="flex items-end justify-between gap-3 border-t border-white/10 pt-3">
                <dt className="font-semibold text-white">Total</dt>
                <dd className="font-display text-xl font-extrabold text-accent-soft">{isQuote ? 'Custom quote' : `${settings.currency} ${total.toLocaleString('en-US')}`}</dd>
              </div>
            </dl>
            <p className="mt-5 flex items-start gap-2 rounded-xl bg-success/10 px-3.5 py-3 text-xs leading-relaxed text-emerald-200 ring-1 ring-success/20">
              <ShieldCheck size={14} className="mt-0.5 shrink-0 text-success" /> Genuine licence with warranty. Delivery on WhatsApp once payment is confirmed.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
