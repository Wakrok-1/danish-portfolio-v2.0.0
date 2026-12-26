import { loreng } from "./loreng";

/** What I wear at every stop. Uniforms are drawn after my own photos. */
export type Outfit = "cadet" | "officer" | "robe" | "suit";

const SHIRT = "#f4f2fb", BLACK = "#15131d", TIE = "#22202e", NAVY = "#27355e", NAVY_DARK = "#1c2748", DRESS = "#25305a", DRESS_DARK = "#1b2346";
const TEAL = "#2391b0", TEAL_DARK = "#1a7391", SILVER = "#d5e4f0", LIME = "#86ea8c", GOLD = "#ecc75f", SKY = "#6fb6ea", TAPE = "#1a2140";
const LORENG = "url(#loreng)";

export const cloth: Record<Outfit, { sleeve: string; legs: string; legsBack: string }> = {
  cadet: { sleeve: LORENG, legs: LORENG, legsBack: LORENG },
  officer: { sleeve: DRESS, legs: DRESS, legsBack: DRESS_DARK },
  robe: { sleeve: TEAL, legs: "#2b3350", legsBack: "#20273f" },
  suit: { sleeve: NAVY, legs: NAVY, legsBack: NAVY_DARK },
};

/** Goes once into the drawing, then "url(#loreng)" works as a fill */
export function LorengPattern() {
  const { width, height, pixel, base, layers } = loreng;
  return (
    <pattern id="loreng" width={width} height={height} patternUnits="userSpaceOnUse" patternTransform={`scale(${pixel})`} shapeRendering="crispEdges">
      <path d={`M0 0h${width}v${height}h-${width}`} fill={base} />
      {layers.map(({ fill, d }) => <path key={fill} d={d} fill={fill} />)}
    </pattern>
  );
}

function Cadet() {
  return (
    <>
      <path d="M44 106 C52 96 100 96 108 106 L107 204 L45 204 Z" fill={LORENG} />
      <path d="M62 97 L77 120 L93 97 Z" fill={BLACK} />
      <path d="M58 95 L50 107 L64 116 L77 122 L66 98 Z M97 95 L105 107 L91 116 L77 122 L89 98 Z" fill={LORENG} strokeWidth="3" />
      <path d="M80 122 L80 204" fill="none" strokeWidth="2.6" />
      <path d="M56 138 h18 v7 l-9 5 l-9 -5 Z M88 138 h17 v7 l-8.5 5 l-8.5 -5 Z" fill={LORENG} strokeWidth="2.4" />
      <path d="M56 146 v20 h18 v-20 M88 146 v20 h17 v-20" fill="none" strokeWidth="2.2" />
      {/* name tapes */}
      <path d="M59.5 124 h19.5 v9 h-19.5 Z M83 124 h24 v9 h-24 Z" fill={TAPE} stroke="#dfe6f2" strokeWidth="1.3" />
      <g fill="#fff" stroke="none" fontWeight="700" textAnchor="middle" fontFamily="system-ui, sans-serif">
        <text x="69.2" y="130.6" fontSize="5.4" textLength="15" lengthAdjust="spacingAndGlyphs">RAIMI</text>
        <text x="95" y="130.4" fontSize="5" textLength="20" lengthAdjust="spacingAndGlyphs">PSSTUDM</text>
      </g>
      {/* three lines */}
      <path d="M75 135 h12 v27 h-12 Z" fill={TAPE} strokeWidth="2" />
      <path d="M76.4 147 h9.2 M76.4 152 h9.2 M76.4 157 h9.2" fill="none" stroke="#ffc42e" strokeWidth="2.8" strokeLinecap="butt" />
    </>
  );
}

const cords = [{ stroke: "#171c36", width: 8.4 }, { stroke: GOLD, width: 5.4 }, { stroke: "#4aa3a8", width: 1.8, dash: "2.5 4" }];

function Officer() {
  return (
    <>
      <path d="M44 106 C52 96 100 96 108 106 L109 210 Q77 217 43 210 Z" fill={DRESS} />
      <path d="M80 116 L82 213" fill="none" stroke={DRESS_DARK} strokeWidth="2.6" />
      <path d="M88 138 h17 v7 l-8.5 4 l-8.5 -4 Z M52 138 h17 v7 l-8.5 4 l-8.5 -4 Z" fill={DRESS} stroke={DRESS_DARK} strokeWidth="2.4" />
      <path d="M60.5 144 h.1 M96.5 144 h.1" fill="none" stroke={GOLD} strokeWidth="4.6" />
      {/* collar */}
      <path d="M59 92 L77 103 L96 92 L98 105 L78 116 L57 105 Z" fill={DRESS} stroke={GOLD} strokeWidth="2.6" />
      <path d="M77.5 104 L78 116" fill="none" stroke={GOLD} strokeWidth="2.2" />
      <path d="M81 124 h.1 M81 135 h.1 M81 146 h.1 M81 157 h.1 M81 168 h.1 M81 179 h.1 M81 190 h.1" fill="none" stroke={GOLD} strokeWidth="5" />
      {/* badge */}
      <ellipse cx="96.5" cy="126" rx="7.5" ry="5" fill={GOLD} strokeWidth="1.8" />
      <path d="M93.5 122.5 h6 v4 l-3 3 l-3 -3 Z" fill="#1f9e8f" stroke="none" />
      {/* gold cords */}
      {cords.map(({ stroke, width, dash }) => (
        <path key={stroke} d="M52 108 C49 126 50 146 56 153 C64 158 70 142 76 134" fill="none" stroke={stroke} strokeWidth={width} strokeDasharray={dash} />
      ))}
      <path d="M76 134 L75.5 166" fill="none" stroke={GOLD} strokeWidth="2.6" />
      <path d="M75.5 166 L75 178" fill="none" stroke="#f7dd8b" strokeWidth="4.6" />
    </>
  );
}

function Robe() {
  return (
    <>
      <path d="M46 106 C54 96 98 96 106 106 L128 258 Q78 274 22 258 Z" fill={TEAL} />
      <path d="M40 176 L32 256 M112 176 L120 256" fill="none" stroke={TEAL_DARK} strokeWidth="4" />
      <path d="M60 100 L52 206 L77 236 L102 206 L94 100 Z" fill={SILVER} />
      {[120, 146, 172, 198].map((y) => <path key={y} d={`M60 ${y} l5 -6 l5 6 l-5 6 Z M85 ${y} l5 -6 l5 6 l-5 6 Z`} fill={TEAL} stroke="none" />)}
      <path d="M77 128 L77 234" fill="none" stroke={TEAL_DARK} strokeWidth="4" />
      <path d="M62 97 L77 128 L93 97 Z" fill={SHIRT} />
      <path d="M73 102 L82 102 L84 118 L77 126 L71 118 Z" fill={TIE} strokeWidth="2.5" />
      <path d="M47 104 L62 95 L77 130 L93 95 L107 104 L77 156 Z" fill={LIME} />
      <path d="M47 104 L55 99 L62 114 L56 119 Z M107 104 L100 99 L92 114 L98 119 Z" fill={TEAL_DARK} strokeWidth="2.5" />
    </>
  );
}

function Suit() {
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
}

const torsos: Record<Outfit, () => React.ReactNode> = { cadet: Cadet, officer: Officer, robe: Robe, suit: Suit };

export function Torso({ outfit }: { outfit: Outfit }) {
  const Drawing = torsos[outfit];
  return <Drawing />;
}

/** The end of a sleeve. x is the middle of the arm. */
export function Cuff({ x, outfit }: { x: number; outfit: Outfit }) {
  if (outfit === "robe") return <path d={`M${x - 20.5} 153 L${x + 20.5} 153 L${x + 22} 164 L${x - 22} 164 Z`} fill={SILVER} />;
  if (outfit === "officer") return <path d={`M${x - 10} 146 Q${x - 8} 158 ${x + 9} 158`} fill="none" stroke={GOLD} strokeWidth="2.8" />;
  if (outfit === "cadet") return <path d={`M${x - 10.5} 158 L${x + 10.5} 158`} fill="none" strokeWidth="2.4" />;
  return <path d={`M${x - 10.2} 161 L${x + 10.2} 161 L${x + 10} 169 L${x - 10} 169 Z`} fill={SHIRT} />;
}

/** Combat boots for the cadet, a stripe and polished shoes for the officer. x is the middle of the leg. */
export function LegDetails({ x, outfit }: { x: number; outfit: Outfit }) {
  if (outfit === "cadet")
    return (
      <>
        <path d={`M${x - 11.5} 242 L${x + 11.5} 242 L${x + 11.5} 280 L${x - 12.5} 280 Z`} fill={BLACK} stroke="#565b7c" strokeWidth="2.6" />
        <path d={`M${x + 1} 252 l8 3 m0 -3 l-8 3 M${x + 1} 260 l8 3 m0 -3 l-8 3 M${x + 1} 268 l8 3 m0 -3 l-8 3`} fill="none" stroke="#8f93b5" strokeWidth="1.5" />
        <path d={`M${x - 13} 222 Q${x - 18} 240 ${x - 12} 246 Q${x} 250 ${x + 12} 246 Q${x + 18} 240 ${x + 13} 222`} fill={LORENG} strokeWidth="3" />
      </>
    );
  if (outfit === "officer") return <path d={`M${x - 10} 206 L${x - 8} 274`} fill="none" stroke={SKY} strokeWidth="3.4" />;
  return null;
}

/** Second Lieutenant: one gold bar on each shoulder */
export function ShoulderBoards() {
  return (
    <>
      <path d="M35 111 L57 98 L62 105 L40 119 Z M117 111 L98 98 L93 105 L113 119 Z" fill={DRESS_DARK} strokeWidth="2.6" />
      <path d="M38.5 110 L43 117 M114.5 110 L110 117" fill="none" stroke={GOLD} strokeWidth="3.4" />
      <path d="M50 107.5 h.1 M103.5 107.5 h.1" fill="none" stroke={GOLD} strokeWidth="4" />
    </>
  );
}

/** The graduation cap or the songkok of the No. 1 dress. Both uniforms without a hat show my hair. */
export function Hat({ outfit }: { outfit: Outfit }) {
  if (outfit === "robe")
    return (
      <>
        <path d="M42 38 C44 18 108 18 112 38 Q78 26 42 38 Z" fill="#23212f" />
        <path d="M18 16 L78 -6 L138 14 L80 34 Z" fill="#34313f" />
        <g className="man-tassel"><path d="M128 13 L128 42" fill="none" stroke="#c9b27a" strokeWidth="3.6" /><path d="M123 41 L133 41 L135 62 L121 62 Z" fill="#23212f" /></g>
      </>
    );
  if (outfit === "officer")
    return (
      <>
        <path d="M39 40 L46 10 Q77 -4 108 10 L115 40 Q77 24 39 40 Z" fill="#1a1826" />
        <path d="M47.5 11 Q77 -2 106.5 11" fill="none" stroke={SKY} strokeWidth="4.4" />
        <g fill="none" strokeLinecap="butt">
          <path d="M43.5 25 Q77 9 110.5 25" stroke={GOLD} strokeWidth="7.6" />
          <path d="M43.5 25 Q77 9 110.5 25" stroke={SKY} strokeWidth="3.8" />
          <path d="M41 37 Q77 21 113 37" stroke={GOLD} strokeWidth="2.8" />
        </g>
        <g transform="translate(0 4)">
        <ellipse cx="99" cy="15" rx="9" ry="12" fill="#1a1826" strokeWidth="2.2" />
        <path d="M93 13 Q93 24 99 25 Q105 24 105 13 L102 17 L99 14 L96 17 Z" fill={GOLD} stroke="none" />
        <path d="M95.5 11 L95.5 6 L99 8.5 L102.5 6 L102.5 11 Z" fill="#e2483d" stroke={GOLD} strokeWidth="1.4" />
        </g>
      </>
    );
  return null;
}
