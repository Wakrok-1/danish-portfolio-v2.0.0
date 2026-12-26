const FUR = "#2a2838", DARK = "#1c1a28", WHITE = "#fbfaff", PINK = "#f3a6b8", INK = "var(--cat-line)";

function Face() {
  return (
    <>
      <path d="M121 40 L116 12 Q118 7 123 10 L142 26 Z" fill={FUR} />
      <path d="M174 38 L182 12 Q180 7 175 10 L156 26 Z" fill={FUR} />
      <path d="M125 32 L122 18 L134 27 Z M172 31 L176 18 L163 27 Z" fill={PINK} stroke="none" />
      <path d="M148 22 C172 22 186 38 186 56 C186 76 170 88 148 88 C126 88 112 76 112 56 C112 38 126 22 148 22 Z" fill={FUR} />
      <path d="M159 32 C163 46 163 54 176 64 C184 70 178 82 164 85 C150 88 138 82 140 72 C142 62 156 52 159 32 Z" fill={WHITE} stroke="none" />
      <g className="cat-eyes">
        <ellipse cx="142" cy="54" rx="10" ry="11.5" fill="#d9ef5a" strokeWidth="3.5" />
        <ellipse cx="173" cy="54" rx="8.5" ry="11.5" fill="#d9ef5a" strokeWidth="3.5" />
        <ellipse cx="145" cy="54" rx="4.4" ry="8" fill={DARK} stroke="none" />
        <ellipse cx="175" cy="54" rx="4" ry="8" fill={DARK} stroke="none" />
      </g>
      <path d="M156 65 h9 l-4.5 5 Z" fill={PINK} stroke={DARK} strokeWidth="2.5" />
      <path d="M160 71 q-4 7 -10 3 M160 71 q5 7 10 3" fill="none" stroke={DARK} strokeWidth="3" />
    </>
  );
}

/** My tuxedo cat, walking to the right. Feet at y 142. */
export function WalkingCat() {
  const leg = (x: number, step: string, fill: string) => (
    <g className={`cat-leg ${step}`}>
      <path d={`M${x} 102 L${x} 134 Q${x} 142 ${x + 9} 142 L${x + 17} 142 Q${x + 21} 138 ${x + 17} 134 L${x + 16} 102 Z`} fill={fill} />
      <path d={`M${x} 124 L${x} 134 Q${x} 142 ${x + 9} 142 L${x + 17} 142 Q${x + 21} 138 ${x + 17} 134 L${x + 16.5} 124 Z`} fill={WHITE} />
    </g>
  );
  return (
    <g stroke={INK} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <path className="cat-tail" d="M34 88 C8 84 2 58 14 40 Q18 34 24 38 Q28 42 24 48 C18 60 24 70 42 72 Z" fill={FUR} />
      {leg(46, "step-b", DARK)}
      {leg(104, "step-a", DARK)}
      <g className="cat-body">
        <path d="M30 84 C30 62 52 58 78 60 L118 62 C132 66 136 82 130 98 C124 114 104 116 80 116 C48 116 30 110 30 84 Z" fill={FUR} />
        <path d="M114 84 C112 104 116 112 126 104 C136 96 140 90 140 82 Z" fill={WHITE} stroke="none" />
        <path d="M114 80 Q130 96 150 88 L148 79 L118 72 Z" fill="#ff5d73" />
        <Face />
      </g>
      {leg(62, "step-a", FUR)}
      {leg(120, "step-b", FUR)}
    </g>
  );
}

/** The same cat, holding on to my shoulder */
export function ShoulderCat() {
  return (
    <g stroke={INK} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <path className="cat-tail" d="M108 118 C84 128 70 150 80 172 Q86 180 91 172 C88 154 100 142 118 138 Z" fill={FUR} />
      <path d="M112 128 C104 98 122 80 148 80 C174 80 186 100 180 130 Q148 142 112 128 Z" fill={FUR} />
      <path d="M136 84 C132 104 140 124 152 126 C164 122 170 104 164 84 Z" fill={WHITE} stroke="none" />
      <path d="M122 84 Q148 100 176 84 L174 76 L124 76 Z" fill="#ff5d73" />
      <Face />
      <path d="M122 118 Q120 144 130 146 Q142 146 140 122 Z M158 122 Q156 146 168 146 Q178 144 176 118 Z" fill={WHITE} />
    </g>
  );
}
