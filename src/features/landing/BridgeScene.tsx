/** Penang Bridge drawn in SVG. All colours are tokens, so the theme turns night into morning. */
const TOWERS = [600, 884];
const round = (n: number) => Math.round(n * 10) / 10;
/** Height of the road at x: a gentle arch across the 1440 wide drawing. */
const deckY = (x: number) => round(728 - 22 * Math.sin((Math.PI * x) / 1440));

const stars = Array.from({ length: 70 }, (_, i) => ({
  x: (i * 379) % 1440,
  y: (i * i * 37) % 560,
  r: i % 5 ? 1 : 1.8,
  opacity: round(0.35 + (i % 4) * 0.18),
}));
const piers = Array.from({ length: 25 }, (_, i) => i * 60).filter((x) => x < 590 || x > 894);
const lamps = Array.from({ length: 36 }, (_, i) => i * 40 + 20);

function Tower({ x }: { x: number }) {
  return (
    <>
      <path strokeWidth="6" d={`M${x - 7} 760V580M${x + 7} 760V580M${x - 7} 610h14M${x - 7} 660h14`} />
      {[1, 2, 3, 4, 5, 6].flatMap((k) =>
        [-1, 1].map((side) => {
          const end = x + side * k * 22;
          return <path key={`${k}${side}`} strokeWidth="1.5" d={`M${x + side * 7} ${582 + k * 7}L${end} ${deckY(end)}`} />;
        }),
      )}
    </>
  );
}

export default function BridgeScene() {
  return (
    <svg
      id="bridge-scene"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--sky-1)" />
          <stop offset=".5" stopColor="var(--sky-2)" />
          <stop offset=".82" stopColor="var(--sky-3)" />
        </linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#sky)" />
      <g fill="#fff" style={{ opacity: "var(--stars)" }}>
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={s.opacity} />
        ))}
      </g>
      <circle id="moon" cx="742" cy="560" r="92" fill="var(--disc)" />

      {/* Hills, then sea */}
      <path fill="var(--hill-far)" d="M0 690C120 640 190 600 300 622S470 676 560 684s150-14 240-6 170-70 290-82 220 60 350 34V760H0Z" />
      <path fill="var(--hill-mid)" d="M0 712C90 676 170 668 260 690s170 22 260 22H1000c90-4 150-46 250-48s130 26 190 16V770H0Z" />
      <rect y="708" width="1440" height="200" fill="var(--sea)" />
      <path
        stroke="var(--glint)" strokeWidth="3" strokeLinecap="round" opacity=".75"
        d="M676 742H808M700 758H770M716 774H790M120 752H190M1080 756H1160"
      />

      <g stroke="var(--bridge)" fill="none">
        <path strokeWidth="6" d="M0 728Q720 684 1440 728" />
        {piers.map((x) => <path key={x} strokeWidth="4" d={`M${x} ${deckY(x)}V752`} />)}
        {TOWERS.map((x) => <Tower key={x} x={x} />)}
      </g>
      <g fill="var(--lamp)">
        {lamps.map((x) => <circle key={x} cx={x} cy={deckY(x) - 7} r="2.2" />)}
      </g>

      {/* Shore and the cat */}
      <path fill="var(--bg)" d="M0 792C200 754 420 762 640 782S1120 812 1440 766V900H0Z" />
      <g transform="translate(1010 716)" fill="var(--bg)">
        <path d="M8 80C2 50 8 34 20 26L18 4 28 13H40L50 4 48 27C62 36 66 56 62 84Z" />
        <path className="cat-tail" d="M56 82C84 84 92 62 82 44" fill="none" stroke="var(--bg)" strokeWidth="7" strokeLinecap="round" />
      </g>
    </svg>
  );
}
