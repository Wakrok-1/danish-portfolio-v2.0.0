import * as THREE from "three";
import type { Kit, Vec3 } from "../material";
import { ball, group, lathe, ring, stick, tube } from "../shapes";

/** Outline of a normal body as [radius, height]. A fat cat gets a wider version of it. */
const BODY: [number, number][] = [[0, 0], [0.3, 0.01], [0.47, 0.16], [0.48, 0.42], [0.37, 0.8], [0.25, 1.04], [0, 1.14]];
const BODY_DEPTH = 0.9; // the body is a little flatter from front to back

/** The body surface. Clothes are built from it, so they fit any size of cat. girth: 1 is normal, 1.4 is very round. */
export function createSkin(girth: number) {
  // the belly gets all of the extra width, the neck only a third
  const widen = (height: number) => 1 + (girth - 1) * (1 - 0.65 * Math.min(1, Math.max(0, (height - 0.5) / 0.55)));
  const profile = BODY.map(([r, y]): [number, number] => [r * widen(y), y]);
  const curve = new THREE.SplineCurve(profile.map((p) => new THREE.Vector2(...p))).getPoints(80);

  const radius = (height: number) => {
    const i = curve.findIndex((p) => p.y >= height);
    if (i <= 0) return 0;
    const a = curve[i - 1], b = curve[i];
    return a.x + ((b.x - a.x) * (height - a.y)) / (b.y - a.y || 1);
  };

  /** A point on the fur. angle 0 is the chest, +90° is right on screen. gap lifts it off the fur. */
  const at = (height: number, angle: number, gap = 0): Vec3 => {
    const r = radius(height) + gap;
    return [Math.sin(angle) * r, height, Math.cos(angle) * r * BODY_DEPTH];
  };

  /** Clothing around the body, from one height to another. opening: half the gap in front, as an angle. */
  const wrap = (from: number, to: number, gap: number, opening = 0) => {
    const steps = 10;
    const y = (i: number) => from + ((to - from) * i) / steps;
    const outside = Array.from({ length: steps + 1 }, (_, i) => new THREE.Vector2(radius(y(i)) + gap, y(i)));
    const inside = (h: number) => new THREE.Vector2(radius(h) - 0.02, h);
    return new THREE.LatheGeometry([inside(from), ...outside, inside(to)], 40, opening, Math.PI * 2 - opening * 2).scale(1, 1, BODY_DEPTH);
  };

  return { girth, profile, radius, at, wrap };
}

export interface EarPose { x: number; y: number; tilt: number }
const EARS: EarPose = { x: 0.36, y: 0.36, tilt: 0.32 };
/** Ears moved to the sides, so a hat has room between them */
export const HAT_EARS: EarPose = { x: 0.49, y: 0.27, tilt: 0.66 };

export interface Coat {
  fur: string;
  /** Belly, and the muzzle if it has no colour of its own */
  light: string;
  muzzle?: string;
  paws?: string;
  ears?: string;
  tail?: string;
  tailTip?: string;
  innerEar?: string;
  eyes?: string;
  whiskers?: string;
}

export interface BaseCatOptions {
  coat: Coat;
  collar: string;
  leftPaw: Vec3;
  rightPaw: Vec3;
  /** 1 is normal. Bigger ears suit a Maine Coon or a Siamese. */
  earSize?: number;
  /** 1 is normal, 1.4 is very round */
  girth?: number;
  /** Where the ears sit. Use HAT_EARS for a cat with a hat. */
  earPose?: EarPose;
  /** Set to false when the breed draws its own tail */
  tail?: boolean;
  /** How far the muzzle sticks out, 1 is normal */
  muzzle?: number;
}

export type BaseCat = ReturnType<typeof createBaseCat>;

/** The body every class shares. Feet at y = 0, about 2.2 tall, facing the camera. */
export function createBaseCat(kit: Kit, options: BaseCatOptions) {
  const { coat, collar, earSize = 1, muzzle = 1, earPose = EARS, girth = 1 } = options;
  const skin = createSkin(girth);
  const paws = coat.paws ?? coat.fur;
  const root = new THREE.Group();
  const body = group(root);
  const head = group(body, [0, 1.46, 0.04]);
  const eyes: THREE.Object3D[] = [];
  const irises: THREE.Object3D[] = [];

  kit.add(body, lathe(skin.profile, 48), coat.fur, { scale: [1, 1, BODY_DEPTH] });
  kit.add(body, ball(1, 44), coat.light, { position: [0, 0.48, 0.2 * girth], scale: [0.29 * girth, 0.38, 0.243 * girth], line: 0 });

  const feet: Vec3[] = [];
  for (const x of [-1, 1]) {
    const round = girth > 1.1; // a round cat sits with its legs in front of the belly
    const foot: Vec3 = round ? [x * 0.44, 0.1, 0.62] : [x * 0.29, 0.1, 0.33];
    feet.push(foot);
    kit.add(body, ball(), paws, { position: foot, scale: round ? [0.17, 0.115, 0.2] : [0.18, 0.12, 0.27] });
    for (const toe of [-0.05, 0.05]) {
      stick(kit, body, [foot[0] + toe, 0.09, foot[2] + (round ? 0.185 : 0.245)], [foot[0] + toe, 0.15, foot[2] + (round ? 0.165 : 0.215)], 0.008, "#1c1630", { line: 0 });
    }
    if (round) {
      kit.add(body, tube([[x * 0.3, 0.4, 0.34], [x * 0.41, 0.33, 0.52], [x * 0.44, 0.14, 0.58]], 0.14, 14), coat.fur);
      kit.add(body, ball(), coat.fur, { position: [x * 0.39, 0.36, 0.42], scale: [0.2, 0.19, 0.2], line: 0 });
    }
  }

  const shoulders: Vec3[] = [];
  const elbows: Vec3[] = [];
  for (const [x, paw] of [[-1, options.leftPaw], [1, options.rightPaw]] as [number, Vec3][]) {
    const shoulder: Vec3 = [x * 0.78 * skin.radius(0.86), 0.86, 0.12];
    shoulders.push(shoulder);
    const elbow: Vec3 = [(shoulder[0] + paw[0]) / 2 + x * 0.1, (shoulder[1] + paw[1]) / 2 - 0.08, (shoulder[2] + paw[2]) / 2];
    elbows.push(elbow);
    kit.add(body, tube([shoulder, elbow, paw], 0.105, 24), coat.fur);
    kit.add(body, ball(0.145), paws, { position: paw });
  }

  const tail = group(body, [0.1, 0.2, -0.36 * girth]);
  if (options.tail !== false) {
    kit.add(tail, tube([[0, 0, 0], [0.35, -0.06, -0.22], [0.72, 0.12, -0.15], [0.8, 0.5, -0.05], [0.62, 0.78, 0]], 0.085), coat.tail ?? coat.fur);
    kit.add(tail, ball(0.088), coat.tailTip ?? coat.light, { position: [0.62, 0.79, 0] });
  }

  kit.add(body, ring(skin.radius(1.03) + 0.03, 0.045), collar, { position: [0, 1.03, 0.02], rotation: [Math.PI / 2 - 0.12, 0, 0] });
  kit.add(body, ball(0.075), "#ffd166", { position: skin.at(0.96, 0, 0.05), gloss: 0.8 });

  kit.add(head, ball(0.5, 40), coat.fur, { scale: [1.14, 0.93, 1] });
  const ears = [-1, 1].map((x) => {
    const ear = group(head, [x * earPose.x, earPose.y, 0], [0, 0, -x * earPose.tilt]);
    ear.scale.setScalar(earSize);
    const cone = lathe([[0, -0.14], [0.2, -0.12], [0.15, 0.1], [0.05, 0.31], [0, 0.35]], 28);
    kit.add(ear, cone, coat.ears ?? coat.fur, { scale: [1, 1, 0.62] });
    kit.add(ear, cone, coat.innerEar ?? "#f0707f", { position: [0, -0.01, 0.05], scale: [0.62, 0.72, 0.5], line: 0 });
    return ear;
  });

  for (const x of [-1, 1]) {
    kit.add(head, ball(), coat.muzzle ?? coat.light, { position: [x * 0.115, -0.17, 0.42 * muzzle], scale: [0.15, 0.115, 0.12], line: 0 });

    const eye = group(head, [x * 0.225, 0.045, 0.405], [0, x * 0.3, 0]);
    kit.add(eye, ball(), "#ffffff", { scale: [0.135, 0.165, 0.075], glow: 0.55 });
    const iris = group(eye);
    kit.add(iris, ball(), coat.eyes ?? "#9fdc5c", { position: [0, 0, 0.034], scale: [0.1, 0.125, 0.05], line: 0, glow: 0.6 });
    kit.add(iris, ball(), "#140e22", { position: [0, 0, 0.062], scale: [0.052, 0.098, 0.032], line: 0, glow: 1 });
    kit.add(eye, ball(), "#ffffff", { position: [0.035, 0.055, 0.097], scale: [0.024, 0.03, 0.012], line: 0, glow: 1 });
    eyes.push(eye);
    irises.push(iris);

    for (const j of [-1, 0, 1]) {
      stick(kit, head, [x * 0.24, -0.16 + j * 0.04, 0.42], [x * 0.72, -0.13 + j * 0.11, 0.3], 0.006, coat.whiskers ?? "#d9d0f0", { line: 0, glow: 0.7 });
    }
    kit.add(head, ring(0.05, 0.0095, Math.PI), "#1c1630", { position: [x * 0.05, -0.17, 0.545 * muzzle], rotation: [0, 0, Math.PI], line: 0, glow: 1 });
  }
  kit.add(head, ball(), "#f0707f", { position: [0, -0.105, 0.535 * muzzle], scale: [0.05, 0.036, 0.034], gloss: 0.5 });

  return { root, body, head, tail, ears, shoulders, elbows, feet, skin, eyes, irises };
}

/** Plain black, the same cat as the cursor. Replaced one by one as each breed is made. */
export const blackCoat: Coat = { fur: "#3b3357", light: "#5a4f7e" };
