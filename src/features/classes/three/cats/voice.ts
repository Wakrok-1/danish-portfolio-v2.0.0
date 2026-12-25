import * as THREE from "three";
import type { Vec3 } from "../material";
import { ball, cylinder, group, lathe, ring, slab, stick, tube } from "../shapes";
import { blackCoat, createBaseCat } from "./baseCat";
import type { CatBuilder } from "./types";

const WHITE = "#f4f0ff", SCREEN = "#5fd0ff";

export const createVoice: CatBuilder = (kit, accent) => {
  const cat = createBaseCat(kit, { coat: blackCoat, collar: accent, leftPaw: [-0.62, 0.78, 0.34], rightPaw: [0.36, 0.62, 0.46] });

  // headset
  kit.add(cat.head, ring(0.575, 0.05, Math.PI), WHITE, {
    position: [0, 0.01, -0.01], rotation: [-0.44, 0, 0], scale: [1.03, 1, 1], // leans back, so it passes behind the ears
  });
  for (const x of [-1, 1]) {
    kit.add(cat.head, cylinder(0.19, 0.19, 0.14, 36), accent, { position: [x * 0.59, 0, -0.01], rotation: [0, 0, Math.PI / 2], gloss: 0.5 });
    kit.add(cat.head, cylinder(0.12, 0.12, 0.16, 36), WHITE, { position: [x * 0.61, 0, -0.01], rotation: [0, 0, Math.PI / 2], line: 0 });
  }
  kit.add(cat.head, tube([[-0.6, -0.12, 0.04], [-0.56, -0.3, 0.3], [-0.32, -0.36, 0.55]], 0.022), WHITE);
  kit.add(cat.head, ball(0.065), "#2a2342", { position: [-0.3, -0.36, 0.57], gloss: 0.5 });

  // robot friend
  const robot = group(cat.root, [-1.16, 1.2, 0.35], [0, 0.4, 0]);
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

  // the voice being heard
  const bars = Array.from({ length: 9 }, (_, i) => {
    const position: Vec3 = [0.62 + i * 0.105, 1.24, 0.5 - i * 0.03];
    return kit.add(cat.root, new THREE.CapsuleGeometry(0.032, 0.2, 4, 10), i % 2 ? SCREEN : "#ffffff", { position, line: 1.6, glow: 0.75, live: true });
  });

  return {
    ...cat,
    tick(time) {
      robot.position.y = 1.2 + Math.sin(time * 1.8) * 0.07;
      robot.rotation.z = Math.sin(time * 1.3) * 0.06;
      jet.scale.setScalar(1 + Math.sin(time * 6) * 0.12);
      const open = time % 3.7 < 0.12 ? 0.1 : 1;
      eyes.forEach((eye) => (eye.scale.y = 0.075 * open));
      bars.forEach((bar, i) => {
        const swell = Math.sin(((i + 1) / 10) * Math.PI);
        bar.scale.y = 0.45 + Math.abs(Math.sin(time * 3.1 + i * 1.7) * Math.cos(time * 1.7 + i * 0.6)) * 1.9 * swell;
      });
    },
  };
};
