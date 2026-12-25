import * as THREE from "three";
import type { Kit, Vec3 } from "../material";
import { ball, cylinder, group, lathe, ring, slab, stick, tube } from "../shapes";
import { PAINTED_AT } from "../timing";
import { createBaseCat, type BaseCat, type Coat, type EarPose } from "./baseCat";
import type { CatBuilder } from "./types";

/* ---------- the breed: Siamese, cream with dark points ---------- */
const POINTS = "#4b352e";
const COAT: Coat = {
  fur: "#f1dfc6", light: "#fff7ea", muzzle: "#75574a", paws: POINTS, ears: POINTS, innerEar: "#b58373", tail: POINTS, tailTip: POINTS, eyes: "#4aaeff", whiskers: "#fff7ea",
};
const EARS: EarPose = { x: 0.54, y: 0.22, tilt: 0.78 }; // wide apart, so the hat sits between them

function addSiameseFace(kit: Kit, cat: BaseCat) {
  // the dark mask, just above the fur and below the eyes
  kit.add(cat.head, ball(1, 36), POINTS, { position: [0, -0.08, 0.2], scale: [0.35, 0.29, 0.322], line: 0 });
}

/* ---------- clothes ---------- */
const CLOTH = "#5533c4", LINING = "#4a2bb3", GOLD = "#ffd166";

function starShape(size: number) {
  const star = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? size * 0.44 : size;
    const a = (i * Math.PI) / 5 + Math.PI / 2;
    if (i) star.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    else star.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  return new THREE.ExtrudeGeometry(star, { depth: size * 0.16, bevelSize: size * 0.07, bevelThickness: size * 0.07, bevelSegments: 1 });
}

function addClothes(kit: Kit, cat: BaseCat) {
  // cape: hangs from the collar behind the arms, and ends above the tail
  const profile = new THREE.SplineCurve([[0.29, 1.06], [0.43, 0.86], [0.57, 0.58], [0.68, 0.34]].map(([x, y]) => new THREE.Vector2(x, y)));
  const cape = group(cat.body);
  kit.add(cape, new THREE.LatheGeometry(profile.getPoints(20).reverse(), 40, Math.PI * 0.53, Math.PI * 0.94), LINING, { twoSided: true });

  // hat: sits on top of the head, with a bent tip
  const hat = group(cat.head, [0, 0.375, -0.01], [-0.08, 0, 0.04]);
  const cone = new THREE.ConeGeometry(0.33, 1.02, 36, 14).translate(0, 0.51, 0);
  const points = cone.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const y = Math.max(0, points.getY(i));
    points.setX(i, points.getX(i) + y * y * 0.36);
    points.setY(i, points.getY(i) - y * y * 0.12);
  }
  cone.computeVertexNormals();
  kit.add(hat, cone, CLOTH);
  kit.add(hat, lathe([[0.3, 0.05], [0.31, -0.02], [0.4, 0.0], [0.415, 0.035], [0.36, 0.045]], 44), CLOTH);
  kit.add(hat, cylinder(0.31, 0.335, 0.09, 40), GOLD, { position: [0.005, 0.085, 0] });
  for (const [x, y, z, size] of [[0.0, 0.33, 0.235, 0.09], [-0.1, 0.22, 0.262, 0.05], [0.16, 0.56, 0.145, 0.05]]) {
    kit.add(hat, starShape(size), "#ffe39a", { position: [x, y, z], rotation: [-0.32, 0, 0.2], glow: 0.6, line: 1.6 });
  }
  return cape;
}

/** His staff. The crystal on top is where the network comes from. */
function createStaff(kit: Kit, parent: THREE.Object3D) {
  const staff = group(parent);
  kit.add(staff, tube([[0, 0.05, 0], [0.02, 0.6, 0], [-0.02, 1.1, 0], [0, 1.66, 0]], 0.045), "#a8744a");
  kit.add(staff, ring(0.075, 0.028), GOLD, { position: [0, 1.62, 0], rotation: [Math.PI / 2, 0, 0] });
  for (const a of [0.4, 2.5, 4.6]) {
    const x = Math.cos(a), z = Math.sin(a);
    kit.add(staff, tube([[x * 0.05, 1.62, z * 0.05], [x * 0.2, 1.76, z * 0.2], [x * 0.15, 1.95, z * 0.15]], (t) => 0.034 * (1 - t * 0.7), 12), GOLD, { line: 1.6 });
  }
  const crystal = group(staff, [0, 1.92, 0]);
  kit.add(crystal, new THREE.OctahedronGeometry(0.13), "#7fe3ff", { scale: [1, 1.45, 1], glow: 0.35, gloss: 0.6 });
  return { staff, crystal };
}

/** The spell book is his training data. One page keeps turning. */
function createBook(kit: Kit, parent: THREE.Object3D) {
  const book = group(parent, [-1.16, 1.27, 0.42], [0.75, 0.35, 0.05]);
  for (const x of [-1, 1]) {
    const side = group(book, [0, 0, 0], [0, -x * 0.28, 0]);
    kit.add(side, slab(0.36, 0.48, 0.045, 0.04, 0.012), CLOTH, { position: [x * 0.18, 0, -0.03] });
    kit.add(side, slab(0.32, 0.43, 0.05, 0.02, 0.01), "#fff7ea", { position: [x * 0.17, 0, 0.012], line: 1.4 });
    for (const y of [0.13, 0.05, -0.03, -0.11]) {
      kit.add(side, slab(y === -0.11 ? 0.14 : 0.22, 0.022, 0.012, 0.008, 0.003), "#a78bfa", { position: [x * 0.17, y, 0.042], line: 0 });
    }
  }
  const page = group(book, [0, 0, 0.045]);
  kit.add(page, slab(0.31, 0.42, 0.012, 0.02, 0.004), "#ffffff", { position: [0.16, 0, 0], line: 1.2 });
  return { book, page };
}

/* ---------- the neural network ---------- */
const LAYERS = [
  { x: -1.42, heights: [-0.62, 0.02, 0.66], color: "#5fd0ff" },
  { x: -0.52, heights: [-0.72, 0.42, 1.0, 1.32], color: "#ffffff" },
  { x: 0.52, heights: [-0.72, 0.42, 1.0, 1.32], color: "#ffffff" },
  { x: 1.42, heights: [-0.3, 0.5], color: GOLD },
];
const SPEED = 0.62; // how many waves of light per second
const CROSSING = 0.7; // part of a wave spent travelling, the rest is a pause

function createNetwork(kit: Kit, parent: THREE.Object3D) {
  const network = group(parent);
  const places = LAYERS.map(({ x, heights }, i) =>
    heights.map((y, j): Vec3 => [x + (j % 2 ? 0.1 : -0.1) * (i % 2 ? 1 : -1), y, (j % 2 ? 0.16 : -0.16) + (i === 0 || i === 3 ? 0.25 : 0)]),
  );
  for (let i = 0; i < places.length - 1; i++) {
    for (const from of places[i]) for (const to of places[i + 1]) stick(kit, network, from, to, 0.011, "#e9dfff", { line: 0, glow: 1 });
  }
  const nodes = places.flatMap((layer, i) =>
    layer.map((position) => ({ layer: i, mesh: kit.add(network, ball(0.105, 20), LAYERS[i].color, { position, glow: 0.45, gloss: 0.5, live: true }) })),
  );
  // the light: small sparks that all run from the first layer to the last
  const sparks = Array.from({ length: 6 }, (_, i) => ({
    path: places.map((layer, j) => new THREE.Vector3(...layer[(i * (j + 1) + j) % layer.length])),
    mesh: kit.add(network, ball(0.05, 12), "#fff3b0", { line: 1.4, glow: 1, live: true }),
  }));

  const light = (time: number) => {
    const wave = ((time * SPEED) % 1) / CROSSING; // 0 to 1: crossing the layers
    const at = wave * (LAYERS.length - 1);
    const step = Math.min(LAYERS.length - 2, Math.floor(at));
    for (const { path, mesh } of sparks) {
      mesh.visible = wave < 1;
      if (wave < 1) mesh.position.lerpVectors(path[step], path[step + 1], at - step);
    }
    for (const { layer, mesh } of nodes) {
      mesh.scale.setScalar(1 + Math.max(0, 1 - Math.abs(at - layer) * 2.4) * 0.5); // swells when the light arrives
    }
  };
  return { network, light };
}

/* ---------- the spell, in seconds after he is painted ---------- */
const PULL = 0.45; // the network is pulled into the crystal
const HOLD = 0.2;
const CAST = 0.85; // and bursts out again, spinning
const FLOATS_UNTIL = 2.15;
const DOWN = 0.5;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (t: number) => t * t * (3 - 2 * t);
const easeOutBack = (t: number) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;

export const createWizard: CatBuilder = (kit) => {
  const cat = createBaseCat(kit, { coat: COAT, collar: GOLD, leftPaw: [-0.76, 0.82, 0.42], rightPaw: [0.8, 0.86, 0.38], earSize: 1.12, earPose: EARS, girth: 0.93 });
  addSiameseFace(kit, cat);
  const cape = addClothes(kit, cat);
  const { staff, crystal } = createStaff(kit, cat.body);
  const { book, page } = createBook(kit, cat.root);
  const { network, light } = createNetwork(kit, cat.root);

  const behind = new THREE.Vector3(0, 1.55, -1.05);
  const inCrystal = new THREE.Vector3();

  // magic stars that circle him while he casts, kept below his face
  const stars = Array.from({ length: 7 }, (_, i) => kit.add(cat.root, starShape(0.075), i % 2 ? "#ffe39a" : "#7fe3ff", { glow: 0.8, line: 1.6, live: true }));

  return {
    ...cat,
    tick(time, since) {
      const t = since - PAINTED_AT; // Infinity while he waits, so everything is at rest
      const lift = t < 0 ? 0 : smooth(clamp(t / 0.5)) * (1 - smooth(clamp((t - FLOATS_UNTIL) / DOWN)));
      const landed = clamp((t - FLOATS_UNTIL - DOWN) / 0.35);

      // he floats, and the cape spreads
      cat.body.position.set(0, lift * (0.34 + Math.sin(time * 3) * 0.04), 0);
      cat.body.rotation.set(-lift * 0.08, 0, Math.sin(time * 2) * 0.03 * lift);
      const squash = landed > 0 && landed < 1 ? Math.sin(landed * Math.PI) * 0.05 : 0;
      cat.body.scale.set(1 + squash * 0.5, 1 - squash, 1 + squash * 0.5);
      cape.scale.set(1 + lift * (0.14 + Math.sin(time * 9) * 0.02), 1, 1 + lift * 0.3);

      // the staff goes up for the spell
      const raise = t < 0 ? 0 : smooth(clamp(t / 0.35)) * (1 - smooth(clamp((t - 1.6) / 0.5)));
      staff.position.set(0.66, raise * 0.22, 0.38);
      staff.rotation.z = -0.16;
      crystal.rotation.y = time * 1.4 + raise * 6;
      crystal.scale.setScalar(1 + Math.sin(time * 2.6) * 0.06 + raise * 0.45);

      // the network: into the crystal, then out again
      const pulled = t < 0 ? 0 : smooth(clamp(t / PULL));
      const cast = clamp((t - PULL - HOLD) / CAST);
      const open = cast > 0 ? easeOutBack(cast) : 1 - pulled;
      inCrystal.set(0.97, 1.9 + cat.body.position.y + raise * 0.22, 0.38);
      network.position.lerpVectors(inCrystal, behind, open);
      network.position.y += Math.sin(time * 1.2) * 0.04 * clamp(open);
      network.scale.setScalar(Math.max(0.02, open));
      network.rotation.y = Math.sin(time * 0.55) * 0.3 + (1 - open) * Math.PI * 2;
      light(time);

      stars.forEach((star, i) => {
        const a = time * 2.6 + (i / stars.length) * Math.PI * 2;
        star.visible = lift > 0.02;
        star.position.set(Math.cos(a) * 1.05, 0.2 + ((i * 0.37 + time * 0.5) % 1) * 0.68, Math.sin(a) * 0.95);
        star.rotation.set(0, 0, time * 3 + i);
        star.scale.setScalar(Math.max(0.001, lift));
      });

      book.position.y = 1.27 + Math.sin(time * 1.6) * 0.045 + lift * 0.12;
      page.rotation.y = -0.28 - smooth(clamp(((time * (0.45 + (lift > 0.5 ? 0.9 : 0))) % 1) * 1.6)) * (Math.PI - 0.56);
    },
  };
};
