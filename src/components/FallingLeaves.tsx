import "./fallingLeaves.css";

const COLOURS = ["#a78bfa", "#c4b5fd", "#8b5cf6", "#7c6dd8"];

/** Always the same number for the same leaf, so the server and the browser draw the same picture. */
const mix = (leaf: number, part: number) => {
  const n = Math.sin(leaf * 127.1 + part * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
const between = (low: number, high: number, at: number) => (low + (high - low) * at).toFixed(2);

const leaves = Array.from({ length: 32 }, (_, i) => {
  const at = (part: number) => mix(i + 1, part);
  return {
    colour: COLOURS[i % COLOURS.length],
    style: {
      "--x": `${between(0, 100, at(1))}%`,
      "--rest": `${between(0, 100, at(2))}%`, // where it hangs when the visitor asked for less motion
      "--size": `${between(10, 24, at(3))}px`,
      "--fade": between(0.18, 0.63, at(4)),
      "--fall": `${between(18, 45, at(5))}s`,
      "--start": `-${between(0, 45, at(2))}s`, // they are already on their way
      "--sway": `${between(3, 8, at(6))}s`,
      "--reach": `${between(20, 70, at(7))}px`,
      "--turn": `${between(20, 90, at(8))}s`,
      "--way": i % 2 ? "reverse" : "normal",
      "--angle": `${between(0, 360, at(9))}deg`,
    } as React.CSSProperties,
  };
});

/** Quiet leaves behind the keyboard. No canvas and no JavaScript. */
export default function FallingLeaves() {
  return (
    <div className="leaves pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {leaves.map(({ colour, style }, i) => (
        <span key={i} className="leaf" style={style}>
          <i>
            <svg viewBox="-12 -12 24 24" fill="none" stroke={colour}>
              <path d="M0-12C7.2-6.6 7.2 6.6 0 12-7.2 6.6-7.2-6.6 0-12Z" fill={colour} fillOpacity=".18" strokeOpacity=".38" />
              <path d="M0-9.6V9.6" strokeOpacity=".5" strokeWidth=".7" />
              <path d="M0-1.2Q4.2.6 5.8 4.2M0-1.2Q-4.2.6-5.8 4.2" strokeOpacity=".28" strokeWidth=".5" />
            </svg>
          </i>
        </span>
      ))}
    </div>
  );
}
