import type { PlaceId } from "./places";

const FUR = "#39315c", LIGHT = "#4a4076", INK = "var(--cat-line)", PUPIL = "#130b2b", PINK = "#f3a6b8";

/** One hat per stop. All are drawn, only the right one is shown. */
const hats: Record<PlaceId, React.ReactNode> = {
  campus: (
    <>
      <path d="M126 24 L126 36 Q146 46 166 36 L166 24 Z" fill="#2b2f52" />
      <path d="M112 20 L146 6 L180 20 L146 34 Z" fill="#3a4070" />
      <path d="M146 20 L176 24 L176 40" fill="none" stroke="#ffd166" strokeWidth="4" />
    </>
  ),
  factory: (
    <>
      <path d="M120 34 C120 10 134 2 147 2 C160 2 174 10 174 34 Z" fill="#ffc92e" />
      <path d="M112 34 Q148 26 186 34 Q186 41 178 41 L118 41 Q112 41 112 34 Z" fill="#ffdc6e" />
      <path d="M147 3 L147 30" fill="none" />
    </>
  ),
  office: (
    <>
      <path d="M116 56 C112 8 180 8 178 56" fill="none" stroke="#1fb97f" strokeWidth="8" />
      <path d="M108 48 Q108 42 116 42 L122 42 L122 70 L116 70 Q108 70 108 62 Z" fill="#8be6c0" />
    </>
  ),
  signpost: (
    <>
      <path d="M108 34 Q146 18 188 34 Q192 40 184 42 Q146 32 112 42 Q104 40 108 34 Z" fill="#c98b5a" />
      <path d="M124 32 C122 6 138 10 147 14 C156 10 174 6 170 32 Q146 24 124 32 Z" fill="#e0a673" />
    </>
  ),
};

/** Walks to the right. The legs move while the page scrolls. */
export default function WalkingCat({ at }: { at: PlaceId }) {
  const leg = (x: number, className: string, fill: string) => <path className={className} d={`M${x} 104 L${x} 134 Q${x} 142 ${x + 9} 142 L${x + 17} 142 Q${x + 21} 138 ${x + 17} 134 L${x + 16} 104 Z`} fill={fill} />;
  return (
    <svg viewBox="0 0 200 146" overflow="visible" aria-hidden="true" className="block w-full" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
      <path className="walk-tail" d="M34 88 C8 84 2 58 14 40 Q18 34 24 38 Q28 42 24 48 C18 60 24 70 42 72 Z" fill={FUR} />
      {leg(46, "walk-leg walk-b", "#2a2347")}
      {leg(104, "walk-leg walk-a", "#2a2347")}
      <g className="walk-body">
        <path d="M30 84 C30 62 52 58 78 60 L118 62 C132 66 136 82 130 98 C124 114 104 116 80 116 C48 116 30 110 30 84 Z" fill={FUR} />
        <path d="M58 60 L62 74 M74 60 L77 76 M90 61 L92 74" fill="none" stroke="#2a2347" strokeWidth="5" />
        <path d="M116 82 Q130 96 148 88 L146 80 L118 74 Z" fill="#a78bfa" />
        <path d="M121 40 L116 12 Q118 7 123 10 L142 26 Z" fill={FUR} />
        <path d="M174 38 L182 12 Q180 7 175 10 L156 26 Z" fill={FUR} />
        <path d="M125 32 L122 18 L134 27 Z M172 31 L176 18 L163 27 Z" fill={PINK} stroke="none" />
        <path d="M148 22 C172 22 186 38 186 56 C186 76 170 88 148 88 C126 88 112 76 112 56 C112 38 126 22 148 22 Z" fill={FUR} />
        <path d="M168 60 C180 60 185 66 182 74 C178 82 164 84 158 78 C152 70 158 60 168 60 Z" fill={LIGHT} stroke="none" />
        <g className="walk-eyes">
          <ellipse cx="142" cy="54" rx="10" ry="11.5" fill="#b6f25c" strokeWidth="3.5" />
          <ellipse cx="172" cy="54" rx="8.5" ry="11.5" fill="#b6f25c" strokeWidth="3.5" />
          <ellipse cx="145" cy="54" rx="4.4" ry="8" fill={PUPIL} stroke="none" />
          <ellipse cx="174" cy="54" rx="4" ry="8" fill={PUPIL} stroke="none" />
        </g>
        <path d="M161 65 h9 l-4.5 5 Z" fill={PINK} strokeWidth="2.5" />
        <path d="M165 71 q-4 7 -10 3 M165 71 q5 7 10 3" fill="none" strokeWidth="3" />
        {(Object.keys(hats) as PlaceId[]).map((id) => (
          <g key={id} className="walk-hat" data-on={id === at}>{hats[id]}</g>
        ))}
      </g>
      {leg(62, "walk-leg walk-a", FUR)}
      {leg(120, "walk-leg walk-b", FUR)}
    </svg>
  );
}
