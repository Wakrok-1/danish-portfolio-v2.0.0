/** The maths of the wheel. Everything is in the units of its 640 x 640 view box. */
export const SIZE = 640;
export const HUB = 124;
const MIDDLE = SIZE / 2;
const INNER = 142;
const OUTER = 296;
const ART_AT = 212;
const ART_EQUIPPED_AT = 229; // distance of the drawings from the middle
const GAP = 7; // half of the space between two slices
export const ROUND = 16; // slices get round corners from a thick line in the same colour

/** Degrees clockwise from the top, for the middle of slice i */
export const angleOf = (i: number, count: number) => (i * 360) / count;

const point = (radius: number, degrees: number) => {
  const a = ((degrees - 90) * Math.PI) / 180;
  return [MIDDLE + radius * Math.cos(a), MIDDLE + radius * Math.sin(a)];
};
const text = (p: number[]) => p.map((n) => n.toFixed(2)).join(" ");

/** Outline of a slice. The sides stay parallel to their neighbour, like in a real wheel. */
export function slicePath(i: number, count: number) {
  const middle = angleOf(i, count);
  const half = 180 / count;
  const inner = INNER + ROUND / 2;
  const outer = OUTER - ROUND / 2;
  const side = (radius: number) => half - (Math.asin((GAP + ROUND / 2) / radius) * 180) / Math.PI;
  const [a, b] = [side(inner), side(outer)];
  return [
    `M${text(point(inner, middle - a))}`,
    `L${text(point(outer, middle - b))}`,
    `A${outer} ${outer} 0 0 1 ${text(point(outer, middle + b))}`,
    `L${text(point(inner, middle + a))}`,
    `A${inner} ${inner} 0 0 0 ${text(point(inner, middle - a))}Z`,
  ].join("");
}

/** Where the drawing of slice i goes, in percent of the wheel. It moves out with its slice. */
export function artPlace(i: number, count: number, equipped: boolean) {
  const [x, y] = point(equipped ? ART_EQUIPPED_AT : ART_AT, angleOf(i, count));
  return { left: `${((x / SIZE) * 100).toFixed(2)}%`, top: `${((y / SIZE) * 100).toFixed(2)}%` };
}

/** How far slice i moves out when it is equipped */
export function push(i: number, count: number, distance: number) {
  const [x, y] = point(distance, angleOf(i, count));
  return `translate(${(x - MIDDLE).toFixed(2)}px, ${(y - MIDDLE).toFixed(2)}px)`;
}

/** The same direction as `target`, but reached by the shortest turn from `from` */
export const shortestTurn = (from: number, target: number) => from + ((((target - from) % 360) + 540) % 360) - 180;
