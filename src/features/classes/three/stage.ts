import * as THREE from "three";
import { classes } from "@/data/classes";
import { createCat } from "./cats";
import type { SharedUniforms, Vec3 } from "./material";
import { createStats } from "./stats";
import { PAINTED, PAINT_DELAY, PAINT_SPEED, SKETCH } from "./timing";

export interface Stage {
  pick: (index: number) => void;
  dispose: () => void;
}

interface Slot { at: Vec3; size: number }

/** First the front, then the three that wait as sketches around it */
const WIDE: Slot[] = [
  { at: [0, 0, 0.6], size: 1 },
  { at: [1.98, 0.5, -0.95], size: 0.33 },
  { at: [1.9, 2.5, -0.95], size: 0.38 },
  { at: [-1.98, 2.45, -0.95], size: 0.38 },
];
const TALL: Slot[] = [
  { at: [0, -0.05, 0.4], size: 0.94 },
  { at: [1.5, 2.42, -0.95], size: 0.32 },
  { at: [1.62, 0.55, -0.95], size: 0.27 },
  { at: [-1.5, 2.42, -0.95], size: 0.32 },
];
const WIDE_FROM = 1024; // same width as Tailwind's lg

const LONG_AGO = 99;

/** Moves a towards b, at the same speed on slow and fast screens */
const follow = (a: number, b: number, speed: number, dt: number) => a + (b - a) * (1 - Math.exp(-speed * dt));
const clamp = (n: number, low = 0, high = 1) => Math.min(high, Math.max(low, n));

export function createStage(canvas: HTMLCanvasElement, first: number, onPick: (index: number) => void): Stage {
  const root = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const density = window.devicePixelRatio || 1;
  // very sharp screens hide jagged edges by themselves, so they skip the extra smoothing
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: density < 2, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(density, 1.5));
  const stats = createStats(renderer);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  const shared: SharedUniforms = {
    paper: { value: new THREE.Color() },
    pen: { value: new THREE.Color() },
    rim: { value: new THREE.Color("#c9b4ff") },
    res: { value: new THREE.Vector2(1, 1) },
  };
  const cats = classes.map((item) => createCat(item, shared));
  cats.forEach((cat) => scene.add(cat.holder));

  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.72, 96), new THREE.MeshBasicMaterial({ color: classes[first].accent }));
  disc.position.set(0, 1.38, -1.1);
  scene.add(disc);

  let slots = WIDE;
  let current = -1; // nobody is picked until the section is on screen
  let wanted = first;
  const slotOf = (i: number) => slots[(i - (current < 0 ? first : current) + classes.length) % classes.length];
  const state = cats.map((_, i) => {
    const slot = slotOf(i);
    return { x: slot.at[0], y: slot.at[1], z: slot.at[2], size: slot.size, turn: 0, reveal: SKETCH, since: Infinity, hop: LONG_AGO };
  });

  let visible = false;
  let request = 0;
  let last = 0;
  let time = 0;
  let spin = 0; // how far the visitor turned the front cat
  let spinSpeed = 0;
  const look = { x: 0, y: 0 };
  const aim = { x: 0, y: 0 };
  let drag: { x: number; spin: number; moved: number; lastX: number; lastTime: number } | null = null;

  const wake = () => {
    if (!request) request = requestAnimationFrame(frame);
  };

  /** Slow device? Try a lower resolution, but only keep it if it really helps. */
  const pace = { total: 0, frames: 0, before: 0, done: false };
  const fullRatio = renderer.getPixelRatio();
  const keepPace = (elapsed: number) => {
    if (pace.done || elapsed > 250) return; // over 250 ms: the tab was hidden or the section was off screen
    pace.total += elapsed;
    if (++pace.frames < 60) return;
    const average = pace.total / pace.frames;
    pace.total = pace.frames = 0;
    const ratio = renderer.getPixelRatio();
    if (pace.before && average > pace.before * 0.9) {
      renderer.setPixelRatio(fullRatio); // no real gain, so sharp is better
      pace.done = true;
      resize();
    } else if (average > 24 && ratio > 0.75) {
      pace.before = average;
      renderer.setPixelRatio(Math.max(0.75, ratio * 0.8));
      resize();
    } else {
      pace.before = 0;
    }
  };

  const readTheme = () => {
    shared.paper.value.set(getComputedStyle(root).getPropertyValue("--bg").trim());
    shared.pen.value.set(root.dataset.theme === "light" ? "#5a45a8" : "#b9add6");
    wake();
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const wide = window.innerWidth >= WIDE_FROM;
    slots = wide ? WIDE : TALL;
    renderer.setSize(width, height, false);
    shared.res.value.set(width, height);
    camera.aspect = width / height;
    camera.position.set(0, 2, wide ? Math.max(11.2, 17.36 / camera.aspect) : Math.max(10.6, 9.4 / camera.aspect));
    camera.lookAt(0, 1.12, 0);
    // on wide screens the text sits on the right, so move the picture to the left
    camera.setViewOffset(width, height, wide ? width * 0.19 : 0, height * (wide ? 0.025 : 0.015), width, height);
    wake();
  };

  function moveCat(i: number, dt: number) {
    const cat = cats[i];
    const s = state[i];
    const front = i === current;
    const slot = slotOf(i);
    const speed = calm ? 60 : 4.2;
    s.x = follow(s.x, slot.at[0], speed, dt);
    s.y = follow(s.y, slot.at[1], speed, dt);
    s.z = follow(s.z, slot.at[2], speed, dt);
    s.size = follow(s.size, slot.size, speed, dt);
    s.turn = follow(s.turn, front ? 0 : -Math.sign(s.x || 1) * 0.35, 4, dt);
    s.since += dt;
    s.hop += dt;

    if (calm) s.reveal = front ? PAINTED : SKETCH;
    else if (front) s.reveal = Math.min(PAINTED, s.reveal + (s.since > PAINT_DELAY ? dt * PAINT_SPEED : 0));
    else s.reveal = Math.max(SKETCH, s.reveal - dt * 6);

    const float = calm ? 0 : Math.sin(time * 1.1 + i * 1.7) * 0.05 * (front ? 0.35 : 1);
    cat.holder.position.set(s.x, s.y + float, s.z);
    cat.holder.scale.setScalar(s.size);
    cat.holder.rotation.y = s.turn + (front ? spin : 0);

    // hop when picked, then breathe
    const hop = clamp((s.hop - 0.2) / 0.62);
    const stretch =
      1 + (hop > 0 && hop < 1 ? Math.cos(hop * Math.PI * 2) * -0.07 + 0.03 : 0) + (calm ? 0 : Math.sin(time * 2.3 + i) * 0.008);
    cat.root.position.y = front ? Math.sin(hop * Math.PI) * 0.42 : 0;
    cat.root.scale.set(1 / Math.sqrt(stretch), stretch, 1 / Math.sqrt(stretch));

    cat.head.rotation.set(
      front ? look.y * 0.28 : 0,
      (front ? look.x * 0.5 : 0) + Math.sin(time * 0.7 + i) * 0.04,
      Math.sin(time * 0.9 + i * 2) * 0.03,
    );
    cat.irises.forEach((iris) => iris.position.set(front ? look.x * 0.028 : 0, front ? -look.y * 0.03 : 0, 0));
    const blink = !calm && (time + i * 1.3) % 4.2 < 0.13 ? 0.08 : 1;
    cat.eyes.forEach((eye) => (eye.scale.y = blink));
    cat.tail.rotation.set(0, Math.sin(time * 1.7 + i) * 0.22, Math.sin(time * 1.3 + i) * 0.08);
    cat.tick(calm ? 1.2 : time, front && !calm ? s.since : Infinity);

    cat.uniforms.reveal.value = s.reveal;
    cat.holder.updateMatrixWorld(true);
    cat.uniforms.toCat.value.copy(cat.holder.matrixWorld).invert();
  }

  function frame(now: number) {
    request = 0;
    const dt = clamp((now - last) / 1000, 0, 0.05);
    if (!calm) keepPace(now - last);
    last = now;
    time += dt;
    look.x = follow(look.x, aim.x, 5, dt);
    look.y = follow(look.y, aim.y, 5, dt);
    if (!drag) {
      spin += spinSpeed * dt;
      spinSpeed *= Math.exp(-3 * dt);
      spin = follow(spin, 0, 1.6, dt);
    }
    cats.forEach((_, i) => moveCat(i, dt));
    if (current >= 0) {
      disc.material.color.lerp(cats[current].accent, 1 - Math.exp(-5 * dt));
      const grow = 1 - (1 - clamp(state[current].since / 0.7)) ** 3;
      disc.scale.setScalar(calm ? 1 : 0.86 + 0.14 * grow + Math.sin(grow * Math.PI) * 0.05);
    }
    renderer.render(scene, camera);
    stats?.frame();
    if (visible && (!calm || time < 1.5)) wake();
  }

  const show = (i: number) => {
    if (i === current) return;
    if (current >= 0) state[current].since = Infinity;
    current = i;
    state[i].since = 0;
    state[i].hop = 0;
    spin = 0;
    spinSpeed = 0;
    if (calm) time = 0;
    wake();
  };

  /* ---------- pointer: drag to turn, click a sketch to pick it ---------- */
  const ray = new THREE.Raycaster();
  const point = new THREE.Vector2();
  const targets = cats.map((cat) => cat.target);
  const under = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    point.set(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2);
    ray.setFromCamera(point, camera);
    const [hit] = ray.intersectObjects(targets, false);
    return hit ? targets.indexOf(hit.object as (typeof targets)[number]) : -1;
  };
  const events = new AbortController();
  const on = { signal: events.signal };

  canvas.addEventListener("pointerdown", (e) => {
    drag = { x: e.clientX, spin, moved: 0, lastX: e.clientX, lastTime: e.timeStamp };
    canvas.setPointerCapture(e.pointerId);
  }, on);
  canvas.addEventListener("pointermove", (e) => {
    if (!drag) {
      const i = under(e);
      canvas.style.cursor = i < 0 ? "default" : i === current ? "grab" : "pointer";
      return;
    }
    canvas.style.cursor = "grabbing";
    const distance = e.clientX - drag.x;
    drag.moved = Math.max(drag.moved, Math.abs(distance));
    spin = THREE.MathUtils.euclideanModulo(drag.spin + distance * 0.011 + Math.PI, Math.PI * 2) - Math.PI;
    spinSpeed = ((e.clientX - drag.lastX) * 0.011) / Math.max(0.008, (e.timeStamp - drag.lastTime) / 1000);
    drag.lastX = e.clientX;
    drag.lastTime = e.timeStamp;
  }, on);
  canvas.addEventListener("pointerup", (e) => {
    if (drag && drag.moved < 6) {
      const i = under(e);
      if (i === current) state[i].hop = 0;
      else if (i >= 0) onPick(i);
    }
    drag = null;
  }, on);
  canvas.addEventListener("pointercancel", () => (drag = null), on);
  window.addEventListener("pointermove", (e) => {
    if (!visible) return;
    const box = canvas.getBoundingClientRect();
    const middle = box.left + box.width * (slots === WIDE ? 0.31 : 0.5);
    aim.x = clamp((e.clientX - middle) / (box.width * 0.4), -1, 1);
    aim.y = clamp((e.clientY - (box.top + box.height * 0.42)) / (box.height * 0.45), -1, 1);
  }, on);

  /* ---------- only draw while the section is on screen ---------- */
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) return;
    last = performance.now();
    show(wanted);
    wake();
  }, { threshold: 0.12 });
  const size = new ResizeObserver(resize);
  const theme = new MutationObserver(readTheme);
  readTheme();
  seen.observe(canvas);
  size.observe(canvas);
  theme.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  return {
    pick(i) {
      wanted = i;
      if (current >= 0) show(i);
    },
    dispose() {
      cancelAnimationFrame(request);
      request = -1; // wake() does nothing from now on
      events.abort();
      stats?.remove();
      seen.disconnect();
      size.disconnect();
      theme.disconnect();
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      });
      renderer.dispose();
    },
  };
}
