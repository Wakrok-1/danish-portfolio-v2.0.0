const TAIL = {
  walking: { values: "M52 72Q72 58 68 42 66 34 58 36;M52 72Q72 68 66 52 64 44 56 46;M52 72Q72 58 68 42 66 34 58 36", time: "0.4s" },
  resting: { values: "M52 72Q68 60 65 44;M52 72Q76 65 70 48;M52 72Q68 60 65 44", time: "2s" },
};

function Eye({ x }: { x: number }) {
  return (
    <>
      <ellipse cx={x} cy="37" rx="7" ry="8" fill="white" />
      <ellipse data-part="iris" cx={x} cy="38" rx="4" ry="6" fill="url(#catEyeGrad)" />
      <ellipse data-part="pupil" cx={x} cy="38" rx="2" ry="4" fill="#111" />
      <circle data-part="shine" cx={x + 2} cy="35" r="1.5" fill="white" opacity="0.9" />
    </>
  );
}

/** The little grey cat. The movements are in cursorCat.css, only the tail changes its shape here. */
export default function CatDrawing({ walking, still }: { walking: boolean; still: boolean }) {
  const tail = walking ? TAIL.walking : TAIL.resting;
  return (
    <svg viewBox="0 0 80 100" width="56" height="70" aria-hidden="true">
      <defs>
        <radialGradient id="catBodyGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#4a4a4a" />
          <stop offset="100%" stopColor="#2a2a2a" />
        </radialGradient>
        <radialGradient id="catEyeGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#33aa33" />
          <stop offset="100%" stopColor="#116611" />
        </radialGradient>
      </defs>

      <ellipse cx="40" cy="97" rx="18" ry="4" fill="rgba(0,0,0,0.25)" />
      <path d="M52 72Q68 60 65 44" stroke="#3a3a3a" strokeWidth="5" strokeLinecap="round" fill="none">
        {!still && <animate key={tail.time} attributeName="d" values={tail.values} dur={tail.time} repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".42 0 .58 1;.42 0 .58 1" />}
      </path>
      <ellipse data-part="body" cx="38" cy="70" rx="20" ry="18" fill="url(#catBodyGrad)" />
      <circle cx="40" cy="40" r="22" fill="url(#catBodyGrad)" />

      <polygon data-part="ear-left" points="22,24 14,6 30,20" fill="#3a3a3a" />
      <polygon points="21,22 16,10 27,19" fill="#CC4444" />
      <polygon data-part="ear-right" points="58,24 66,6 50,20" fill="#3a3a3a" />
      <polygon points="59,22 64,10 53,19" fill="#CC4444" />

      <Eye x={30} />
      <Eye x={50} />
      <polygon points="40,46 37,50 43,50" fill="#CC5555" />
      <path d="M37,50Q36,53 34,54M43,50Q44,53 46,54" stroke="#888" fill="none" strokeLinecap="round" />
      <path d="M4 43L27 46M4 47L27 48M4 51L27 50M76 43L53 46M76 47L53 48M76 51L53 50" stroke="#999" strokeWidth="0.8" opacity="0.7" />

      <ellipse cx="38" cy="65" rx="9" ry="7" fill="#555" opacity="0.6" />
      <g>
        <ellipse data-part="paw" cx="24" cy="87" rx="11" ry="7" fill="#3a3a3a" />
        <ellipse data-part="paw" cx="52" cy="87" rx="11" ry="7" fill="#3a3a3a" />
      </g>
      <path d="M22 90V93M25 90V93M28 90V93M50 90V93M53 90V93M56 90V93" stroke="#222" opacity="0.6" />

      {[[20, 20], [60, 20], [40, 10]].map(([x, y]) => (
        <circle key={x} data-part="spark" cx={x} cy={y} r="3" fill="#CC0000" />
      ))}
    </svg>
  );
}
