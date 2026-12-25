import * as THREE from "three";
import type { Kit, Vec3 } from "../material";
import { ball, cylinder, group, lathe, ring, slab, stick, tube } from "../shapes";
import { PAINTED_AT } from "../timing";
import { createBaseCat, type BaseCat, type Coat } from "./baseCat";
import type { CatBuilder } from "./types";

/* ---------- the breed: orange Bengal, spotted ---------- */
const COAT: Coat = {
  fur: "#ee9a3e", light: "#fff1da", paws: "#fff1da", ears: "#d97f27", innerEar: "#ffc2a8", eyes: "#7ed957", tailTip: "#5e2d12", whiskers: "#ffffff",
};
const DARK = "#5e2d12", WARM = "#c4661c";
const OUT = new THREE.Vector3(0, 0, 1);

/** A rosette: a dark broken ring with a warmer middle, lying flat on the fur */
function rosette(kit: Kit, parent: THREE.Object3D, at: Vec3, away: THREE.Vector3, size: number, turn: number) {
  const spot = group(parent, at);
  spot.quaternion.setFromUnitVectors(OUT, away.normalize());
  spot.rotateZ(turn);
  kit.add(spot, ball(1, 14), WARM, { scale: [size * 0.8, size * 0.62, 0.012], line: 0 });
  kit.add(spot, ring(1, 0.3, Math.PI * 1.55), DARK, { scale: [size, size * 0.8, 0.045], line: 0 });
}

function addBengalCoat(kit: Kit, cat: BaseCat) {
  // body: rows of rosettes around the sides and back, none on the belly
  for (const [row, height] of [0.24, 0.42, 0.6, 0.77].entries()) {
    for (let i = 0; i < 9; i++) {
      const angle = 0.86 + (i + (row % 2) * 0.5) * 0.53;
      if (angle > Math.PI * 2 - 0.8) continue;
      rosette(kit, cat.body, cat.skin.at(height, angle, 0.002), new THREE.Vector3(Math.sin(angle), 0.12 + row * 0.08, Math.cos(angle)), 0.062 - row * 0.005, i * 1.9 + row);
    }
  }
  // head: a point on the round head, side and height as angles
  const onHead = (side: number, up: number, lift = 0): Vec3 => [
    Math.sin(side) * Math.cos(up) * (0.57 + lift), Math.sin(up) * (0.465 + lift), Math.cos(side) * Math.cos(up) * (0.5 + lift),
  ];
  for (const x of [-1, 1]) {
    stick(kit, cat.head, onHead(x * 0.1, 0.55), onHead(x * 0.16, 1.0), 0.02, DARK, { line: 0 });
    stick(kit, cat.head, onHead(x * 0.36, 0.6), onHead(x * 0.52, 0.92), 0.018, DARK, { line: 0 });
    stick(kit, cat.head, onHead(x * 0.92, 0.0), onHead(x * 1.25, 0.1), 0.017, DARK, { line: 0 });
    stick(kit, cat.head, onHead(x * 0.95, -0.24), onHead(x * 1.24, -0.2), 0.017, DARK, { line: 0 });
    for (const [side, up] of [[2.0, 0.1], [2.5, 0.45], [2.75, -0.1], [2.1, -0.4]]) {
      const p = onHead(x * side, up);
      rosette(kit, cat.head, p, new THREE.Vector3(...p), 0.06, side * 3);
    }
  }
  // tail: dark bands along the base cat's tail
  const curve = new THREE.CatmullRomCurve3([[0, 0, 0], [0.35, -0.06, -0.22], [0.72, 0.12, -0.15], [0.8, 0.5, -0.05], [0.62, 0.78, 0]].map((p) => new THREE.Vector3(...p)));
  for (const t of [0.4, 0.55, 0.7, 0.84]) {
    const band = kit.add(cat.tail, ring(0.078, 0.02), DARK, { line: 0 });
    band.position.copy(curve.getPointAt(t));
    band.quaternion.setFromUnitVectors(OUT, curve.getTangentAt(t));
  }
}

/* ---------- gear ---------- */
const WHITE = "#f4f0ff", SCREEN = "#5fd0ff";

function addHeadset(kit: Kit, cat: BaseCat, accent: string) {
  kit.add(cat.head, ring(0.575, 0.05, Math.PI), WHITE, {
    position: [0, 0.01, -0.01], rotation: [-0.44, 0, 0], scale: [1.03, 1, 1], // leans back, so it passes behind the ears
  });
  for (const x of [-1, 1]) {
    kit.add(cat.head, cylinder(0.19, 0.19, 0.14, 36), accent, { position: [x * 0.59, 0, -0.01], rotation: [0, 0, Math.PI / 2], gloss: 0.5 });
    kit.add(cat.head, cylinder(0.12, 0.12, 0.16, 36), WHITE, { position: [x * 0.61, 0, -0.01], rotation: [0, 0, Math.PI / 2], line: 0 });
  }
  kit.add(cat.head, tube([[-0.6, -0.12, 0.04], [-0.56, -0.3, 0.3], [-0.32, -0.36, 0.55]], 0.022), WHITE);
  kit.add(cat.head, ball(0.065), "#2a2342", { position: [-0.3, -0.36, 0.57], gloss: 0.5 });
}

const ROBOT_AT: Vec3 = [-1.2, 1.2, 0.35];

function createRobot(kit: Kit, parent: THREE.Object3D, accent: string) {
  const robot = group(parent, ROBOT_AT, [0, 0.4, 0]);
  kit.add(robot, slab(0.78, 0.6, 0.5, 0.2, 0.07), WHITE, { gloss: 0.3 });
  kit.add(robot, slab(0.6, 0.4, 0.06, 0.13, 0.02), "#1b1436", { position: [0, -0.01, 0.245] });
  const eyes = [-0.13, 0.13].map((x) =>
    kit.add(robot, ball(), SCREEN, { position: [x, 0.04, 0.285], scale: [0.05, 0.075, 0.02], line: 0, glow: 1, live: true }),
  );
  kit.add(robot, ring(0.075, 0.014, Math.PI), SCREEN, { position: [0, -0.07, 0.285], rotation: [0, 0, Math.PI], line: 0, glow: 1 });
  stick(kit, robot, [0, 0.3, 0], [0, 0.46, 0], 0.018, "#b8a9e8");
  kit.add(robot, ball(0.065), "#ff7a8a", { position: [0, 0.5, 0], glow: 0.4 });
  for (const x of [-1, 1]) kit.add(robot, cylinder(0.09, 0.09, 0.08, 24), accent, { position: [x * 0.42, 0, 0], rotation: [0, 0, Math.PI / 2] });
  kit.add(robot, lathe([[0, -0.3], [0.17, -0.29], [0.2, -0.4], [0.1, -0.56], [0, -0.59]], 32), "#d8cff5");
  const jet = kit.add(robot, ring(0.16, 0.022), SCREEN, { position: [0, -0.68, 0], rotation: [Math.PI / 2, 0, 0], line: 0, glow: 1, live: true });

  /** cheer: 0 is calm, 1 is jumping with joy */
  return (time: number, cheer: number) => {
    robot.position.y = ROBOT_AT[1] + Math.sin(time * 1.8) * 0.07 + cheer * 0.28;
    robot.rotation.z = Math.sin(time * 1.3) * 0.06 + Math.sin(time * 16) * 0.12 * cheer;
    jet.scale.setScalar(1 + Math.sin(time * 6) * 0.12 + cheer * 0.4);
    const open = time % 3.7 < 0.12 ? 0.1 : 1;
    eyes.forEach((eye) => (eye.scale.y = 0.075 * (cheer > 0.15 ? 0.45 : open)));
  };
}

/** The surfboard. Long side is x, the deck looks up. The bars under it are the sound wave he rides. */
function createBoard(kit: Kit, parent: THREE.Object3D, accent: string) {
  const board = group(parent);
  kit.add(board, ball(1, 36), WHITE, { scale: [0.86, 0.045, 0.25], gloss: 0.4 });
  kit.add(board, ball(1, 32), accent, { position: [0, 0.012, 0], scale: [0.74, 0.044, 0.185], line: 0 });
  [0.05, 0.1, 0.16, 0.09, 0.2, 0.09, 0.16, 0.1, 0.05].forEach((size, i) => {
    stick(kit, board, [(i - 4) * 0.12, 0.052, -size * 0.6], [(i - 4) * 0.12, 0.052, size * 0.6], 0.02, "#ffffff", { line: 0, glow: 0.8 });
  });
  kit.add(board, slab(0.2, 0.16, 0.04, 0.05, 0.012), accent, { position: [-0.62, -0.08, 0], rotation: [0, 0, -0.5] });
  const wave = Array.from({ length: 9 }, (_, i) =>
    kit.add(board, new THREE.CapsuleGeometry(0.036, 0.2, 4, 10), i % 2 ? SCREEN : "#ffffff", { position: [(i - 4) * 0.17, -0.2, 0], line: 1.6, glow: 0.8, live: true }),
  );
  return { board, wave };
}

/* ---------- the entrance, in seconds after he is painted ---------- */
const JUMP_ON = 0.35; // the board slides under his feet
const RIDE = 1.15; // surfing to the side and back
const FLIP = 0.65; // backflip, the board flies back to its place
const SETTLE = 0.45;
const RIDE_START = JUMP_ON, FLIP_START = RIDE_START + RIDE, LANDS = FLIP_START + FLIP;
const MIDDLE = 0.85; // he turns around his belly, not around his feet

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (t: number) => t * t * (3 - 2 * t);

export const createVoice: CatBuilder = (kit, accent) => {
  const cat = createBaseCat(kit, { coat: COAT, collar: accent, leftPaw: [-0.62, 0.78, 0.34], rightPaw: [0.62, 0.72, 0.38], earSize: 0.94, girth: 0.97 });
  addBengalCoat(kit, cat);
  addHeadset(kit, cat, accent);
  const moveRobot = createRobot(kit, cat.root, accent);
  const { board, wave } = createBoard(kit, cat.root, accent);

  // where the board waits: standing up behind him, deck to the front
  const parked = new THREE.Vector3(1.08, 0.92, -0.88);
  const parkedTurn = new THREE.Quaternion()
    .setFromAxisAngle(OUT, Math.PI / 2 - 0.16)
    .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2));
  const ridePlace = new THREE.Vector3();
  const rideTurn = new THREE.Quaternion();
  const lean = new THREE.Euler();

  // the voice being heard
  const bars = Array.from({ length: 7 }, (_, i) => {
    const position: Vec3 = [0.84 + i * 0.105, 1.3, 0.42 - i * 0.03];
    return kit.add(cat.root, new THREE.CapsuleGeometry(0.032, 0.2, 4, 10), i % 2 ? SCREEN : "#ffffff", { position, line: 1.6, glow: 0.75, live: true });
  });

  return {
    ...cat,
    tick(time, since) {
      const t = since - PAINTED_AT; // Infinity while he waits, so everything is at rest
      const on = t < 0 ? 0 : smooth(clamp(t / JUMP_ON)); // 1: standing on the board
      const ride = clamp((t - RIDE_START) / RIDE);
      const flip = t < FLIP_START ? 0 : clamp((t - FLIP_START) / FLIP);
      const landed = clamp((t - LANDS) / SETTLE);
      const surfing = on * (1 - smooth(clamp(flip * 1.4))); // 1: the board is under him, 0: it is parked

      // the ride: out to the right and back, leaning into the turns
      const x = Math.sin(ride * Math.PI) * 0.5;
      const bob = Math.sin(ride * Math.PI * 5) * 0.05 * surfing;
      ridePlace.set(x, 0.34 + bob, 0.32);
      rideTurn.setFromEuler(lean.set(0, Math.sin(ride * Math.PI) * 0.25, -Math.cos(ride * Math.PI) * 0.16 * Math.sin(ride * Math.PI)));
      board.position.lerpVectors(parked, ridePlace, surfing);
      board.position.y += Math.sin(clamp(flip * 1.4) * Math.PI) * 0.5;
      board.quaternion.slerpQuaternions(parkedTurn, rideTurn, surfing);
      wave.forEach((bar, i) => {
        bar.visible = surfing > 0.05;
        const tall = 0.35 + Math.abs(Math.sin(time * 9 + i * 0.9)) * 0.85;
        bar.scale.set(surfing, tall * surfing + 0.001, surfing);
      });

      // his body: hop on, surf, backflip, land
      const angle = -smooth(flip) * Math.PI * 2;
      const air = Math.sin(flip * Math.PI) * 0.95;
      const hopOn = Math.sin(on * Math.PI) * 0.35;
      const height = on * (0.36 + bob) * (1 - smooth(flip));
      const surf = flip > 0 ? 0 : on;
      cat.body.position.set(
        x,
        height + hopOn + air + MIDDLE * (1 - Math.cos(angle)),
        -MIDDLE * Math.sin(angle),
      );
      cat.body.rotation.set(angle, Math.sin(ride * Math.PI) * 0.35 * surf, -Math.sin(ride * Math.PI * 2) * 0.17 * surf);
      const squash = landed > 0 && landed < 1 ? Math.sin(landed * Math.PI * 2) * (1 - landed) * 0.2 : 0;
      cat.body.scale.set(1 + squash * 0.6, 1 - squash, 1 + squash * 0.6);

      // the robot is his biggest fan
      const cheer = t > FLIP_START + 0.25 && t < LANDS + 1 ? Math.sin(clamp((t - FLIP_START - 0.25) / (FLIP + 0.75)) * Math.PI) : 0;
      moveRobot(time, cheer);
      bars.forEach((bar, i) => {
        const swell = Math.sin(((i + 1) / 8) * Math.PI);
        const loud = 1.9 + cheer * 1.6;
        bar.visible = surfing < 0.5; // hidden while he surfs through them
        bar.scale.y = 0.45 + Math.abs(Math.sin(time * 3.1 + i * 1.7) * Math.cos(time * 1.7 + i * 0.6)) * loud * swell;
      });
    },
  };
};
