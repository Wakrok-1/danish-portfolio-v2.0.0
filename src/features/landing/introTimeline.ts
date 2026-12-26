/**
 * Loading → intro → landing, as one readable sequence.
 * Uses the browser's own Web Animations API, so it needs no library.
 */
export interface IntroHandle {
  skip: () => void;
  cancel: () => void;
  /** true when it played (or was skipped) to the end, false when cancelled */
  finished: Promise<boolean>;
}

const EASE_OUT = "cubic-bezier(.22,1,.36,1)";
const EASE_IN_OUT = "cubic-bezier(.76,0,.18,1)";
const TASK_TIMEOUT = 4000;

/** Guide lines, in percent of the screen. They all lead to the centre frame. */
const LINES = [
  "M0 0 38 38", "M100 0 62 38", "M0 100 38 62", "M100 100 62 62",
  "M0 38 38 38", "M62 62 100 62", "M38 0 38 38", "M62 0 62 38", "M50 0 50 38",
  "M74 100 74 56 69 56", "M8 20C10 84 50 88 66 62",
];

const byId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Intro: #${id} is missing`);
  return el;
};

export function playIntro(tasks: Promise<unknown>[]): IntroHandle {
  const root = document.documentElement;
  const running: Animation[] = [];
  let skipped = false;
  let cancelled = false;

  const animate = (el: Element, frames: Keyframe[], options: KeyframeAnimationOptions) => {
    const animation = el.animate(frames, { fill: "both", easing: EASE_OUT, ...options });
    running.push(animation);
    if (skipped) animation.finish();
    return animation.finished;
  };

  /** Step 1: the counter follows finished tasks. It is never a fake timer. */
  const load = () =>
    new Promise<void>((resolve, reject) => {
      let finished = 0;
      let shown = 0;
      tasks.forEach((task) => {
        const timeout = new Promise((r) => setTimeout(r, TASK_TIMEOUT));
        Promise.race([task, timeout]).catch(() => {}).then(() => finished++);
      });
      const timer = setInterval(() => {
        if (cancelled) {
          clearInterval(timer);
          reject(new Error("cancelled"));
          return;
        }
        const target = (finished / tasks.length) * 100;
        shown = skipped ? 100 : Math.min(target, shown + 4);
        byId("intro-count").textContent = String(Math.floor(shown)).padStart(2, "0");
        byId("intro-bar").style.transform = `scaleX(${shown / 100})`;
        if (shown >= 100) {
          clearInterval(timer);
          resolve();
        }
      }, 28);
    });

  const drawLines = (width: number, height: number) => {
    const svg = byId("intro-lines");
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.replaceChildren(
      ...LINES.map((line, i) => {
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        const d = line.replace(/([\d.]+) ([\d.]+)/g, (_, x, y) => `${(x * width) / 100} ${(y * height) / 100}`);
        path.setAttribute("d", d);
        path.setAttribute("pathLength", "1");
        path.style.strokeDasharray = "1";
        animate(path, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1100, delay: i * 45 });
        return path;
      }),
    );
    svg.style.opacity = "1";
  };

  const run = async () => {
    const hero = byId("home");
    const name = byId("hero-name");
    const frame = byId("intro-frame");
    const title = byId("intro-title");
    const reveals = [...hero.querySelectorAll("[data-reveal]")];
    window.scrollTo({ top: 0, behavior: "instant" });

    await load();
    await animate(byId("intro-loader"), [{ opacity: 1 }, { opacity: 0 }], { duration: 350 });
    byId("intro-bar").style.opacity = "0";

    // Step 2: measure the centre frame and the spot where the real name sits
    const width = window.innerWidth;
    const height = window.innerHeight;
    const frameWidth = Math.max(width * 0.24, 260);
    const frameHeight = height * 0.24;
    const left = (width - frameWidth) / 2;
    const top = height * 0.38;

    const target = name.getBoundingClientRect();
    const word = document.createRange();
    word.selectNodeContents(name.firstElementChild!);
    const scale = Math.min((frameWidth - 48) / word.getBoundingClientRect().width, (frameHeight - 36) / target.height);
    const small = `translate(${left + 24}px,${top + (frameHeight - target.height * scale) / 2}px) scale(${scale})`;
    const full = `translate(${target.left}px,${target.top}px) scale(1)`;

    drawLines(width, height);
    // Moved with transform, so the browser does not count it as a page that jumps
    const box = { width: `${frameWidth}px`, height: `${frameHeight}px`, transform: `translate(${left}px,${top}px)` };
    animate(frame, [{ ...box, opacity: 0 }, { ...box, opacity: 1 }], { duration: 500, delay: 350 });

    title.style.width = `${target.width}px`;
    title.style.transform = small;
    animate(title, [{ opacity: 0 }, { opacity: 1 }], { duration: 10, delay: 500 });
    await Promise.all(
      [...title.querySelectorAll("[data-letter]")].map((letter, i) =>
        animate(letter, [{ transform: "translateY(110%)" }, { transform: "none" }], { duration: 650, delay: 520 + i * 45 }),
      ),
    );
    await animate(frame, [{ ...box, opacity: 1 }, { ...box, opacity: 1 }], { duration: 420 });

    // Step 3: the landing page fades in as a sketch and the name flies to its place.
    // SketchReveal starts painting it as soon as showPage() ends the intro.
    name.style.visibility = "hidden";
    hero.style.zIndex = "70";
    hero.style.height = "100svh";
    reveals.forEach((el) => animate(el, [{ opacity: 0 }, { opacity: 0 }], { duration: 1 }));
    const grow = { duration: 1150, easing: EASE_IN_OUT };
    animate(frame, [{ ...box, opacity: 1 }, { width: `${width}px`, height: `${height}px`, transform: "translate(0px,0px)", opacity: 0 }], grow);
    animate(byId("intro-lines"), [{ opacity: 1 }, { opacity: 0 }], { duration: 600 });
    const ink = getComputedStyle(root).getPropertyValue("--text");
    animate(title, [{ transform: small, color: "#fff" }, { transform: full, color: ink }], grow);
    animate(hero, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, easing: "ease" });
    await animate(byId("intro-stage"), [{ opacity: 1 }, { opacity: 1 }], { duration: grow.duration });

    showPage();
    reveals.forEach((el, i) =>
      animate(el, [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], {
        duration: 650, delay: i * 80, fill: "backwards",
      }),
    );
    animate(byId("site-header"), [{ transform: "translateY(-100%)" }, { transform: "none" }], {
      duration: 600, fill: "backwards",
    });
  };

  /** Removes every trace of the intro. Also the safety net if a step fails. */
  const showPage = () => {
    delete root.dataset.intro;
    running.splice(0).forEach((a) => a.cancel());
    const hero = document.getElementById("home");
    const name = document.getElementById("hero-name");
    hero?.style.removeProperty("z-index");
    hero?.style.removeProperty("height");
    name?.style.removeProperty("visibility");
  };

  const finished = run().then(
    () => true,
    (error) => {
      if (cancelled) return false;
      console.error(error);
      showPage();
      return true;
    },
  );

  return {
    skip: () => {
      skipped = true;
      running.forEach((a) => a.finish());
    },
    cancel: () => {
      cancelled = true;
      running.splice(0).forEach((a) => a.cancel());
    },
    finished,
  };
}
