import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { PAYMENT_METHODS, WHATSAPP_NUMBER } from '../data/catalog';

function generateOrderRef() {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `NK-${num}`;
}

export default function OrderModal({ isOpen, product, onClose }) {
  const [orderRef, setOrderRef] = useState(generateOrderRef);
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Mobile Wallet');
  const [seats, setSeats] = useState('5');
  const [organization, setOrganization] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState('');
  const [copied, setCopied] = useState(false);

  const isBusinessQuote = Boolean(product?.isBusinessQuote);

  useEffect(() => {
    if (isOpen) {
      setOrderRef(generateOrderRef());
      setSubmittedSummary('');
      setCopied(false);
    }
  }, [isOpen, product]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = isBusinessQuote
      ? [
          `*NovaKey Digital (Demo) — Business Quote Request*`,
          `Quote Ref: ${orderRef}`,
          `Package: ${product.name}`,
          `Estimated Seats: ${seats}+ licenses`,
          organization.trim() ? `Organization: ${organization.trim()}` : null,
          `Contact Name: ${name.trim()}`,
          `WhatsApp: ${whatsapp.trim()}`,
          `Preferred Payment: ${paymentMethod}`,
        ]
      : [
          `*NovaKey Digital (Demo) — New Order*`,
          `Order ID: ${orderRef}`,
          `Product: ${product.name}`,
          `Price: ${product.price}`,
          `Customer Name: ${name.trim()}`,
          `WhatsApp: ${whatsapp.trim()}`,
          `Payment Method: ${paymentMethod}`,
          `Please share payment details to activate my demo license.`,
        ];

    setSubmittedSummary(lines.filter(Boolean).join('\n'));
  };

  const whatsappDeepLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    submittedSummary
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard might be restricted in some environments; link remains primary
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="modal-backdrop-enter fixed inset-0 z-50 flex items-end justify-center bg-[#04070E]/80 p-0 backdrop-blur-md sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="modal-panel-enter glass-card relative max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border-amber-500/35 p-5 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.85)] sm:rounded-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Bottom-Sheet Drag Handle */}
        <div
          aria-hidden="true"
          className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-700 sm:hidden"
        />

        {/* Top Accent Border */}
        <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-teal-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{isBusinessQuote ? 'Volume Quote' : 'Instant Order Reservation'}</span>
            </div>
            <h2
              id="order-modal-title"
              className="mt-2 font-display text-xl font-extrabold text-white sm:text-2xl"
            >
              {isBusinessQuote ? 'Request Business Quote' : 'Complete Your Order'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-xl border border-[#1E293B] bg-[#070B14] p-2 text-slate-400 transition hover:border-amber-500/40 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Selected Product Summary Card */}
        <div className="mt-5 rounded-xl border border-[#1E293B] bg-[#070B14]/85 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-medium text-slate-400">
                Selected {isBusinessQuote ? 'Inquiry' : 'Product'}
              </div>
              <div className="font-display text-base font-bold text-white sm:text-lg">
                {product.name}
              </div>
              {product.subtitle && (
                <div className="text-xs text-slate-400">{product.subtitle}</div>
              )}
            </div>
            <div className="text-right">
              <div className="font-mono-num text-lg font-extrabold text-amber-400 sm:text-xl">
                {product.price}
              </div>
              <div className="font-mono-num mt-0.5 inline-flex items-center gap-1 rounded-md border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                Ref: {orderRef}
              </div>
            </div>
          </div>
        </div>

        {!submittedSummary ? (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {/* Name */}
            <div>
              <label
                htmlFor="order-name"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
              >
                Your Full Name
              </label>
              <input
                id="order-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Hamza Tariq"
                className="w-full rounded-xl border border-[#1E293B] bg-[#070B14] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400/50"
              />
            </div>

            {/* WhatsApp Number */}
            <div>
              <label
                htmlFor="order-whatsapp"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
              >
                WhatsApp Number
              </label>
              <input
                id="order-whatsapp"
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="e.g. +92 300 0000000"
                className="font-mono-num w-full rounded-xl border border-[#1E293B] bg-[#070B14] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400/50"
              />
            </div>

            {isBusinessQuote && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-org"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    Company / School
                  </label>
                  <input
                    id="quote-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. PixelCraft Studio"
                    className="w-full rounded-xl border border-[#1E293B] bg-[#070B14] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-400"
                  />
                </div>
                <div>
                  <label
                    htmlFor="quote-seats"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    Licenses Needed
                  </label>
                  <input
                    id="quote-seats"
                    type="number"
                    min="5"
                    required
                    value={seats}
                    onChange={(e) => setSeats(e.target.value)}
                    className="font-mono-num w-full rounded-xl border border-[#1E293B] bg-[#070B14] px-4 py-3 text-sm text-white outline-none transition focus:border-amber-400"
                  />
                </div>
              </div>
            )}

            {/* Payment Method */}
            <div>
              <span className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase">
                Preferred Payment Method
              </span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {PAYMENT_METHODS.map((method) => {
                  const selected = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition ${
                        selected
                          ? 'border-amber-400 bg-amber-500/15 text-white shadow-[0_0_16px_-6px_rgba(245,158,11,0.5)]'
                          : 'border-[#1E293B] bg-[#070B14] text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <span className="text-sm font-bold">{method.label}</span>
                      <span className="text-[11px] text-slate-400">{method.note}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="btn-shimmer mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-[0_12px_30px_-8px_rgba(245,158,11,0.6)] transition duration-200 hover:-translate-y-0.5 hover:from-amber-400 hover:to-yellow-300 active:scale-95"
            >
              <Sparkles className="relative z-10 h-4 w-4" />
              <span className="relative z-10">Generate WhatsApp Order Summary</span>
            </button>
          </form>
        ) : (
          <div className="mt-5 space-y-4">
            <div className="flex items-center gap-2.5 rounded-xl border border-teal-500/35 bg-teal-500/10 px-4 py-3 text-sm font-medium text-teal-200">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-400" />
              <span>
                Order <span className="font-mono-num font-bold">{orderRef}</span> is
                ready! Send it on WhatsApp in one click.
              </span>
            </div>

            {/* Formatted Order Summary */}
            <div className="relative rounded-xl border border-[#1E293B] bg-[#070B14] p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Formatted Order Summary
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#1E293B] bg-[#0F172A] px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:border-amber-400/50 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="font-mono-num whitespace-pre-wrap text-xs leading-relaxed text-slate-200">
                {submittedSummary}
              </pre>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <a
                href={whatsappDeepLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-[0_12px_30px_-8px_rgba(245,158,11,0.6)] transition duration-200 hover:from-amber-400 hover:to-yellow-300 active:scale-95"
              >
                <MessageCircle className="relative z-10 h-4 w-4" />
                <span className="relative z-10">Send Order on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmittedSummary('')}
                className="rounded-xl border border-[#1E293B] bg-[#070B14] px-4 py-3.5 text-sm font-semibold text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                Edit Details
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
