import * as THREE from "three";
import type { Vec3 } from "../material";
import { ball, cylinder, group, ring, stick, tube } from "../shapes";
import { blackCoat, createBaseCat, EAR_DEPTH, earHole, HAT_EARS } from "./baseCat";
import type { CatBuilder } from "./types";

const CLOTH = "#5533c4", GOLD = "#ffd166";

export const createWizard: CatBuilder = (kit) => {
  const cat = createBaseCat(kit, { coat: blackCoat, collar: GOLD, leftPaw: [-0.42, 0.6, 0.44], rightPaw: [0.66, 0.86, 0.34], earPose: HAT_EARS });

  // cape: hangs from the collar behind the arms, and ends above the tail
  const profile = new THREE.SplineCurve([[0.29, 1.06], [0.43, 0.86], [0.57, 0.58], [0.68, 0.34]].map(([x, y]) => new THREE.Vector2(x, y)));
  kit.add(cat.body, new THREE.LatheGeometry(profile.getPoints(20).reverse(), 40, Math.PI * 0.53, Math.PI * 0.94), "#4a2bb3", { twoSided: true });

  // hat with a bent tip
  const hat = group(cat.head, [0, 0.33, -0.03], [-0.14, 0, 0.05]);
  const cone = new THREE.ConeGeometry(0.43, 1.15, 40, 16).translate(0, 0.56, 0);
  const points = cone.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const y = Math.max(0, points.getY(i));
    points.setX(i, points.getX(i) + y * y * 0.34);
    points.setY(i, points.getY(i) - y * y * 0.12);
  }
  cone.computeVertexNormals();
  kit.add(hat, cone, CLOTH);
  kit.add(hat, cylinder(0.8, 0.8, 0.05, 56), CLOTH, { scale: [1, 1, 0.94] });
  kit.add(hat, cylinder(0.4, 0.435, 0.12, 48), GOLD, { position: [0.01, 0.08, 0] });

  for (const ear of cat.ears) kit.add(ear, earHole(), "#7352e0", { scale: [1, 1, EAR_DEPTH + 0.04] });

  const star = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.05 : 0.115;
    const a = (i * Math.PI) / 5 + Math.PI / 2;
    if (i) star.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    else star.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const starShape = new THREE.ExtrudeGeometry(star, { depth: 0.02, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 });
  for (const [x, y, z, scale] of [[0.02, 0.42, 0.29, 1], [-0.13, 0.27, 0.33, 0.6], [0.2, 0.66, 0.18, 0.55]]) {
    kit.add(hat, starShape, "#ffe39a", { position: [x, y, z], rotation: [-0.35, 0, 0.2], scale, glow: 0.6, line: 1.6 });
  }

  // staff with a small neural network on top
  const staff = group(cat.root, [0.78, 0, 0.38], [0, 0, -0.06]);
  kit.add(staff, tube([[0, 0.04, 0], [0.02, 0.6, 0], [-0.02, 1.1, 0], [0, 1.62, 0]], 0.045), "#a8744a");
  kit.add(staff, ring(0.1, 0.03), GOLD, { position: [0, 1.64, 0], rotation: [Math.PI / 2, 0, 0] });
  const network = group(staff, [0, 2.2, 0]);
  const layers = ([[-0.4, [-0.24, 0, 0.24]], [0, [-0.36, -0.12, 0.12, 0.36]], [0.4, [-0.14, 0.14]]] as [number, number[]][]).map(
    ([x, heights]) => heights.map((y, j): Vec3 => [x, y, (j % 2 ? 1 : -1) * 0.07]),
  );
  for (const i of [0, 1]) {
    for (const from of layers[i]) for (const to of layers[i + 1]) stick(kit, network, from, to, 0.0085, "#e4d9ff", { line: 0, glow: 1 });
  }
  const nodes = layers.flatMap((layer, i) =>
    layer.map((position) => ({
      layer: i,
      mesh: kit.add(network, ball(0.078, 20), ["#5fd0ff", "#ffffff", GOLD][i], { position, glow: 0.45, gloss: 0.5, live: true }),
    })),
  );

  return {
    ...cat,
    tick(time) {
      network.rotation.y = Math.sin(time * 0.8) * 0.55;
      network.position.y = 2.2 + Math.sin(time * 1.5) * 0.04;
      nodes.forEach(({ mesh, layer }, i) => {
        mesh.scale.setScalar(1 + Math.max(0, Math.sin(time * 3.2 - layer * 1.3 + i * 0.25)) * 0.38);
      });
    },
  };
};
