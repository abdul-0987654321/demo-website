import { useEffect, useRef, useState } from 'react';
import { Upload, Loader2, X, ImageIcon } from 'lucide-react';
import { uploadImage } from '../lib/db';
import { asset } from '../lib/hooks';

export default function ImageUpload({ value, onChange, onBusyChange, label = 'Image', folder = 'products' }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    setBroken(false);
  }, [value]);

  const setLoading = (next) => {
    setBusy(next);
    onBusyChange?.(next);
  };

  const pick = async (file) => {
    if (!file) return;
    setError('');
    setLoading(true);
    try {
      const url = await uploadImage(file, folder);
      onChange(url);
    } catch (e) {
      setError(e?.message || 'Upload failed.');
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div onClick={(e) => e.stopPropagation()}>
      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">{label}</span>
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-white/10 bg-white/[.03] p-4">
        <div className="tile-img grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl ring-1 ring-white/12">
          {value && !broken
            ? <img src={asset(value)} alt="" width={64} height={64} decoding="async" onError={() => setBroken(true)} className="h-full w-full object-contain p-2" />
            : <ImageIcon size={24} className="text-slate-600" />}
        </div>

        <div className="min-w-0 flex-1">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => pick(e.target.files?.[0])}
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                inputRef.current?.click();
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-white/8 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/12 transition hover:bg-white/14 disabled:opacity-60"
            >
              {busy ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
              {busy ? 'Uploading…' : value ? 'Replace image' : 'Upload image'}
            </button>
            {value && (
              <button
                type="button"
                disabled={busy}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onChange('');
                }}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-rose-500/12 px-4 py-2.5 text-sm font-semibold text-rose-300 ring-1 ring-rose-400/25 transition hover:bg-rose-500/20 disabled:opacity-60"
              >
                <X size={15} /> Remove
              </button>
            )}
          </div>
          <p className="mt-2 text-xs text-slate-500">PNG, JPG, SVG or WebP (large images auto-optimize on upload).</p>
          {error && <p className="mt-2 text-xs text-rose-400">{error}</p>}
        </div>
      </div>
    </div>
  );
}
