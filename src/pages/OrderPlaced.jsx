import { useState } from 'react';
import { CheckCircle2, Copy, Check, MessageCircle, ArrowLeft, AlertTriangle } from 'lucide-react';
import { go } from '../lib/hooks';

function CopyRow({ label, value }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); }
    catch {
      const ta = document.createElement('textarea');
      ta.value = value; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      document.body.removeChild(ta);
    }
    setDone(true);
    setTimeout(() => setDone(false), 1800);
  };
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/8 py-3 last:border-0">
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[.14em] text-slate-500">{label}</p>
        <p className="mt-0.5 break-all font-mono text-sm text-white">{value}</p>
      </div>
      <button onClick={copy} aria-label={`Copy ${label}`} className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ring-1 transition ${done ? 'bg-teal-400/20 text-teal-300 ring-teal-400/30' : 'bg-white/6 text-slate-300 ring-white/12 hover:bg-white/12 hover:text-white'}`}>
        {done ? <Check size={15} /> : <Copy size={15} />}
      </button>
    </div>
  );
}

export default function OrderPlaced({ orderRef, orders, settings }) {
  const order = orders.find((o) => o.ref === orderRef);

  if (!order) {
    return (
      <section className="shell py-48 text-center">
        <AlertTriangle size={34} className="mx-auto text-amber-400" />
        <h1 className="mt-4 font-display text-2xl font-extrabold text-white">Order not found</h1>
        <p className="mt-2 text-slate-400">This order reference could not be located.</p>
        <button onClick={() => go('/')} className="mt-6 min-h-[44px] rounded-full bg-white/10 px-6 py-3 font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/16">Back to store</button>
      </section>
    );
  }

  const account = settings.payments.find((p) => p.id === order.method_id) ?? settings.payments[0];
  const isQuote = Boolean(order.is_quote);

  const summary = [
    `${settings.store_name} ${settings.store_suffix} — ${isQuote ? 'Quote request' : 'Order'}`, ``,
    `Ref: ${order.ref}`,
    `Product: ${order.product_name}`,
    isQuote ? `Seats: ${order.quantity}+` : `Quantity: ${order.quantity}`,
    isQuote ? `Pricing: custom quote requested` : `Total: ${settings.currency} ${Number(order.total).toLocaleString('en-US')}`,
    `Payment method: ${order.method}`, ``,
    `Name: ${order.customer_name}`,
    `WhatsApp: ${order.customer_whatsapp}`,
    order.customer_email ? `Email: ${order.customer_email}` : null,
    order.customer_city ? `City: ${order.customer_city}` : null,
    order.customer_organization ? `Organization: ${order.customer_organization}` : null,
    order.notes ? `Notes: ${order.notes}` : null, ``,
    isQuote ? `Please send pricing and an invoice.` : `Payment receipt attached below.`,
  ].filter((l) => l !== null).join('\n');

  const waLink = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(summary)}`;

  return (
    <section className="pt-[120px] pb-20 md:pt-[150px]">
      <div className="shell max-w-3xl">
        <button onClick={() => go('/')} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-1 text-sm font-medium text-slate-400 transition hover:text-white"><ArrowLeft size={15} /> Back to store</button>

        <div className="sheet-up glass relative mt-6 p-6 md:p-9">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-teal-400/15 text-teal-300 ring-1 ring-teal-400/30"><CheckCircle2 size={28} /></span>
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">{isQuote ? 'Quote request received' : 'Order placed'}</h1>
              <p className="mt-1 text-sm text-slate-400">Your reference is <span className="font-mono font-bold text-amber-400">{order.ref}</span> — keep it for your records.</p>
            </div>
          </div>

          <ol className="mt-8 grid gap-3 sm:grid-cols-3">
            {[{ n: 1, t: isQuote ? 'Quote requested' : 'Order placed', done: true },
              { n: 2, t: isQuote ? 'We send pricing' : 'Send payment', done: false },
              { n: 3, t: isQuote ? 'Invoice & delivery' : 'Receive your licence', done: false }].map((s) => (
              <li key={s.n} className={`rounded-xl border px-4 py-3 ${s.done ? 'border-teal-400/30 bg-teal-400/8' : 'border-white/10 bg-white/[.03]'}`}>
                <span className={`font-mono text-xs font-bold ${s.done ? 'text-teal-300' : 'text-slate-600'}`}>0{s.n}</span>
                <p className={`mt-1 text-sm font-semibold ${s.done ? 'text-white' : 'text-slate-400'}`}>{s.t}</p>
              </li>
            ))}
          </ol>

          {!isQuote && account && (
            <div className="mt-8 rounded-2xl border border-amber-400/25 bg-amber-400/[.06] p-5 md:p-6">
              <h2 className="font-display text-base font-extrabold text-white">Step 2 — send {settings.currency} {Number(order.total).toLocaleString('en-US')} to this account</h2>
              <p className="mt-1 text-sm text-slate-400">{account.label} · {account.note}</p>
              <div className="mt-4 rounded-xl bg-[#070B14]/60 px-4">
                <CopyRow label={account.id === 'bank' ? 'Bank' : 'Wallet'} value={account.bank} />
                <CopyRow label="Account title" value={account.title} />
                <CopyRow label="Account number" value={account.number} />
                <CopyRow label="Amount" value={`${settings.currency} ${Number(order.total).toLocaleString('en-US')}`} />
                <CopyRow label="Payment reference" value={order.ref} />
              </div>
              {account.extra && <p className="mt-3 text-xs text-slate-500">{account.extra}</p>}
            </div>
          )}

          <div className="mt-6 rounded-2xl border border-emerald-400/25 bg-emerald-400/[.06] p-5 md:p-6">
            <h2 className="font-display text-base font-extrabold text-white">Step {isQuote ? '2' : '3'} — send us the {isQuote ? 'request' : 'receipt'} on WhatsApp</h2>
            <p className="mt-1 text-sm text-slate-400">The button below opens WhatsApp with your order summary already written. {isQuote ? 'Send it and we reply with pricing.' : 'Attach your payment screenshot and send.'}</p>
            <pre className="mt-4 max-h-56 overflow-auto whitespace-pre-wrap rounded-xl bg-[#070B14]/60 p-4 font-mono text-[12px] leading-relaxed text-slate-300">{summary}</pre>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <a href={waLink} target="_blank" rel="noreferrer" className="shimmer inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-4 font-bold text-[#052e22] shadow-xl shadow-emerald-500/20 transition hover:bg-emerald-400 active:scale-[.98]">
                <MessageCircle size={18} /> Continue on WhatsApp
              </a>
              <button onClick={() => go('/products')} className="min-h-[48px] rounded-xl bg-white/8 px-6 py-4 font-semibold text-white ring-1 ring-white/12 transition hover:bg-white/14 hover:ring-white/25">Keep shopping</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
