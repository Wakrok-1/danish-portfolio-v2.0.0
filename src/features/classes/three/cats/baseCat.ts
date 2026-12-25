import * as THREE from "three";
import type { Kit, Vec3 } from "../material";
import { ball, group, lathe, ring, stick, tube } from "../shapes";

export interface Coat {
  fur: string;
  /** Belly and muzzle */
  light: string;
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
  /** Set to false when the breed draws its own tail */
  tail?: boolean;
  /** How far the muzzle sticks out, 1 is normal */
  muzzle?: number;
}

export type BaseCat = ReturnType<typeof createBaseCat>;

/** The body every class shares. Feet at y = 0, about 2.2 tall, facing the camera. */
export function createBaseCat(kit: Kit, options: BaseCatOptions) {
  const { coat, collar, earSize = 1, muzzle = 1 } = options;
  const paws = coat.paws ?? coat.fur;
  const root = new THREE.Group();
  const body = group(root);
  const head = group(body, [0, 1.46, 0.04]);
  const eyes: THREE.Object3D[] = [];
  const irises: THREE.Object3D[] = [];

  kit.add(body, lathe([[0, 0], [0.3, 0.01], [0.47, 0.16], [0.48, 0.42], [0.37, 0.8], [0.25, 1.04], [0, 1.14]]), coat.fur, { scale: [1, 1, 0.9] });
  kit.add(body, ball(), coat.light, { position: [0, 0.5, 0.2], scale: [0.29, 0.38, 0.24], line: 0 });

  for (const x of [-1, 1]) {
    kit.add(body, ball(), paws, { position: [x * 0.29, 0.1, 0.33], scale: [0.18, 0.12, 0.27] });
    for (const toe of [-0.05, 0.05]) {
      stick(kit, body, [x * 0.29 + toe, 0.09, 0.575], [x * 0.29 + toe, 0.15, 0.545], 0.008, "#1c1630", { line: 0 });
    }
  }

  for (const [x, paw] of [[-1, options.leftPaw], [1, options.rightPaw]] as [number, Vec3][]) {
    const shoulder: Vec3 = [x * 0.27, 0.86, 0.12];
    const elbow: Vec3 = [(shoulder[0] + paw[0]) / 2 + x * 0.1, (shoulder[1] + paw[1]) / 2 - 0.08, (shoulder[2] + paw[2]) / 2];
    kit.add(body, tube([shoulder, elbow, paw], 0.105, 24), coat.fur);
    kit.add(body, ball(0.145), paws, { position: paw });
  }

  const tail = group(body, [0.1, 0.2, -0.36]);
  if (options.tail !== false) {
    kit.add(tail, tube([[0, 0, 0], [0.35, -0.06, -0.22], [0.72, 0.12, -0.15], [0.8, 0.5, -0.05], [0.62, 0.78, 0]], 0.085), coat.tail ?? coat.fur);
    kit.add(tail, ball(0.088), coat.tailTip ?? coat.light, { position: [0.62, 0.79, 0] });
  }

  kit.add(body, ring(0.29, 0.045), collar, { position: [0, 1.03, 0.02], rotation: [Math.PI / 2 - 0.12, 0, 0] });
  kit.add(body, ball(0.075), "#ffd166", { position: [0, 0.96, 0.32], gloss: 0.8 });

  kit.add(head, ball(0.5, 40), coat.fur, { scale: [1.14, 0.93, 1] });
  const ears = [-1, 1].map((x) => {
    const ear = group(head, [x * 0.36, 0.36, 0], [0, 0, -x * 0.32]);
    ear.scale.setScalar(earSize);
    const cone = lathe([[0, -0.14], [0.2, -0.12], [0.15, 0.1], [0.05, 0.31], [0, 0.35]], 28);
    kit.add(ear, cone, coat.ears ?? coat.fur, { scale: [1, 1, 0.62] });
    kit.add(ear, cone, coat.innerEar ?? "#f0707f", { position: [0, -0.01, 0.05], scale: [0.62, 0.72, 0.5], line: 0 });
    return ear;
  });

  for (const x of [-1, 1]) {
    kit.add(head, ball(), coat.light, { position: [x * 0.115, -0.17, 0.42 * muzzle], scale: [0.15, 0.115, 0.12], line: 0 });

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

  return { root, body, head, tail, ears, eyes, irises };
}

/** Plain black, the same cat as the cursor. Replaced one by one as each breed is made. */
export const blackCoat: Coat = { fur: "#3b3357", light: "#5a4f7e" };
