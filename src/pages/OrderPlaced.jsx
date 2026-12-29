import { useState } from 'react';
import { CheckCircle2, Copy, Check, ArrowLeft, AlertTriangle } from 'lucide-react';
import { WhatsAppIcon } from '../components/Shared';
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
      <button onClick={copy} aria-label={`Copy ${label}`} className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ring-1 transition ${done ? 'bg-success/20 text-success ring-success/30' : 'bg-white/6 text-slate-300 ring-white/12 hover:bg-white/12 hover:text-white'}`}>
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
        <AlertTriangle size={34} className="mx-auto text-warm" />
        <h1 className="mt-4 font-display text-2xl font-extrabold text-white">Order not found</h1>
        <p className="mt-2 text-slate-400">This order reference could not be located.</p>
        <button onClick={() => go('/')} className="mt-6 min-h-[44px] rounded-full bg-white/10 px-6 py-3 font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/16">Back to store</button>
      </section>
    );
  }

  const account = settings.payments.find((p) => p.id === order.method_id) ?? settings.payments[0];
  const isQuote = Boolean(order.is_quote);

  return (
    <section className="pt-[120px] pb-20 md:pt-[150px]">
      <div className="shell max-w-3xl">
        <button onClick={() => go('/')} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-1 text-sm font-medium text-slate-400 transition hover:text-white"><ArrowLeft size={15} /> Back to store</button>

        <div className="sheet-up glass relative mt-6 p-6 md:p-9">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-success/15 text-success ring-1 ring-success/30"><CheckCircle2 size={28} /></span>
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">{isQuote ? 'Quote request received' : 'Order placed'}</h1>
              <p className="mt-1 text-sm text-slate-400">Your reference is <span className="font-mono font-bold text-accent-soft">{order.ref}</span> — keep it for your records.</p>
            </div>
          </div>

          {!isQuote && account && (
            <div className="mt-8 rounded-2xl border border-accent-soft/25 bg-accent/[.06] p-5 md:p-6">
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

          <div className={`${!isQuote && account ? 'mt-6' : 'mt-8'} rounded-2xl border border-emerald-400/25 bg-emerald-400/[.06] p-5 md:p-6`}>
            <h2 className="font-display text-base font-extrabold text-white">
              {isQuote ? 'Step 2 — send your request to this number' : 'Step 3 — send your receipt to this number'}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {isQuote
                ? 'Send us a message on WhatsApp and we will reply with pricing and an invoice.'
                : 'Once you have paid, send your payment receipt to us on WhatsApp and we will activate your order.'}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                href={`https://wa.me/${settings.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="shimmer inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-4 font-display text-lg font-extrabold tracking-tight text-[#052e22] shadow-xl shadow-emerald-500/20 transition hover:bg-emerald-400 active:scale-[.98]"
              >
                <WhatsAppIcon size={20} /> {settings.whatsapp_display}
              </a>
              <button onClick={() => go('/products')} className="min-h-[48px] rounded-xl bg-white/8 px-6 py-4 font-semibold text-white ring-1 ring-white/12 transition hover:bg-white/14 hover:ring-white/25">Keep shopping</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
