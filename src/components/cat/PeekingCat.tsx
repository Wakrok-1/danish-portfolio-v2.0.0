import "./cat.css";

const FUR = "#39315c", DARK = "#2a2347", INK = "#130b2b", PINK = "#f3a6b8";

/** Peeks over an edge. `lookX` and `lookY` go from -1 to 1. */
export function CatHead({ lookX, lookY }: { lookX: number; lookY: number }) {
  return (
    <svg viewBox="0 0 220 170" overflow="visible" aria-hidden="true" className="block w-full" strokeLinejoin="round" strokeLinecap="round">
      <g className="cat-head" stroke={INK} strokeWidth="5">
        <path d="M32 78 L26 10 Q28 4 34 8 L82 40 Z" fill={FUR} />
        <path d="M188 78 L194 10 Q192 4 186 8 L138 40 Z" fill={FUR} />
        <path d="M42 62 L38 28 L64 46 Z" fill={PINK} stroke="none" />
        <path d="M178 62 L182 28 L156 46 Z" fill={PINK} stroke="none" />
        <path d="M110 30 C168 30 204 66 204 118 C204 160 176 190 110 190 C44 190 16 160 16 118 C16 66 52 30 110 30 Z" fill={FUR} />
        <path d="M96 34 L100 56 M110 32 L110 60 M124 34 L120 56" stroke={DARK} strokeWidth="6" fill="none" />
        {[72, 148].map((x) => (
          <g key={x} className="cat-eye">
            <ellipse cx={x} cy="102" rx="25" ry="26" fill="#b6f25c" />
            <g style={{ transform: `translate(${lookX * 9}px, ${lookY * 8}px)`, transition: "transform 0.3s ease" }} stroke="none">
              <ellipse cx={x} cy="102" rx="11" ry="17" fill={INK} />
              <circle cx={x + 5} cy="94" r="5" fill="#fff" />
            </g>
          </g>
        ))}
        <path d="M103 128 h14 l-7 8 Z" fill={PINK} strokeWidth="3" />
        <path d="M110 137 q-7 10 -16 5 M110 137 q7 10 16 5" fill="none" strokeWidth="4" />
        <path d="M44 128 L4 120 M44 138 L6 142 M176 128 L216 120 M176 138 L214 142" stroke="var(--text-2)" strokeWidth="3" />
      </g>
    </svg>
  );
}

/** A front paw, seen from above. It hangs down from its top edge. */
export function CatPaw() {
  return (
    <svg viewBox="0 0 64 52" overflow="visible" aria-hidden="true" className="absolute bottom-0 left-1/2 block w-[54px] -translate-x-1/2" strokeLinecap="round">
      <path d="M8 0 L8 26 Q8 50 32 50 Q56 50 56 26 L56 0" fill={FUR} stroke={INK} strokeWidth="4.5" />
      <path d="M23 36 L23 47 M41 36 L41 47" stroke={INK} strokeWidth="4" />
    </svg>
  );
}
