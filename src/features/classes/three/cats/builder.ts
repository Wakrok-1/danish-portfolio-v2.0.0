import * as THREE from "three";
import type { Kit, Vec3 } from "../material";
import { ball, cylinder, group, ring, slab, stick, tube, tuft } from "../shapes";
import { PAINTED_AT } from "../timing";
import { createBaseCat, EAR_DEPTH, earHole, HAT_EARS, onBody, wrap, type Coat } from "./baseCat";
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
      tuft(kit, cat.body, [x * 0.27, height, z * 0.25 + 0.02], [x, -0.95, z], length * (0.62 + 0.55 * Math.max(0, z)), radius, color, { line: 1.8 });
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
  /** Where it flies in from, and how much it spins on the way */
  away: THREE.Vector3;
  spin: THREE.Vector3;
  /** Seconds after the cat was picked */
  at: number;
}
const BURST = 0.4; // the suit flies apart in this time
const CLICK = 0.5; // each part takes this long to land
const START = PAINTED_AT; // never dress a cat that is still a sketch
const HAT_LANDS = START + 1.45;
const EAR_SIZE = 1.14;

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
  const parts: SuitPart[] = [];
  const part = (parent: THREE.Object3D, at: number, home: Vec3, away: Vec3, spin: Vec3, turn: Vec3 = [0, 0, 0]) => {
    const made = group(parent, home, turn);
    parts.push({ part: made, home: made.position.clone(), turn: made.rotation.clone(), away: new THREE.Vector3(...away), spin: new THREE.Vector3(...spin), at: START + at });
    return made;
  };
  const arms = [
    { x: -1, elbow: new THREE.Vector3(...cat.elbows[0]), paw: new THREE.Vector3(...leftPaw) },
    { x: 1, elbow: new THREE.Vector3(...cat.elbows[1]), paw: new THREE.Vector3(...rightPaw) },
  ];

  // 1. boots: each is a database, big enough to hold the whole paw
  for (const x of [-1, 1]) {
    const boot = part(cat.body, x > 0 ? 0.1 : 0, [x * 0.29, 0.13, 0.33], [x * 1.1, 0.25, 0.7], [0, x * 4, 0]);
    for (const y of [-0.066, 0.066]) {
      kit.add(boot, cylinder(0.23, 0.23, 0.12, 36), BLUE, { position: [0, y, 0], scale: [1, 1, 1.4], gloss: 0.4 });
      kit.add(boot, ball(0.024, 10), GREEN, { position: [0.09, y, 0.3], line: 0, glow: 1 });
      kit.add(boot, slab(0.12, 0.022, 0.02, 0.01, 0.005), "#a9dcff", { position: [-0.03, y, 0.32], line: 0, glow: 0.6 });
    }
  }

  // 2. vest: wraps around the body, code tag on the chest
  const vest = part(cat.body, 0.28, [0, 0, 0], [0, -1.2, 0.5], [0, 5, 0]);
  kit.add(vest, wrap(0.2, 0.76, 0.045), INDIGO);
  kit.add(vest, wrap(0.17, 0.25, 0.062), AMBER);
  const sign = (from: [number, number], to: [number, number], color: string) =>
    stick(kit, vest, onBody(from[1], from[0], 0.055), onBody(to[1], to[0], 0.055), 0.019, color, { line: 0, glow: 0.8 });
  for (const x of [-1, 1]) {
    sign([x * 0.2, 0.52], [x * 0.42, 0.42], PAPER);
    sign([x * 0.42, 0.42], [x * 0.2, 0.32], PAPER);
  }
  sign([-0.06, 0.32], [0.06, 0.52], AMBER);

  // 3. backpack: the server, resting on the vest with straps over it
  const pack = part(cat.body, 0.55, [0, 0.62, -0.62], [0, 0.6, -1.4], [3, 0, 0]);
  kit.add(pack, slab(1.24, 0.66, 0.3, 0.1), "#5d50ab");
  for (const x of [-1, 1]) {
    for (const y of [0.18, 0.02, -0.14]) kit.add(pack, ball(0.036, 12), y === 0.02 ? "#ffd166" : GREEN, { position: [x * 0.55, y, 0.15], line: 0, glow: 1 });
    kit.add(pack, cylinder(0.055, 0.07, 0.36, 18), "#c9d3e6", { position: [x * 0.46, 0.46, -0.02], gloss: 0.5 });
  }
  const straps = part(cat.body, 0.7, [0, 0, 0], [0, 0.2, 1.3], [0, 0, 0]);
  for (const x of [-1, 1]) {
    const path = [0.24, 0.4, 0.56, 0.72].map((y) => onBody(y, x * 0.78, 0.05));
    kit.add(straps, tube(path, 0.032, 16), AMBER);
  }

  // 4. gloves and cuffs, lined up with each arm
  const up = new THREE.Vector3(0, 1, 0);
  for (const { x, elbow, paw } of arms) {
    const glove = part(cat.body, 0.86, [paw.x, paw.y, paw.z], [x * 1.2, -0.2, 0.9], [4, 0, 0]);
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
  for (const { x, elbow } of arms) {
    const shoulder = new THREE.Vector3(x * 0.27, 0.86, 0.12);
    const spot = shoulder.clone().lerp(elbow, 0.62);
    const guard = part(cat.body, 0.98 + (x > 0 ? 0.08 : 0), [spot.x, spot.y, spot.z], [x * 1.3, 0.8, 0.3], [0, x * 5, x * 2]);
    kit.add(guard, ball(0.165), INDIGO, { scale: [1, 1.05, 1] });
    const plate = group(guard, [x * 0.12, 0.09, 0.13], [-0.35, x * 0.6, -x * 0.35]);
    browserWindow(kit, plate, 0.36, 0.28);
    kit.add(plate, slab(0.11, 0.08, 0.02, 0.02, 0.006), "#4fb8ff", { position: [-0.075, -0.055, 0.045], line: 0 });
    for (const y of [-0.03, -0.08]) kit.add(plate, slab(0.12, 0.025, 0.02, 0.01, 0.005), "#b8a9e8", { position: [0.08, y, 0.045], line: 0 });
  }

  // 6. the wrench, held inside the glove
  const wrench = part(cat.body, 1.08, [rightPaw[0], rightPaw[1], rightPaw[2] + 0.02], [1.1, 1.0, 0.6], [0, 0, -7], [0, 0, -0.28]);
  kit.add(wrench, slab(0.12, 0.8, 0.09, 0.05), "#c9d3e6", { position: [0, 0.16, 0], gloss: 0.6 });
  const jaw = new THREE.Shape();
  jaw.absarc(0, 0, 0.2, Math.PI * 0.5 + 0.55, Math.PI * 2.5 - 0.55, false);
  jaw.lineTo(0.07, 0);
  jaw.lineTo(-0.07, 0);
  kit.add(wrench, new THREE.ExtrudeGeometry(jaw, { depth: 0.07, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 20 }), "#c9d3e6", { position: [0, 0.66, -0.035], gloss: 0.6 });

  // 7. the hard hat lands last: bigger than his head, with holes for the ears
  const hat = part(cat.head, HAT_LANDS - START - CLICK * 0.6, [0, 0.2, 0], [0, 1.6, 0.2], [0, 6, 0]);
  kit.add(hat, new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), AMBER, { scale: [0.56, 0.39, 0.52], gloss: 0.7, twoSided: true });
  kit.add(hat, ring(1, 0.055), AMBER, { rotation: [Math.PI / 2, 0, 0], scale: [0.56, 0.52, 0.5] });
  kit.add(hat, cylinder(0.5, 0.5, 0.035, 40), "#ffc65c", { position: [0, -0.005, 0.2], scale: [0.86, 1, 1] });
  kit.add(hat, tube([[0, 0.05, 0.52], [0, 0.27, 0.38], [0, 0.4, 0], [0, 0.27, -0.38], [0, 0.05, -0.52]], 0.05), "#ffd37a");
  for (const x of [-1, 1]) {
    kit.add(hat, earHole(), "#ffc65c", {
      position: [x * HAT_EARS.x, HAT_EARS.y - 0.2, 0],
      rotation: [0, 0, -x * HAT_EARS.tilt],
      scale: [EAR_SIZE, EAR_SIZE, EAR_SIZE * (EAR_DEPTH + 0.04)],
    });
  }

  /** `since` is the time since he was picked. Not picked means Infinity, and the suit is simply on. */
  return (since: number) => {
    for (const { part: piece, home, turn, away, spin, at } of parts) {
      const apart = clamp(since / BURST);
      const landing = clamp((since - at) / CLICK);
      const on = landing > 0 ? easeOutBack(landing) : (1 - apart) ** 3;
      // out of sight between flying off and flying back in
      piece.visible = landing > 0 || apart < 1;
      const off = 1 - on;
      piece.position.copy(home).addScaledVector(away, off);
      piece.rotation.set(turn.x + spin.x * off, turn.y + spin.y * off, turn.z + spin.z * off);
      // small while away, and a quick pop when it clicks on
      const pop = landing > 0.55 && landing < 1 ? Math.sin(((landing - 0.55) / 0.45) * Math.PI) * 0.12 : 0;
      piece.scale.setScalar(Math.max(0.001, 0.55 + 0.45 * clamp(on) + pop));
    }
  };
}

export const createBuilder: CatBuilder = (kit, accent) => {
  const leftPaw: Vec3 = [-0.56, 0.66, 0.42];
  const rightPaw: Vec3 = [0.6, 0.98, 0.36];
  const cat = createBaseCat(kit, { coat: COAT, collar: accent, leftPaw, rightPaw, earSize: EAR_SIZE, earPose: HAT_EARS, tail: false, muzzle: 1.04 });
  addMaineCoonFur(kit, cat);
  const wear = createSuit(kit, cat, leftPaw, rightPaw);

  return {
    ...cat,
    tick(time, since) {
      wear(since);
      // he ducks a little when the hat lands
      const bump = clamp((since - HAT_LANDS) / 0.4);
      cat.head.position.y = 1.46 - (bump > 0 && bump < 1 ? Math.sin(bump * Math.PI) * 0.09 : 0);
      cat.root.rotation.z = Math.sin(time * 0.8) * 0.01;
    },
  };
};
