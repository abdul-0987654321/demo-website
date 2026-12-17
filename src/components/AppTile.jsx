/* The floating "app icon" tile. Swap `mark` for an <img src={logo} />
   later if the client supplies real artwork — nothing else changes. */
export default function AppTile({ mark = 'Nk', from = '#F59E0B', to = '#38BDF8', size = 56, className = '', logo }) {
  return (
    <div
      className={`relative grid place-items-center rounded-[22%] shadow-[0_14px_36px_-12px_rgba(0,0,0,.75)] ring-1 ring-white/15 ${className}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(145deg, ${from}, ${to})`,
      }}
    >
      <span
        className="pointer-events-none absolute inset-0 rounded-[22%]"
        style={{ background: 'linear-gradient(160deg, rgba(255,255,255,.34), transparent 52%)' }}
      />
      {logo ? (
        <img src={logo} alt="" className="relative h-[58%] w-[58%] object-contain" />
      ) : (
        <span
          className="relative font-display font-extrabold leading-none text-white drop-shadow"
          style={{ fontSize: size * 0.36 }}
        >
          {mark}
        </span>
      )}
    </div>
  );
}
