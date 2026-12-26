import { cloth, Cuff, Hat, LegDetails, ShoulderBoards, Torso, type Outfit } from "./outfits";

const INK = "var(--duo-line)";
const SKIN = "#d69c6e", SKIN_SHADE = "#b97d52", HAIR = "#1d1a26";

function Leg({ x, fill, outfit, className }: { x: number; fill: string; outfit: Outfit; className: string }) {
  return (
    <g className={`man-leg ${className}`}>
      <path d={`M${x - 14} 186 L${x - 11} 278 L${x + 11} 278 L${x + 14} 186 Z`} fill={fill} />
      <LegDetails x={x} outfit={outfit} />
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
      <path d={outfit === "robe" ? `M${x - 13} 112 Q${x} 98 ${x + 13} 112 L${x + 22} 164 L${x - 22} 164 Z` : `M${x - 12} 112 Q${x} 98 ${x + 12} 112 L${x + 10} 168 L${x - 10} 168 Z`} fill={sleeve} />
      <Cuff x={x} outfit={outfit} />
    </g>
  );
}

function Head({ outfit }: { outfit: Outfit }) {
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
      <Hat outfit={outfit} />
    </g>
  );
}

/** Me, as a cartoon. Feet at y 292, about 300 high. */
export default function Danish({ outfit }: { outfit: Outfit }) {
  const { legs, legsBack } = cloth[outfit];
  return (
    <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <Leg x={92} fill={legsBack} outfit={outfit} className="step-b" />
      <Leg x={64} fill={legs} outfit={outfit} className="step-a" />
      <g className="man-top">
        <Arm x={102} outfit={outfit} className="arm-leash" />
        <Torso outfit={outfit} />
        <Head outfit={outfit} />
        <Arm x={48} outfit={outfit} className="arm-free" />
        {outfit === "officer" && <ShoulderBoards />}
      </g>
    </g>
  );
}
