import * as THREE from "three";
import type { Kit, Vec3 } from "../material";
import { ball, cylinder, group, ring, slab, stick, tube, tuft } from "../shapes";
import { PAINTED_AT } from "../timing";
import { createBaseCat, type Coat, type EarPose } from "./baseCat";
import type { CatBuilder } from "./types";

/* ---------- the breed: Maine Coon, brown tabby ---------- */
const COAT: Coat = {
  fur: "#6b4a3a", light: "#f3e2c7", paws: "#f3e2c7", ears: "#523528", innerEar: "#e8a08c", eyes: "#f2b632", whiskers: "#fff6e6",
};
const STRIPE = "#3a241c";
const CREAM = "#f3e2c7";

function addMaineCoonFur(kit: Kit, cat: ReturnType<typeof createBaseCat>) {
  // the mane: two layers of chunky tufts around the neck, long in front and lying over the vest
  for (const [count, height, length, radius, color] of [[13, 0.98, 0.46, 0.13, "#d9bd96"], [11, 1.06, 0.36, 0.12, CREAM]] as const) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (count === 11 ? 0.28 : 0);
      const x = Math.sin(a), z = Math.cos(a);
      tuft(kit, cat.body, cat.skin.at(height, a, 0.01), [x, -0.95, z], length * (0.62 + 0.55 * Math.max(0, z)), radius, color, { line: 1.8 });
    }
  }
  // cheeks, ear tips and the M on the forehead
  for (const x of [-1, 1]) {
    tuft(kit, cat.head, [x * 0.45, -0.12, 0.06], [x, -0.42, 0.05], 0.32, 0.13, COAT.fur, { line: 1.8 });
    tuft(kit, cat.head, [x * 0.4, -0.26, 0.08], [x * 0.75, -0.8, 0.05], 0.27, 0.11, "#8a6650", { line: 1.8 });
    tuft(kit, cat.ears[x < 0 ? 0 : 1], [0, 0.29, 0], [x * 0.12, 1, 0], 0.2, 0.035, STRIPE, { line: 1.4 });
    for (const [a, b] of [[[0.05, 0.26, 0.455], [0.1, 0.4, 0.34]], [[0.17, 0.27, 0.42], [0.21, 0.38, 0.32]]] as [Vec3, Vec3][]) {
      stick(kit, cat.head, [a[0] * x, a[1], a[2]], [b[0] * x, b[1], b[2]], 0.022, STRIPE, { line: 0 });
    }
    stick(kit, cat.head, [x * 0.43, 0.02, 0.32], [x * 0.52, 0.06, 0.18], 0.02, STRIPE, { line: 0 });
  }
  // a big fluffy tail with dark bands
  const path: Vec3[] = [[0, 0, 0], [0.42, -0.08, -0.2], [0.86, 0.16, -0.14], [0.98, 0.66, -0.06], [0.78, 1.12, 0]];
  kit.add(cat.tail, tube(path, (t) => 0.09 + 0.15 * Math.sin(Math.min(1, t * 1.08) * Math.PI * 0.72), 34), COAT.fur);
  const curve = new THREE.CatmullRomCurve3(path.map((p) => new THREE.Vector3(...p)));
  tuft(kit, cat.tail, [0.8, 1.08, 0], [-0.32, 1, 0], 0.34, 0.185, STRIPE);
  for (const t of [0.42, 0.6, 0.77]) {
    const band = kit.add(cat.tail, ring(0.09 + 0.15 * Math.sin(t * 1.08 * Math.PI * 0.72) - 0.012, 0.032), STRIPE, { line: 0 });
    band.position.copy(curve.getPointAt(t));
    band.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), curve.getTangentAt(t));
  }
}

/* ---------- the work suit, made from his stack ---------- */
interface SuitPart {
  part: THREE.Group;
  home: THREE.Vector3;
  turn: THREE.Euler;
  /** Where it floats around him while he is being painted */
  hover: THREE.Vector3;
  /** Seconds after the cat was picked */
  at: number;
  /** Clothes that go around him open up on the way in, then close */
  wraps: boolean;
}
const BURST = 0.45; // the suit floats off him in this time
const CLICK = 0.5; // each part takes this long to land
const START = PAINTED_AT; // never dress a cat that is still a sketch
const HAT_LANDS = START + 1.3;
const EARS: EarPose = { x: 0.55, y: 0.22, tilt: 0.8 }; // low and wide, so the hat sits between them

const BLUE = "#2f7fd6", INDIGO = "#4a3f8f", PAPER = "#fff6e6", AMBER = "#ffb02e", GREEN = "#7dffb0";

/** Goes a little past the end, then settles, so parts feel like they click on */
const easeOutBack = (t: number) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

function browserWindow(kit: Kit, parent: THREE.Object3D, width: number, height: number) {
  const top = height / 2;
  kit.add(parent, slab(width, height, 0.08, 0.06), PAPER);
  kit.add(parent, slab(width - 0.06, 0.1, 0.03, 0.035, 0.008), AMBER, { position: [0, top - 0.085, 0.04], line: 0 });
  for (const i of [0, 1, 2]) {
    kit.add(parent, ball(0.018, 10), "#ffffff", { position: [-width / 2 + 0.09 + i * 0.055, top - 0.085, 0.062], line: 0, glow: 1 });
  }
}

function createSuit(kit: Kit, cat: ReturnType<typeof createBaseCat>, leftPaw: Vec3, rightPaw: Vec3) {
  const { skin } = cat;
  const parts: SuitPart[] = [];
  const part = (parent: THREE.Object3D, at: number, home: Vec3, hover: Vec3, options: { turn?: Vec3; wraps?: boolean } = {}) => {
    const made = group(parent, home, options.turn);
    parts.push({ part: made, home: made.position.clone(), turn: made.rotation.clone(), hover: new THREE.Vector3(...hover), at: START + at, wraps: !!options.wraps });
    return made;
  };
  const arms = [-1, 1].map((x, i) => ({
    x,
    shoulder: new THREE.Vector3(...cat.shoulders[i]),
    elbow: new THREE.Vector3(...cat.elbows[i]),
    paw: new THREE.Vector3(...(i ? rightPaw : leftPaw)),
  }));

  // 1. boots: two small databases, low enough to show his legs
  for (const [i, x] of [-1, 1].entries()) {
    const [footX, , footZ] = cat.feet[i];
    const boot = part(cat.body, i * 0.1, [footX, 0.12, footZ + 0.03], [x * 1.12, 0.2, 0.75]);
    for (const y of [-0.06, 0.06]) {
      kit.add(boot, cylinder(0.205, 0.205, 0.11, 32), BLUE, { position: [0, y, 0], scale: [1, 1, 1.32], gloss: 0.4 });
      kit.add(boot, ball(0.022, 10), GREEN, { position: [0.08, y, 0.25], line: 0, glow: 1 });
      kit.add(boot, slab(0.1, 0.02, 0.02, 0.01, 0.005), "#a9dcff", { position: [-0.03, y, 0.268], line: 0, glow: 0.6 });
    }
  }

  // 2. jacket: short and open, so his belly shows. < on one side, > on the other
  const open = 0.62;
  const jacket = part(cat.body, 0.25, [0, 0, 0], [-1.45, 0.95, 0.3], { wraps: true });
  kit.add(jacket, skin.wrap(0.4, 0.8, 0.045, open), INDIGO, { twoSided: true });
  kit.add(jacket, skin.wrap(0.38, 0.45, 0.062, open), AMBER, { twoSided: true });
  for (const x of [-1, 1]) {
    kit.add(jacket, tube([0.39, 0.52, 0.66, 0.8].map((y) => skin.at(y, x * open, 0.03)), 0.036, 16), AMBER);
    const tag = (y: number, angle: number) => skin.at(y, x * angle, 0.056);
    stick(kit, jacket, tag(0.67, 0.86), tag(0.585, 1.02), 0.019, PAPER, { line: 0, glow: 0.8 });
    stick(kit, jacket, tag(0.585, 1.02), tag(0.5, 0.86), 0.019, PAPER, { line: 0, glow: 0.8 });
  }

  // 3. backpack: the server
  const pack = part(cat.body, 0.5, [0, 0.66, -(skin.radius(0.6) * 0.9 + 0.2)], [1.5, 1.3, 0.3]);
  kit.add(pack, slab(1.5, 0.66, 0.3, 0.1), "#5d50ab");
  for (const x of [-1, 1]) {
    for (const y of [0.18, 0.02, -0.14]) kit.add(pack, ball(0.036, 12), y === 0.02 ? "#ffd166" : GREEN, { position: [x * 0.67, y, 0.15], line: 0, glow: 1 });
    kit.add(pack, cylinder(0.055, 0.07, 0.36, 18), "#c9d3e6", { position: [x * 0.56, 0.46, -0.02], gloss: 0.5 });
  }

  // 4. gloves and cuffs, lined up with each arm
  const up = new THREE.Vector3(0, 1, 0);
  for (const { x, elbow, paw } of arms) {
    const glove = part(cat.body, 0.72, [paw.x, paw.y, paw.z], [x * 1.4, 0.62, 0.7]);
    kit.add(glove, ball(0.172), "#5d50ab");
    const back = elbow.clone().sub(paw).normalize();
    const turn = new THREE.Quaternion().setFromUnitVectors(up, back);
    const cuff = kit.add(glove, cylinder(0.17, 0.15, 0.14, 26), INDIGO);
    const rim = kit.add(glove, cylinder(0.182, 0.182, 0.05, 26), AMBER);
    cuff.position.copy(back).multiplyScalar(0.17);
    rim.position.copy(back).multiplyScalar(0.25);
    cuff.quaternion.copy(turn);
    rim.quaternion.copy(turn);
  }

  // 5. shoulder guards: a cap around each upper arm, with a browser window on it
  for (const { x, shoulder, elbow } of arms) {
    const spot = shoulder.clone().lerp(elbow, 0.5);
    const guard = part(cat.body, 0.86 + (x > 0 ? 0.08 : 0), [spot.x, spot.y, spot.z], [x * 1.15, 1.95, 0.4]);
    kit.add(guard, ball(0.165), INDIGO, { scale: [1, 1.05, 1] });
    const plate = group(guard, [x * 0.12, 0.09, 0.13], [-0.35, x * 0.6, -x * 0.35]);
    browserWindow(kit, plate, 0.36, 0.28);
    kit.add(plate, slab(0.11, 0.08, 0.02, 0.02, 0.006), "#4fb8ff", { position: [-0.075, -0.055, 0.045], line: 0 });
    for (const y of [-0.03, -0.08]) kit.add(plate, slab(0.12, 0.025, 0.02, 0.01, 0.005), "#b8a9e8", { position: [0.08, y, 0.045], line: 0 });
  }

  // 6. the wrench, held inside the glove
  const wrench = part(cat.body, 0.95, [rightPaw[0], rightPaw[1], rightPaw[2] + 0.02], [1.65, 1.85, 0.5], { turn: [0, 0, -0.28] });
  kit.add(wrench, slab(0.12, 0.8, 0.09, 0.05), "#c9d3e6", { position: [0, 0.16, 0], gloss: 0.6 });
  const jaw = new THREE.Shape();
  jaw.absarc(0, 0, 0.2, Math.PI * 0.5 + 0.55, Math.PI * 2.5 - 0.55, false);
  jaw.lineTo(0.07, 0);
  jaw.lineTo(-0.07, 0);
  kit.add(wrench, new THREE.ExtrudeGeometry(jaw, { depth: 0.07, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 20 }), "#c9d3e6", { position: [0, 0.66, -0.035], gloss: 0.6 });

  // 7. a small hard hat, lands last, on top of his head and clear of his ears
  const hat = part(cat.head, HAT_LANDS - START - CLICK * 0.6, [0, 0.375, 0], [0, 1.05, 0.1]);
  kit.add(hat, new THREE.SphereGeometry(1, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), AMBER, { scale: [0.345, 0.3, 0.36], gloss: 0.7, twoSided: true });
  kit.add(hat, cylinder(0.36, 0.37, 0.045, 44), AMBER, { scale: [1, 1, 1.04] });
  kit.add(hat, cylinder(0.33, 0.33, 0.035, 40), "#ffc65c", { position: [0, -0.005, 0.15], scale: [0.95, 1, 1] });
  kit.add(hat, tube([[0, 0.04, 0.36], [0, 0.2, 0.26], [0, 0.305, 0], [0, 0.2, -0.26], [0, 0.04, -0.36]], 0.04), "#ffd37a");

  /** `since` is the time since he was picked. Not picked means Infinity, and the suit is simply on. */
  return (time: number, since: number) => {
    parts.forEach(({ part: piece, home, turn, hover, at, wraps }, i) => {
      const landing = clamp((since - at) / CLICK);
      const on = landing > 0 ? easeOutBack(landing) : (1 - clamp(since / BURST)) ** 3;
      const off = 1 - on;
      piece.position.lerpVectors(home, hover, off);
      piece.position.y += Math.sin(time * 2.2 + i * 1.3) * 0.045 * clamp(off); // floats while it waits
      piece.rotation.set(turn.x, turn.y + off * Math.PI * 2, turn.z); // one full turn on the way
      const middle = landing > 0 && landing < 1 ? Math.sin(landing * Math.PI) : 0;
      piece.scale.setScalar(1 - 0.32 * clamp(off) + middle * (wraps ? 0.5 : 0.1));
    });
  };
}

export const createBuilder: CatBuilder = (kit, accent) => {
  const leftPaw: Vec3 = [-0.76, 0.62, 0.48];
  const rightPaw: Vec3 = [0.8, 0.96, 0.42];
  const cat = createBaseCat(kit, { coat: COAT, collar: accent, leftPaw, rightPaw, earSize: 1.14, earPose: EARS, tail: false, muzzle: 1.04, girth: 1.38 });
  cat.head.scale.setScalar(1.06);
  addMaineCoonFur(kit, cat);
  const wear = createSuit(kit, cat, leftPaw, rightPaw);

  return {
    ...cat,
    tick(time, since) {
      wear(time, since);
      // he ducks a little when the hat lands
      const bump = clamp((since - HAT_LANDS) / 0.4);
      cat.head.position.y = 1.46 - (bump > 0 && bump < 1 ? Math.sin(bump * Math.PI) * 0.09 : 0);
      cat.root.rotation.z = Math.sin(time * 0.8) * 0.01;
    },
  };
};
