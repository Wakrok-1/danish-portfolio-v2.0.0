import type { Vec3 } from "../material";
import { ball, cylinder, group, lathe, ring, slab, stick, tube } from "../shapes";
import { PAINTED_AT } from "../timing";
import { blackCoat, createBaseCat, EAR_DEPTH, earHole, HAT_EARS, onBody } from "./baseCat";
import type { CatBuilder } from "./types";

const STRAW = "#d9a866", LEATHER = "#a8744a", CREAM = "#fff1cf";
const BARS = [
  { height: 0.42, color: "#4fb8ff" },
  { height: 0.66, color: "#a78bfa" },
  { height: 0.54, color: "#ffb02e" },
  { height: 1.0, color: "#3fcf93" },
];

export const createExplorer: CatBuilder = (kit, accent) => {
  const cat = createBaseCat(kit, { coat: blackCoat, collar: accent, leftPaw: [-0.46, 0.6, 0.44], rightPaw: [0.55, 1.0, 0.46], earPose: HAT_EARS });

  // hat and glasses
  const hat = group(cat.head, [0, 0.33, 0], [-0.12, 0, 0]);
  kit.add(hat, lathe([[0, 0.4], [0.14, 0.395], [0.27, 0.35], [0.345, 0.22], [0.37, 0.08], [0.385, -0.02]], 40), STRAW);
  kit.add(hat, lathe([[0.36, 0.03], [0.5, -0.005], [0.68, 0], [0.76, 0.05], [0.7, 0.012], [0.5, -0.05], [0.36, -0.03]], 56), STRAW, { scale: [1, 1, 0.92] });
  kit.add(hat, cylinder(0.372, 0.392, 0.09, 48), accent, { position: [0, 0.06, 0] });
  for (const x of [-1, 1]) kit.add(cat.head, ring(0.185, 0.022), CREAM, { position: [x * 0.225, 0.04, 0.485], rotation: [0, x * 0.2, 0], gloss: 0.6 });
  for (const ear of cat.ears) kit.add(ear, earHole(), "#c08f4f", { scale: [1, 1, EAR_DEPTH + 0.04] });
  // the arms of the glasses run around the head
  for (const x of [-1, 1]) kit.add(cat.head, tube([[x * 0.4, 0.06, 0.44], [x * 0.52, 0.07, 0.27], [x * 0.585, 0.08, 0.05]], 0.018, 14), CREAM);
  stick(kit, cat.head, [-0.05, 0.06, 0.53], [0.05, 0.06, 0.53], 0.018, CREAM);

  // magnifying glass and bag
  const glass = group(cat.body, [0.62, 1.02, 0.6], [0, 0, -0.35]);
  stick(kit, glass, [0, -0.18, 0], [0, 0.16, 0], 0.045, LEATHER);
  kit.add(glass, ring(0.23, 0.038), "#ffd166", { position: [0, 0.44, 0], gloss: 0.6 });
  kit.add(glass, cylinder(0.21, 0.21, 0.02, 40), "#bff0ff", { position: [0, 0.44, 0], rotation: [Math.PI / 2, 0, 0], line: 0, opacity: 0.4, glow: 0.6 });
  // the strap follows the body from the left shoulder down to the bag on his hip
  const strap = Array.from({ length: 9 }, (_, i) => onBody(0.94 - i * 0.066, -0.75 + i * 0.255, 0.025));
  kit.add(cat.body, tube(strap, 0.03), "#8a5a3c");
  kit.add(cat.body, slab(0.3, 0.26, 0.14, 0.06), LEATHER, { position: onBody(0.36, 1.25, 0.1), rotation: [0, 1.25, 0] });

  // the chart
  const chart = group(cat.root, [-1.16, 0.1, 0.32], [0, 0.45, 0]);
  kit.add(chart, slab(1.12, 0.1, 0.56, 0.05), "#f4f0ff");
  const bars = BARS.map(({ color }, i) => {
    const bar = group(chart, [-0.39 + i * 0.26, 0.05, 0]);
    kit.add(bar, slab(0.19, 1, 0.24, 0.05).translate(0, 0.5, 0), color, { gloss: 0.25 });
    return bar;
  });
  const points = BARS.map(({ height }, i): Vec3 => [-0.39 + i * 0.26, height + 0.27, 0]);
  const dots = points.map((position) => kit.add(chart, ball(0.055), "#ffffff", { position, glow: 0.5, live: true }));
  points.slice(1).forEach((p, i) => stick(kit, chart, points[i], p, 0.018, "#ff7a8a", { line: 1.4, glow: 0.4 }));

  return {
    ...cat,
    tick(time, since) {
      bars.forEach((bar, i) => {
        const t = Math.min(1, Math.max(0, (since - PAINTED_AT - i * 0.12) / 0.6));
        const grown = 1 - (1 - t) ** 3;
        bar.scale.y = Math.max(0.05, BARS[i].height * (grown + Math.sin(grown * Math.PI) * 0.18));
      });
      dots.forEach((dot, i) => dot.scale.setScalar(1 + Math.sin(time * 2.4 + i) * 0.1));
      glass.rotation.z = -0.35 + Math.sin(time * 1.7) * 0.1;
    },
  };
};
