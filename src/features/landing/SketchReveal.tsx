"use client";

import { useEffect, useRef } from "react";
import { createSketchRenderer } from "./sketchRenderer";

const BLOOM_MS = 2600; // how long the colour takes to spread after the intro
const SCROLL_START = 0.06; // ignore the first bit of scrolling
const SCROLL_RANGE = 0.72; // part of the hero's height that takes the colour away again
const FOLLOW = 0.14; // how softly the effect follows the scroll

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * A line drawing over the scene that burns open from the moon.
 * It opens when the intro ends, and closes again while the hero scrolls away.
 * With no WebGL or with reduced motion it stays empty and the scene simply shows.
 */
export default function SketchReveal() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = document.getElementById("home");
    const scene = document.querySelector<SVGElement>("#bridge-scene");
    const moon = document.getElementById("moon");
    if (!canvas || !hero || !scene || !moon) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const introPlaying = () => root.dataset.intro === "play";
    const renderer = createSketchRenderer(canvas);
    if (!renderer) return;

    let bloomStart = introPlaying() ? Infinity : -Infinity;
    let scrolled = 1;
    let request = 0;

    const scrollTarget = () =>
      1 - clamp((window.scrollY / (hero.offsetHeight * SCROLL_RANGE) - SCROLL_START) / (1 - SCROLL_START));

    const frame = (now: number) => {
      request = 0;
      const target = scrollTarget();
      scrolled += (target - scrolled) * FOLLOW;
      if (Math.abs(target - scrolled) < 0.002) scrolled = target;

      const q = Math.min(clamp((now - bloomStart) / BLOOM_MS), scrolled);
      renderer.draw(q, now / 1000);

      // Keep going only while something moves and the hero is on screen
      const onScreen = window.scrollY < hero.offsetHeight;
      const moving = q < 1 || scrolled !== target;
      if (onScreen && moving && bloomStart !== Infinity) wake();
    };
    const wake = () => {
      if (!request) request = requestAnimationFrame(frame);
    };
    const capture = () => {
      renderer.capture(scene, moon).then(wake, () => {
        canvas.style.display = "none"; // never leave the scene covered
      });
    };

    // <html> already says when the intro ends and which theme is on, so just listen to it
    const attributes = new MutationObserver((changes) => {
      if (changes.some((c) => c.attributeName === "data-theme")) capture();
      if (bloomStart === Infinity && !introPlaying()) {
        bloomStart = performance.now();
        wake();
      }
    });
    attributes.observe(root, { attributes: true, attributeFilter: ["data-intro", "data-theme"] });

    let resizeTimer: ReturnType<typeof setTimeout>;
    const size = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(capture, 120);
    });
    size.observe(hero); // also fires once at the start, which takes the first picture

    const onLost = () => {
      canvas.style.display = "none";
    };
    canvas.addEventListener("webglcontextlost", onLost);
    window.addEventListener("scroll", wake, { passive: true });

    return () => {
      attributes.disconnect();
      size.disconnect();
      clearTimeout(resizeTimer);
      cancelAnimationFrame(request);
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("scroll", wake);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
