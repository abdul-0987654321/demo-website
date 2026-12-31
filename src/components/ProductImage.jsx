import { useEffect, useState } from 'react';
import { Package } from 'lucide-react';
import { asset } from '../lib/hooks';

/* Product artwork. Uploaded image when present, neutral placeholder otherwise. */
export default function ProductImage({ src, name = '', size = 56, rounded = '22%', className = '' }) {
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    setBroken(false);
  }, [src]);

  return (
    <div
      className={`tile-img relative grid shrink-0 place-items-center overflow-hidden ring-1 ring-white/12 ${className}`}
      style={{ width: size, height: size, borderRadius: rounded }}
    >
      {src && !broken ? (
        <img
          src={asset(src)}
          alt={name}
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          onError={() => setBroken(true)}
          className="h-full w-full object-contain p-[12%]"
        />
      ) : (
        <Package size={size * 0.42} className="text-slate-500" strokeWidth={1.6} />
      )}
    </div>
  );
}
