import { useRef } from 'react';

const ACCENT_MAP = {
  gold: {
    hoverClass: '',
    spotlightColor: 'rgba(245, 158, 11, 0.14)',
    spotlightSecondary: 'rgba(20, 184, 166, 0.08)',
    borderGlow: 'rgba(251, 191, 36, 0.6)',
  },
  teal: {
    hoverClass: 'glass-card-teal',
    spotlightColor: 'rgba(20, 184, 166, 0.16)',
    spotlightSecondary: 'rgba(245, 158, 11, 0.07)',
    borderGlow: 'rgba(20, 184, 166, 0.65)',
  },
  sky: {
    hoverClass: 'glass-card-sky',
    spotlightColor: 'rgba(56, 189, 248, 0.16)',
    spotlightSecondary: 'rgba(20, 184, 166, 0.07)',
    borderGlow: 'rgba(56, 189, 248, 0.65)',
  },
  rose: {
    hoverClass: 'glass-card-rose',
    spotlightColor: 'rgba(244, 63, 94, 0.14)',
    spotlightSecondary: 'rgba(245, 158, 11, 0.05)',
    borderGlow: 'rgba(244, 63, 94, 0.55)',
  },
};

export default function MagicCard({
  as: Component = 'div',
  accent = 'gold',
  className = '',
  style = {},
  children,
}) {
  const cardRef = useRef(null);
  const palette = ACCENT_MAP[accent] ?? ACCENT_MAP.gold;

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--card-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--card-y', `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={{
        '--spotlight-color': palette.spotlightColor,
        '--spotlight-secondary': palette.spotlightSecondary,
        '--border-glow': palette.borderGlow,
        ...style,
      }}
      className={`magic-card glass-card glass-card-hover min-w-0 ${palette.hoverClass} ${className}`}
    >
      <span aria-hidden="true" className="magic-card-glow" />
      <span aria-hidden="true" className="magic-card-border" />
      <div className="relative z-10 flex h-full w-full min-w-0 flex-col justify-between">
        {children}
      </div>
    </Component>
  );
}
