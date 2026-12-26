/** What I wear. The uniforms wait for photos: cadet loreng (IIUM) and No. 1 dress (Jabil). */
export type Outfit = "shirt" | "suit" | "robe";

const INK = "var(--duo-line)";
const SKIN = "#d69c6e", SKIN_SHADE = "#b97d52", HAIR = "#1d1a26", SHIRT = "#f4f2fb", TIE = "#22202e";
const NAVY = "#27355e", NAVY_DARK = "#1c2748", TEAL = "#2391b0", TEAL_DARK = "#1a7391", SILVER = "#d5e4f0", LIME = "#86ea8c", BLACK = "#23212f";

const cloth: Record<Outfit, { sleeve: string; legs: string; legsBack: string }> = {
  shirt: { sleeve: SHIRT, legs: "#30364f", legsBack: "#252a3f" },
  suit: { sleeve: NAVY, legs: NAVY, legsBack: NAVY_DARK },
  robe: { sleeve: TEAL, legs: "#2b3350", legsBack: "#20273f" },
};

function Leg({ x, fill, className }: { x: number; fill: string; className: string }) {
  return (
    <g className={`man-leg ${className}`}>
      <path d={`M${x - 14} 186 L${x - 11} 278 L${x + 11} 278 L${x + 14} 186 Z`} fill={fill} />
      <path d={`M${x - 13} 275 L${x + 11} 275 Q${x + 30} 279 ${x + 29} 292 L${x - 13} 292 Z`} fill="#15131d" />
      <path d={`M${x + 6} 281 q9 1 13 5`} fill="none" stroke="#8f93b5" strokeWidth="2.6" />
    </g>
  );
}

function Arm({ x, outfit, className }: { x: number; outfit: Outfit; className: string }) {
  const { sleeve } = cloth[outfit];
  return (
    <g className={`man-arm ${className}`}>
      <circle cx={x} cy="177" r="10" fill={SKIN} />
      {outfit === "robe" ? (
        <>
          <path d={`M${x - 13} 112 Q${x} 98 ${x + 13} 112 L${x + 22} 164 L${x - 22} 164 Z`} fill={sleeve} />
          <path d={`M${x - 20.5} 153 L${x + 20.5} 153 L${x + 22} 164 L${x - 22} 164 Z`} fill={SILVER} />
        </>
      ) : (
        <>
          <path d={`M${x - 12} 112 Q${x} 98 ${x + 12} 112 L${x + 10} 168 L${x - 10} 168 Z`} fill={sleeve} />
          <path d={`M${x - 10.2} 161 L${x + 10.2} 161 L${x + 10} 169 L${x - 10} 169 Z`} fill={SHIRT} />
        </>
      )}
    </g>
  );
}

function Torso({ outfit }: { outfit: Outfit }) {
  const flowers = [120, 146, 172, 198];
  if (outfit === "robe")
    return (
      <>
        <path className="man-robe" d="M46 106 C54 96 98 96 106 106 L128 258 Q78 274 22 258 Z" fill={TEAL} />
        <path d="M40 176 L32 256 M112 176 L120 256" fill="none" stroke={TEAL_DARK} strokeWidth="4" />
        <path d="M60 100 L52 206 L77 236 L102 206 L94 100 Z" fill={SILVER} />
        {flowers.map((y) => <path key={y} d={`M60 ${y} l5 -6 l5 6 l-5 6 Z M85 ${y} l5 -6 l5 6 l-5 6 Z`} fill={TEAL} stroke="none" />)}
        <path d="M77 128 L77 234" fill="none" stroke={TEAL_DARK} strokeWidth="4" />
        <path d="M62 97 L77 128 L93 97 Z" fill={SHIRT} />
        <path d="M73 102 L82 102 L84 118 L77 126 L71 118 Z" fill={TIE} strokeWidth="2.5" />
        <path d="M47 104 L62 95 L77 130 L93 95 L107 104 L77 156 Z" fill={LIME} />
        <path d="M47 104 L55 99 L62 114 L56 119 Z M107 104 L100 99 L92 114 L98 119 Z" fill={TEAL_DARK} strokeWidth="2.5" />
      </>
    );
  if (outfit === "suit")
    return (
      <>
        <path d="M44 106 C52 96 100 96 108 106 L108 204 Q77 212 44 204 Z" fill={NAVY} />
        <path d="M60 98 L78 150 L96 98 Z" fill={SHIRT} />
        <path d="M73 102 L83 102 L86 130 L78 146 L70 130 Z" fill={TIE} strokeWidth="2.5" />
        <path d="M58 98 L50 122 L60 126 L78 158 L68 118 Z M98 98 L106 122 L96 126 L78 158 L88 118 Z" fill={NAVY_DARK} />
        <path d="M78 158 L70 206" fill="none" />
        <path d="M63 166 h.1 M63 184 h.1 M92 166 h.1 M92 184 h.1" fill="none" stroke="#c9b27a" strokeWidth="6" />
      </>
    );
  return (
    <>
      <path d="M46 106 C54 96 98 96 106 106 L104 198 L48 198 Z" fill={SHIRT} />
      <path d="M48 190 L104 190 L104 201 L48 201 Z" fill="#15131d" />
      <path d="M72 102 L83 102 L88 164 L78 176 L68 164 Z" fill={TIE} />
      <path d="M62 97 L77 106 L68 118 Z M94 97 L78 106 L88 118 Z" fill={SHIRT} />
    </>
  );
}

function Head({ cap }: { cap: boolean }) {
  return (
    <g className="man-head">
      <path d="M66 84 L66 104 Q78 112 90 104 L90 84 Z" fill={SKIN_SHADE} />
      <path d="M38 52 Q28 48 29 60 Q31 73 42 71 Z" fill={SKIN} />
      <path d="M40 50 C40 26 56 16 77 16 C100 16 113 30 112 54 C112 80 98 98 78 98 C56 98 41 80 40 50 Z" fill={SKIN} />
      <path d="M38 56 C30 20 54 4 80 6 C106 6 120 26 113 52 C110 44 107 38 102 35 C86 40 64 38 52 34 C47 40 46 48 45 57 Z" fill={HAIR} />
      <path d="M58 47 Q66 42 75 46 M88 46 Q97 42 105 47" fill="none" stroke={HAIR} strokeWidth="5" />
      <g className="man-eyes" fill="#17131f" stroke="none">
        <ellipse cx="68" cy="57" rx="4.2" ry="5.2" />
        <ellipse cx="96" cy="57" rx="4.2" ry="5.2" />
        <circle cx="69.6" cy="55" r="1.5" fill="#fff" />
        <circle cx="97.6" cy="55" r="1.5" fill="#fff" />
      </g>
      <path d="M86 58 Q94 68 84 69" fill="none" stroke={SKIN_SHADE} strokeWidth="3.6" />
      <path d="M64 75 Q82 81 100 74 Q98 90 82 90 Q68 90 64 75 Z" fill="#fff" strokeWidth="3" />
      <path d="M56 70 q-3 4 0 7" fill="none" stroke={SKIN_SHADE} strokeWidth="3" />
      {cap && (
        <>
          <path d="M42 38 C44 18 108 18 112 38 Q78 26 42 38 Z" fill={BLACK} />
          <path d="M18 16 L78 -6 L138 14 L80 34 Z" fill="#34313f" />
          <g className="man-tassel"><path d="M128 13 L128 42" fill="none" stroke="#c9b27a" strokeWidth="3.6" /><path d="M123 41 L133 41 L135 62 L121 62 Z" fill={BLACK} /></g>
        </>
      )}
    </g>
  );
}

/** Me, as a cartoon. Feet at y 292, about 300 high. */
export default function Danish({ outfit }: { outfit: Outfit }) {
  const { legs, legsBack } = cloth[outfit];
  return (
    <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <Leg x={92} fill={legsBack} className="step-b" />
      <Leg x={64} fill={legs} className="step-a" />
      <g className="man-top">
        <Arm x={102} outfit={outfit} className="arm-leash" />
        <Torso outfit={outfit} />
        <Head cap={outfit === "robe"} />
        <Arm x={48} outfit={outfit} className="arm-free" />
      </g>
    </g>
  );
}
