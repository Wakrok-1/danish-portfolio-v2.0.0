import * as THREE from "three";
import type { Kit, Vec3 } from "../material";
import { ball, cylinder, group, lathe, ring, slab, starShape, stick, tube, tuft } from "../shapes";
import { PAINTED_AT } from "../timing";
import { createBaseCat, type BaseCat, type Coat, type EarPose } from "./baseCat";
import type { CatBuilder } from "./types";

/* ---------- the breed: Persian, blue and white ---------- */
const BLUE = "#8fa3c4", WHITE = "#fbfaff";
const COAT: Coat = { fur: BLUE, light: WHITE, paws: WHITE, innerEar: "#f3b7c0", eyes: "#ff9d2e", whiskers: "#ffffff" };
const EARS: EarPose = { x: 0.53, y: 0.2, tilt: 0.86 }; // low and wide apart, so the hat sits between them

function addPersianFur(kit: Kit, cat: BaseCat) {
  // face: white stripe between the eyes, and big round cheeks with long fur
  kit.add(cat.head, ball(1, 28), WHITE, { position: [0, 0.08, 0.26], scale: [0.095, 0.27, 0.252], line: 0 });
  for (const x of [-1, 1]) {
    kit.add(cat.head, ball(1, 28), BLUE, { position: [x * 0.36, -0.2, 0.12], scale: [0.27, 0.23, 0.27] });
    for (const [y, up, long] of [[-0.1, 0.05, 0.2], [-0.22, -0.3, 0.24], [-0.33, -0.75, 0.2]]) {
      tuft(kit, cat.head, [x * (0.54 + y * 0.25), y, 0.1], [x, up, 0.05], long, 0.1, BLUE);
    }
  }
  // a thick tail, like a feather duster
  kit.add(cat.tail, tube([[0, 0, 0], [0.36, -0.03, -0.12], [0.7, 0.02, -0.1], [0.92, 0.2, -0.06], [0.98, 0.46, -0.04]], (t) => 0.1 + 0.1 * Math.sin(Math.PI * Math.min(1, t * 0.95)), 30), BLUE);
  kit.add(cat.tail, ball(0.135), WHITE, { position: [0.98, 0.48, -0.04] });
  tuft(kit, cat.tail, [0.98, 0.53, -0.04], [-0.3, 1, 0], 0.24, 0.12, WHITE);
}

/* ---------- clothes ---------- */
const STRAW = "#e0b272", LEATHER = "#a8744a", BRASS = "#ffd166", FRAME = "#5a3a28";

function addClothes(kit: Kit, cat: BaseCat, accent: string) {
  // explorer hat, on top of the head and between the ears
  const hat = group(cat.head, [0, 0.36, 0], [-0.1, 0, 0]);
  kit.add(hat, lathe([[0, 0.36], [0.12, 0.35], [0.24, 0.3], [0.3, 0.19], [0.325, 0.06], [0.33, -0.02]], 40), STRAW);
  kit.add(hat, lathe([[0.31, 0.03], [0.4, 0.015], [0.47, 0.03], [0.485, 0.055], [0.45, 0.0], [0.31, -0.03]], 48), STRAW);
  kit.add(hat, cylinder(0.325, 0.34, 0.08, 40), accent, { position: [0, 0.075, 0] });
  kit.add(hat, ball(0.035), STRAW, { position: [0, 0.37, 0] });

  // round glasses, with arms that run back along the head
  for (const x of [-1, 1]) {
    kit.add(cat.head, ring(0.19, 0.022), FRAME, { position: [x * 0.225, 0.04, 0.49], rotation: [0, x * 0.2, 0], gloss: 0.6, line: 1.4 });
    kit.add(cat.head, tube([[x * 0.405, 0.06, 0.45], [x * 0.52, 0.07, 0.27], [x * 0.585, 0.08, 0.05]], 0.018, 14), FRAME, { line: 1.4 });
  }
  stick(kit, cat.head, [-0.045, 0.06, 0.535], [0.045, 0.06, 0.535], 0.018, FRAME, { line: 1.4 });

  // scarf, and a bag whose strap follows the body
  kit.add(cat.body, cat.skin.wrap(0.9, 1.02, 0.05), accent);
  const strap = Array.from({ length: 9 }, (_, i) => cat.skin.at(0.9 - i * 0.062, -0.75 + i * 0.255, 0.025));
  kit.add(cat.body, tube(strap, 0.03), "#8a5a3c");
  const bag = group(cat.body, cat.skin.at(0.38, 1.3, 0.09), [0, 1.3, 0]);
  kit.add(bag, slab(0.3, 0.26, 0.14, 0.06), LEATHER);
  kit.add(bag, slab(0.31, 0.13, 0.16, 0.05), "#8a5a3c", { position: [0, 0.07, 0] });
  kit.add(bag, ball(0.03, 12), BRASS, { position: [0, 0.01, 0.09], gloss: 0.7 });
}

function createMagnifier(kit: Kit, parent: THREE.Object3D, paw: Vec3) {
  const glass = group(parent, paw, [0, 0, -0.5]);
  stick(kit, glass, [0, -0.16, 0.03], [0, 0.18, 0.03], 0.042, LEATHER);
  kit.add(glass, ring(0.2, 0.036), BRASS, { position: [0, 0.42, 0.03], gloss: 0.6 });
  kit.add(glass, cylinder(0.185, 0.185, 0.02, 36), "#bff0ff", { position: [0, 0.42, 0.03], rotation: [Math.PI / 2, 0, 0], line: 0, opacity: 0.4, glow: 0.6 });
  return glass;
}

/* ---------- the map table ---------- */
const TABLE: Vec3 = [-0.92, 0.64, 0.5]; // middle of the table top
const TILT = 0.62; // the top leans to the viewer, so the map can be read
const MAP = { width: 1.16, height: 0.74 };

/** The cities on the map, [right, up]. A bar of the chart stands on each one. */
const CITIES: { at: [number, number]; height: number; color: string }[] = [
  { at: [-0.42, 0.02], height: 0.3, color: "#4fb8ff" },
  { at: [-0.14, 0.16], height: 0.52, color: "#a78bfa" },
  { at: [0.14, 0.04], height: 0.48, color: "#ffb02e" },
  { at: [0.39, 0.16], height: 0.8, color: "#a5f5cd" },
];
const START: [number, number] = [-0.47, -0.26];

/** From a place on the map to a place in the room. up: distance above the paper */
const fromMap = ([x, y]: [number, number], up = 0): Vec3 => [
  TABLE[0] + x, TABLE[1] + y * Math.sin(TILT) + up * Math.cos(TILT), TABLE[2] - y * Math.cos(TILT) + up * Math.sin(TILT),
];

function createTable(kit: Kit, parent: THREE.Object3D) {
  // one brass leg on a round foot
  const [x, y, z] = [TABLE[0] + 0.24, TABLE[1], TABLE[2] - 0.04];
  kit.add(parent, lathe([[0, 0.1], [0.05, 0.09], [0.12, 0.05], [0.2, 0.02], [0.2, 0]], 32), BRASS, { position: [x, 0, z], gloss: 0.5 });
  stick(kit, parent, [x, 0.06, z], [x, y - 0.08, z], 0.042, BRASS, { gloss: 0.5 });

  const top = group(parent, TABLE, [TILT - Math.PI / 2, 0, 0]); // inside: x right, y up the map, z off the paper
  kit.add(top, slab(1.36, 0.92, 0.06, 0.08), "#9a6238", { position: [0, 0, -0.06] });
  for (const cx of [-1, 1]) for (const cy of [-1, 1]) {
    kit.add(top, ball(0.045, 14), BRASS, { position: [cx * 0.63, cy * 0.41, -0.035], gloss: 0.7, line: 1.4 });
  }

  // the paper. It is made around x = 0, so it can open to both sides
  const map = group(top, [0, 0, 0]);
  kit.add(map, slab(MAP.width, MAP.height, 0.024, 0.02, 0.006), "#fff1cf", { line: 1.4 });
  kit.add(map, slab(MAP.width - 0.09, MAP.height - 0.08, 0.02, 0.04, 0.005), "#58c8e8", { position: [0, 0, 0.008], line: 0, glow: 0.45 });
  for (const gx of [-0.35, -0.12, 0.12, 0.35]) stick(kit, map, [gx, -0.31, 0.02], [gx, 0.31, 0.02], 0.003, "#c9f4ff", { line: 0, glow: 1 });
  for (const gy of [-0.18, 0, 0.18]) stick(kit, map, [-0.51, gy, 0.02], [0.51, gy, 0.02], 0.003, "#c9f4ff", { line: 0, glow: 1 });

  // land and mountains
  const land = group(map, [0, 0, 0.02]);
  for (const [lx, ly, w, h] of [[-0.36, 0.05, 0.16, 0.13], [-0.18, 0.16, 0.17, 0.12], [0.12, 0.02, 0.17, 0.12], [0.35, 0.14, 0.17, 0.14], [-0.42, -0.22, 0.11, 0.1], [0.02, -0.18, 0.17, 0.11]]) {
    kit.add(land, ball(1, 20), "#6fdc8c", { position: [lx, ly, 0], scale: [w, h, 0.022], line: 0, glow: 0.3 });
  }
  for (const [mx, my, size] of [[-0.05, -0.17, 0.1], [0.07, -0.2, 0.075]]) {
    kit.add(land, new THREE.ConeGeometry(size * 0.62, size * 1.3, 18).rotateX(Math.PI / 2), "#7d8cc4", { position: [mx, my, size * 0.6], line: 1.2 });
    kit.add(land, new THREE.ConeGeometry(size * 0.27, size * 0.56, 18).rotateX(Math.PI / 2), "#ffffff", { position: [mx, my, size * 1.0], line: 0, glow: 0.5 });
  }
  // compass
  kit.add(map, ring(0.085, 0.008), "#ffffff", { position: [0.4, -0.2, 0.022], line: 0, glow: 0.8 });
  const needle = group(map, [0.4, -0.2, 0.03]);
  for (const [way, color] of [[1, "#ff5d73"], [-1, "#ffffff"]] as [number, string][]) {
    kit.add(needle, new THREE.ConeGeometry(0.024, 0.075, 4), color, { position: [0, way * 0.036, 0], rotation: [way < 0 ? Math.PI : 0, 0, 0], line: 0, glow: 0.7 });
  }

  // the two rolls at the ends
  const rolls = [-1, 1].map(() => {
    const roll = group(top);
    kit.add(roll, cylinder(0.045, 0.045, MAP.height + 0.02, 20), "#ffe6ad");
    for (const end of [-1, 1]) kit.add(roll, ball(0.04, 14), "#c4573e", { position: [0, end * (MAP.height / 2 + 0.035), 0], line: 1.4 });
    return roll;
  });
  return { map, land, needle, rolls };
}

/** The road from START to every city: small dots, and one light that travels along them */
function createRoute(kit: Kit, parent: THREE.Object3D) {
  const [c1, c2, c3, c4] = CITIES.map((c) => c.at);
  // it passes just in front of each bar, where it can be seen
  const before = ([x, y]: [number, number]): [number, number] => [x, y - 0.12];
  const stops: [number, number][] = [START, before(c1), [-0.28, 0.0], before(c2), [0, -0.03], before(c3), [0.29, -0.03], before(c4)];
  const curve = new THREE.CatmullRomCurve3(stops.map((p) => new THREE.Vector3(...fromMap(p, 0.045))));
  const DOTS = 22;
  const dots = Array.from({ length: DOTS }, (_, i) => {
    const along = i / (DOTS - 1);
    const mesh = kit.add(parent, ball(0.0155, 8), "#ff5d73", { line: 0, glow: 1, live: true });
    mesh.position.copy(curve.getPointAt(along));
    return { along, mesh };
  });
  const light = kit.add(parent, ball(0.036, 14), "#fff3b0", { line: 1.2, glow: 1, live: true });
  // how far along the road each city is
  const reached = [c1, c2, c3, c4].map((c) => {
    const city = new THREE.Vector3(...fromMap(before(c), 0.045));
    let best = 0;
    for (let i = 0; i <= 200; i++) if (curve.getPointAt(i / 200).distanceTo(city) < curve.getPointAt(best).distanceTo(city)) best = i / 200;
    return best;
  });
  return { curve, dots, light, reached };
}

function createChart(kit: Kit, parent: THREE.Object3D) {
  const tops = CITIES.map(({ at, height }): Vec3 => {
    const [x, y, z] = fromMap(at);
    return [x, y + height + 0.1, z];
  });
  const bars = CITIES.map(({ at, color }) => {
    const [x, y, z] = fromMap(at);
    const bar = group(parent, [x, y - 0.05, z]);
    kit.add(bar, slab(0.17, 1, 0.14, 0.035).translate(0, 0.5, 0), color, { gloss: 0.3, glow: 0.22 });
    return bar;
  });
  const dots = tops.map((position) => kit.add(parent, ball(0.042, 16), "#ffffff", { position, glow: 0.6, live: true }));
  const lines = tops.slice(1).map((to, i) => {
    const from = tops[i];
    const line = group(parent, from);
    stick(kit, line, [0, 0, 0], [to[0] - from[0], to[1] - from[1], to[2] - from[2]], 0.015, "#ff7a8a", { line: 1.2, glow: 0.5 });
    return line;
  });
  return { bars, dots, lines };
}

/* ---------- the entrance, in seconds after he is painted ---------- */
const DROP = 0.42; // the rolled map falls on the table
const OPEN = 0.5; // and rolls open
const ROAD_FROM = 0.95;
const ROAD = 1.15; // the light visits all cities
const BAR = 0.45; // a bar grows this long, from the moment the light is there
const LINE_FROM = ROAD_FROM + ROAD + 0.1;
const LINE = 0.16; // each piece of the trend line
const PROUD = LINE_FROM + LINE * 3 + 0.05; // a small hop, and his glasses shine
const ROUND = 4.2; // later: the light makes the trip again every few seconds

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (t: number) => t * t * (3 - 2 * t);
const easeOutBack = (t: number) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
const SMALL = 0.001; // 0 would break the shading

const STANDS_AT = 0.4; // he stands to the right, next to his table
const LEFT_PAW: Vec3 = [-0.66, 0.8, 0.5]; // on the edge of the table
const RIGHT_PAW: Vec3 = [0.76, 0.84, 0.44];

export const createExplorer: CatBuilder = (kit, accent) => {
  const cat = createBaseCat(kit, { coat: COAT, collar: accent, leftPaw: LEFT_PAW, rightPaw: RIGHT_PAW, earSize: 0.8, earPose: EARS, girth: 1.2, muzzle: 0.9, tail: false });
  addPersianFur(kit, cat);
  addClothes(kit, cat, accent);
  const glass = createMagnifier(kit, cat.body, RIGHT_PAW);
  const { map, land, needle, rolls } = createTable(kit, cat.root);
  const { curve, dots, light, reached } = createRoute(kit, cat.root);
  const chart = createChart(kit, cat.root);
  const shine = kit.add(cat.head, starShape(0.1), "#ffffff", { position: [0.37, 0.19, 0.56], line: 0, glow: 1, live: true });

  return {
    ...cat,
    tick(time, since) {
      const t = since - PAINTED_AT; // Infinity while he waits: everything is open and at rest
      const resting = t > PROUD + 0.6;

      // the rolled map hangs in the air while he is painted, falls, and rolls open
      const fall = clamp(t / DROP);
      const bounce = fall < 1 ? 0 : Math.sin(clamp((t - DROP) / 0.22) * Math.PI) * 0.07;
      const above = (1 - fall * fall) * 0.75 + bounce + (t < 0 ? Math.sin(time * 3) * 0.03 : 0);
      const open = clamp(easeOutBack(clamp((t - DROP - 0.08) / OPEN)));
      map.position.z = above;
      map.scale.x = Math.max(SMALL, open);
      map.visible = open > 0.02;
      rolls.forEach((roll, i) => {
        const side = i ? 1 : -1;
        roll.position.set(side * (0.03 + open * (MAP.width / 2 - 0.03)), 0, above + 0.035);
        roll.rotation.y = side * open * 9;
      });
      land.scale.z = Math.max(SMALL, easeOutBack(clamp((t - DROP - OPEN) / 0.35)));
      needle.rotation.z = Math.sin(time * 1.3) * 0.5 + (resting ? 0 : t * 5);

      // the light runs along the road and leaves dots behind
      const trip = resting ? clamp(((time % ROUND) / ROUND) * 2.2) : clamp((t - ROAD_FROM) / ROAD);
      light.visible = trip > 0 && trip < 1;
      if (light.visible) light.position.copy(curve.getPointAt(trip));
      dots.forEach(({ along, mesh }) => {
        mesh.visible = resting || (t > ROAD_FROM && trip >= along);
        const near = light.visible ? Math.max(0, 1 - Math.abs(trip - along) * 9) : 0;
        mesh.scale.setScalar(1 + near * 0.9);
      });

      // every city it reaches grows a bar
      chart.bars.forEach((bar, i) => {
        const grow = clamp((t - ROAD_FROM - reached[i] * ROAD) / BAR);
        const passing = resting && light.visible ? Math.max(0, 1 - Math.abs(trip - reached[i]) * 8) * 0.06 : 0;
        const tall = easeOutBack(grow) * (CITIES[i].height + 0.05 + passing);
        bar.visible = grow > 0;
        bar.scale.y = Math.max(SMALL, tall);
        const dot = clamp((t - LINE_FROM - (i - 1) * LINE) / 0.15);
        chart.dots[i].visible = dot > 0;
        chart.dots[i].scale.setScalar(Math.max(SMALL, easeOutBack(dot) * (1 + passing * 5)));
      });
      chart.lines.forEach((line, i) => {
        const drawn = clamp((t - LINE_FROM - i * LINE) / LINE);
        line.visible = drawn > 0.15;
        line.scale.setScalar(Math.max(SMALL, drawn));
      });

      // he is proud of it
      const hop = clamp((t - PROUD) / 0.45);
      const up = Math.sin(hop * Math.PI);
      const landed = clamp((t - PROUD - 0.45) / 0.25);
      const squash = landed > 0 && landed < 1 ? Math.sin(landed * Math.PI) * 0.05 : 0;
      cat.body.position.set(STANDS_AT, up * 0.14, 0);
      cat.body.scale.set(1 + squash * 0.5, 1 - squash, 1 + squash * 0.5);
      const flash = resting ? clamp((((time + 1) % 5.5) - 4.9) / 0.6) : clamp((t - PROUD) / 0.6);
      const bright = Math.sin(flash * Math.PI);
      shine.visible = bright > 0.02;
      shine.scale.setScalar(Math.max(SMALL, bright));
      shine.rotation.z = flash * 1.6;

      glass.rotation.z = -0.5 + Math.sin(time * 1.7) * 0.08;
      cat.tail.rotation.z = Math.sin(time * 1.4) * 0.06;
    },
  };
};
