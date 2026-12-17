import { useState } from 'react';
import { ArrowLeft, ShieldCheck, Lock, Check } from 'lucide-react';
import AppTile from '../components/AppTile';
import { go } from '../lib/hooks';
import { addOrder, newOrderRef, categoryLabel } from '../lib/store';

const BUSINESS = {
  id: 'business-quote',
  name: 'Volume Licensing (5+ seats)',
  category: 'bundle',
  tagline: 'Custom bulk quote across workstation, office and creative licences, on one invoice.',
  price: 0,
  unit: 'custom quote',
  mark: 'Vl',
  from: '#FBBF24',
  to: '#F59E0B',
  isQuote: true,
  features: ['Volume pricing', 'Single invoice', 'One point of contact', 'Priority delivery'],
};

export default function Checkout({ productId, products, settings }) {
  const product = productId === 'business-quote' ? BUSINESS : products.find((p) => p.id === productId);

  const [form, setForm] = useState({
    name: '', whatsapp: '', email: '', city: '',
    quantity: 1, seats: 5, organization: '',
    method: settings.payments[0]?.id ?? 'wallet',
    notes: '',
  });
  const [touched, setTouched] = useState(false);

  if (!product) {
    return (
      <section className="shell py-40 text-center">
        <h1 className="font-display text-2xl font-extrabold text-white">Product not found</h1>
        <p className="mt-2 text-slate-400">It may have been removed from the catalog.</p>
        <button onClick={() => go('/')} className="mt-6 rounded-full bg-white/10 px-6 py-3 font-semibold text-white ring-1 ring-white/15">Back to store</button>
      </section>
    );
  }

  const isQuote = Boolean(product.isQuote);
  const qty = Math.max(1, Number(form.quantity) || 1);
  const total = isQuote ? 0 : product.price * qty;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const nameOk = form.name.trim().length >= 2;
  const waOk = form.whatsapp.replace(/\D/g, '').length >= 10;
  const valid = nameOk && waOk;

  const submit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    const ref = newOrderRef();
    const order = {
      ref,
      createdAt: new Date().toISOString(),
      status: 'Awaiting payment',
      isQuote,
      productId: product.id,
      productName: product.name,
      unit: product.unit,
      quantity: isQuote ? Number(form.seats) || 5 : qty,
      unitPrice: isQuote ? 0 : product.price,
      total,
      method: settings.payments.find((p) => p.id === form.method)?.label ?? form.method,
      methodId: form.method,
      customer: {
        name: form.name.trim(),
        whatsapp: form.whatsapp.trim(),
        email: form.email.trim(),
        city: form.city.trim(),
        organization: form.organization.trim(),
      },
      notes: form.notes.trim(),
    };
    addOrder(order);
    go(`/order/${ref}`);
  };

  const field = 'w-full rounded-xl border border-white/12 bg-white/[.04] px-4 py-3 text-[15px] text-white placeholder:text-slate-600 transition focus:border-amber-400/50';

  return (
    <section className="pt-28 pb-20 md:pt-36">
      <div className="shell">
        <button onClick={() => go('/')} className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white">
          <ArrowLeft size={15} /> Back to store
        </button>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_.75fr] lg:items-start">
          {/* ---- form ---- */}
          <form onSubmit={submit} noValidate className="sheet-up glass relative p-6 md:p-8">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">
              {isQuote ? 'Request a business quote' : 'Checkout'}
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              {isQuote
                ? 'Tell us the seat count and we send pricing plus an invoice on WhatsApp.'
                : 'Fill in your details. The payment account and your order reference appear on the next screen.'}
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
                  <label>
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">Seats needed</span>
                    <input className={field} type="number" min="5" value={form.seats} onChange={set('seats')} />
                  </label>
                  <label>
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">Organization</span>
                    <input className={field} value={form.organization} onChange={set('organization')} placeholder="Company name" />
                  </label>
                </>
              ) : (
                <>
                  <label>
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">Quantity</span>
                    <input className={field} type="number" min="1" max="99" value={form.quantity} onChange={set('quantity')} />
                  </label>
                  <label>
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">City</span>
                    <input className={field} value={form.city} onChange={set('city')} placeholder="City" autoComplete="address-level2" />
                  </label>
                </>
              )}
            </div>

            <fieldset className="mt-7">
              <legend className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">Payment method</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {settings.payments.map((m) => (
                  <label
                    key={m.id}
                    className={`cursor-pointer rounded-xl border px-4 py-3.5 transition ${
                      form.method === m.id ? 'border-amber-400/55 bg-amber-400/10' : 'border-white/12 bg-white/[.03] hover:border-white/25'
                    }`}
                  >
                    <input type="radio" name="method" value={m.id} checked={form.method === m.id} onChange={set('method')} className="sr-only" />
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-white">{m.label}</span>
                      {form.method === m.id && <Check size={15} className="shrink-0 text-amber-400" />}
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

            <button type="submit" className="shimmer mt-7 w-full rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 px-6 py-4 font-bold text-[#070B14] shadow-xl shadow-amber-500/25 transition hover:brightness-110 active:scale-[.99]">
              {isQuote ? 'Request quote' : 'Place order & get payment details'}
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
              <Lock size={12} /> Demo checkout — nothing is charged and no data leaves your browser.
            </p>
          </form>

          {/* ---- summary ---- */}
          <aside className="sheet-up glass relative p-6 lg:sticky lg:top-28" style={{ animationDelay: '90ms' }}>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Order summary</h2>

            <div className="mt-5 flex items-start gap-3.5">
              <AppTile mark={product.mark} from={product.from} to={product.to} logo={product.logo} size={52} />
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[.14em] text-slate-500">{categoryLabel(product.category)}</p>
                <h3 className="font-display text-base font-extrabold leading-snug text-white">{product.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{product.tagline}</p>
              </div>
            </div>

            <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-5">
              {(product.features || []).map((f) => (
                <li key={f} className="flex items-start gap-2 text-[13px] text-slate-400">
                  <Check size={13} className="mt-[3px] shrink-0 text-teal-400" /><span className="min-w-0">{f}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm">
              {!isQuote && (
                <>
                  <div className="flex justify-between gap-3"><dt className="text-slate-400">Unit price</dt><dd className="text-white">{settings.currency} {product.price.toLocaleString('en-US')}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-slate-400">Quantity</dt><dd className="text-white">× {qty}</dd></div>
                </>
              )}
              <div className="flex items-end justify-between gap-3 border-t border-white/10 pt-3">
                <dt className="font-semibold text-white">Total</dt>
                <dd className="font-display text-xl font-extrabold text-amber-400">
                  {isQuote ? 'Custom quote' : `${settings.currency} ${total.toLocaleString('en-US')}`}
                </dd>
              </div>
            </dl>

            <p className="mt-5 flex items-start gap-2 rounded-xl bg-teal-400/8 px-3.5 py-3 text-xs leading-relaxed text-teal-200 ring-1 ring-teal-400/20">
              <ShieldCheck size={14} className="mt-0.5 shrink-0" />
              Genuine licence with warranty. Delivery on WhatsApp once payment is confirmed.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
