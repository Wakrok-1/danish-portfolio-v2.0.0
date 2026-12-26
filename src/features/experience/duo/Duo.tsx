import type { PlaceId } from "../places";
import Danish, { type Outfit } from "./Danish";
import { ShoulderCat, WalkingCat } from "./Tuxedo";
import "./duo.css";

/** walk: a calm walk. drag: the cat runs and pulls me along. jump: I jump, the cat sits on my shoulder. */
type Act = "walk" | "drag" | "jump";

/** One outfit and one act per stop */
const scenes: Record<PlaceId, { outfit: Outfit; act: Act }> = {
  campus: { outfit: "shirt", act: "walk" }, // GAP: cadet loreng with three lines, waits for a photo
  factory: { outfit: "suit", act: "drag" }, // GAP: No. 1 dress with the Lt M badge, waits for a photo
  office: { outfit: "robe", act: "jump" },
  signpost: { outfit: "suit", act: "walk" },
};

const looks: Outfit[] = ["shirt", "suit", "robe"];

interface DuoProps {
  /** Null during the opening: only our shadows, and my clothes keep changing */
  at: PlaceId | null;
  moving: boolean;
  back: boolean;
}

/** Me and my cat. We stay on the screen while the world moves. */
export default function Duo({ at, moving, back }: DuoProps) {
  const { outfit, act } = at ? scenes[at] : { outfit: "shirt" as Outfit, act: "walk" as Act };
  return (
    <div className="duo" data-act={act} data-moving={moving} data-back={back} data-shadow={!at}>
      <svg viewBox="0 0 340 300" overflow="visible" aria-hidden="true" className="block w-full">
        <g className="duo-dust" fill="none" stroke="var(--text-3)" strokeWidth="5" strokeLinecap="round">
          <path d="M22 288 h-20 M30 274 h-14" />
          <path d="M14 262 h-22" />
        </g>
        <g className="man">
          {at ? (
            <g key={outfit} className="man-suit-up"><Danish outfit={outfit} /></g>
          ) : (
            looks.map((look, i) => <g key={look} className="man-look" style={{ animationDelay: `${i * 1.1 - 3.3}s` }}><Danish outfit={look} /></g>)
          )}
          <g className="cat-shoulder"><g transform="translate(-60 14) scale(0.62)"><ShoulderCat /></g></g>
        </g>
        <g className="leash" fill="none" stroke="#ff5d73" strokeWidth="4.5" strokeLinecap="round">
          <path className="leash-walk" d="M153 154 Q200 262 268 246" />
          <path className="leash-drag" d="M144 104 L292 246" />
          <path className="leash-run" d="M180 131 L292 246" />
        </g>
        <g className="cat-ground"><g transform="translate(186 200) scale(0.65)"><WalkingCat /></g></g>
      </svg>
    </div>
  );
}
