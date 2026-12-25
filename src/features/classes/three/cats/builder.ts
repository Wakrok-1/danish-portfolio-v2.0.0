import * as THREE from "three";
import type { Kit, Vec3 } from "../material";
import { ball, cylinder, group, lathe, ring, slab, stick, tube, tuft } from "../shapes";
import { createBaseCat, type Coat } from "./baseCat";
import type { CatBuilder } from "./types";

/* ---------- the breed: Maine Coon, brown tabby ---------- */
const COAT: Coat = {
  fur: "#6b4a3a", light: "#f3e2c7", paws: "#f3e2c7", ears: "#523528", innerEar: "#e8a08c", eyes: "#f2b632", whiskers: "#fff6e6",
};
const STRIPE = "#3a241c";
const CREAM = "#f3e2c7";

function addMaineCoonFur(kit: Kit, cat: ReturnType<typeof createBaseCat>) {
  // the mane: two layers of chunky tufts around the neck
  for (const [count, height, length, radius, color] of [[13, 0.98, 0.46, 0.13, "#d9bd96"], [11, 1.06, 0.36, 0.12, CREAM]] as const) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (count === 11 ? 0.28 : 0);
      const x = Math.sin(a), z = Math.cos(a);
      tuft(kit, cat.body, [x * 0.24, height, z * 0.2 + 0.02], [x * 0.85, -1.05, z * 0.8], length * (1 + 0.22 * Math.max(0, z)), radius, color, { line: 1.8 });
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
const HAT_LANDS = 2.3;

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

function createSuit(kit: Kit, cat: ReturnType<typeof createBaseCat>, wrenchPaw: Vec3, freePaw: Vec3) {
  const parts: SuitPart[] = [];
  const part = (parent: THREE.Object3D, at: number, home: Vec3, away: Vec3, spin: Vec3, turn: Vec3 = [0, 0, 0]) => {
    const made = group(parent, home, turn);
    parts.push({ part: made, home: made.position.clone(), turn: made.rotation.clone(), away: new THREE.Vector3(...away), spin: new THREE.Vector3(...spin), at });
    return made;
  };

  // 1. boots: two databases
  for (const x of [-1, 1]) {
    const boot = part(cat.body, 0.95 + (x > 0 ? 0.12 : 0), [x * 0.29, 0.13, 0.24], [x * 1.1, 0.25, 0.7], [0, x * 4, 0]);
    for (const y of [-0.05, 0.075]) kit.add(boot, cylinder(0.235, 0.235, 0.1, 30), BLUE, { position: [0, y, 0], gloss: 0.4 });
    kit.add(boot, ball(0.026, 10), GREEN, { position: [0, 0.075, 0.232], line: 0, glow: 1 });
  }

  // 2. backpack: the server
  const pack = part(cat.body, 1.25, [0, 0.7, -0.44], [0, 1.1, -1.2], [3, 0, 0]);
  kit.add(pack, slab(1.3, 0.66, 0.32, 0.1), INDIGO);
  for (const x of [-1, 1]) {
    for (const y of [0.16, 0, -0.16]) kit.add(pack, ball(0.036, 12), y === 0 ? "#ffd166" : GREEN, { position: [x * 0.58, y, 0.15], line: 0, glow: 1 });
    kit.add(pack, cylinder(0.055, 0.07, 0.4, 18), "#c9d3e6", { position: [x * 0.48, 0.44, -0.04], gloss: 0.5 });
  }

  // 3. chest plate with a code tag on it
  const chest = part(cat.body, 1.5, [0, 0.47, 0.4], [0, -0.3, 1.5], [0, 5, 0], [-0.12, 0, 0]);
  kit.add(chest, slab(0.56, 0.42, 0.13, 0.12, 0.04), INDIGO);
  for (const x of [-1, 1]) {
    stick(kit, chest, [x * 0.1, 0.085, 0.08], [x * 0.19, 0, 0.08], 0.017, PAPER, { line: 0, glow: 0.8 });
    stick(kit, chest, [x * 0.19, 0, 0.08], [x * 0.1, -0.085, 0.08], 0.017, PAPER, { line: 0, glow: 0.8 });
  }
  stick(kit, chest, [-0.03, -0.09, 0.08], [0.03, 0.09, 0.08], 0.017, AMBER, { line: 0, glow: 0.8 });

  // 4. shoulders: two browser windows
  for (const x of [-1, 1]) {
    const shoulder = part(cat.body, 1.72 + (x > 0 ? 0.12 : 0), [x * 0.59, 0.98, 0.14], [x * 1.4, 0.9, 0.3], [0, x * 5, x * 2], [-0.35, x * 0.5, -x * 0.42]);
    browserWindow(kit, shoulder, 0.42, 0.34);
    kit.add(shoulder, slab(0.13, 0.1, 0.02, 0.02, 0.006), "#4fb8ff", { position: [-0.09, -0.06, 0.045], line: 0 });
    for (const y of [-0.03, -0.09]) kit.add(shoulder, slab(0.14, 0.03, 0.02, 0.012, 0.005), "#b8a9e8", { position: [0.09, y, 0.045], line: 0 });
  }

  // 5. cuffs
  for (const [x, paw] of [[-1, freePaw], [1, wrenchPaw]] as [number, Vec3][]) {
    const cuff = part(cat.body, 1.95, [paw[0] - x * 0.07, paw[1] - 0.05, paw[2] - 0.05], [x * 1.2, -0.2, 0.9], [4, 0, 0], [0.5, 0, -x * 0.9]);
    kit.add(cuff, cylinder(0.155, 0.17, 0.15, 24), INDIGO);
    kit.add(cuff, ring(0.165, 0.02), AMBER, { rotation: [Math.PI / 2, 0, 0], line: 0, glow: 0.7 });
  }

  // 6. the wrench jumps into his paw
  const wrench = part(cat.body, 2.05, [wrenchPaw[0] + 0.02, wrenchPaw[1] + 0.02, wrenchPaw[2] + 0.08], [1.1, 1.0, 0.6], [0, 0, -7], [0, 0, -0.28]);
  kit.add(wrench, slab(0.12, 0.8, 0.09, 0.05), "#c9d3e6", { position: [0, 0.12, 0], gloss: 0.6 });
  const jaw = new THREE.Shape();
  jaw.absarc(0, 0, 0.2, Math.PI * 0.5 + 0.55, Math.PI * 2.5 - 0.55, false);
  jaw.lineTo(0.07, 0);
  jaw.lineTo(-0.07, 0);
  kit.add(wrench, new THREE.ExtrudeGeometry(jaw, { depth: 0.07, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 20 }), "#c9d3e6", { position: [0, 0.62, -0.035], gloss: 0.6 });

  // 7. the hard hat lands last
  const hat = part(cat.head, HAT_LANDS - CLICK * 0.6, [0, 0.3, 0.02], [0, 1.6, 0.2], [0, 6, 0], [-0.1, 0, 0]);
  kit.add(hat, new THREE.SphereGeometry(0.4, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), AMBER, { scale: [1, 0.92, 1.08], gloss: 0.7, twoSided: true });
  kit.add(hat, cylinder(0.47, 0.49, 0.05, 48), AMBER, { position: [0, 0, 0.05], scale: [1, 1, 1.12] });
  kit.add(hat, tube([[0, 0.05, 0.44], [0, 0.3, 0.3], [0, 0.41, 0], [0, 0.3, -0.3], [0, 0.05, -0.43]], 0.05), "#ffd37a");

  /** `since` is the time since he was picked. Not picked means Infinity, and the suit is simply on. */
  return (since: number) => {
    for (const { part: piece, home, turn, away, spin, at } of parts) {
      const apart = clamp(since / BURST);
      const landing = clamp((since - at) / CLICK);
      const on = landing > 0 ? easeOutBack(landing) : 1 - (1 - (1 - apart) ** 3);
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
  const cat = createBaseCat(kit, { coat: COAT, collar: accent, leftPaw, rightPaw, earSize: 1.14, tail: false, muzzle: 1.04 });
  addMaineCoonFur(kit, cat);
  const wear = createSuit(kit, cat, rightPaw, leftPaw);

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
