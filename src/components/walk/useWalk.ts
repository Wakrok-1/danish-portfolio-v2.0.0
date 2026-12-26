"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * Turns the scroll position inside a tall section into a walk from stop to stop.
 * The position goes straight into the CSS variable --walk (0 = first stop, 1 = second...),
 * so React only has to work when a new stop is reached.
 */
export function useWalk(section: RefObject<HTMLElement | null>, count: number, onMove?: (position: number) => void) {
  const move = useRef(onMove);
  useEffect(() => {
    move.current = onMove;
  });
  const [at, setAt] = useState(0);
  const [between, setBetween] = useState(false); // far from any stop
  const [walk, setWalk] = useState<{ moving: boolean; back: boolean }>({ moving: false, back: false });
  const last = useRef(-1);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    let frame = 0;
    let rest: ReturnType<typeof setTimeout>;

    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const way = box.height - window.innerHeight;
      if (way <= 0) return;
      const progress = Math.min(1, Math.max(0, -box.top / way));
      // He stays a moment at every stop: the walk is slow near whole numbers
      const raw = progress * (count - 1);
      const stop = Math.min(count - 2, Math.floor(raw));
      const part = Math.min(1, Math.max(0, (raw - stop - 0.2) / 0.6));
      const position = stop + part * part * (3 - 2 * part);
      const outside = box.top > window.innerHeight || box.bottom < 0;
      if (outside && position === last.current) return; // somewhere else on the page, nothing to do
      el.style.setProperty("--walk", position.toFixed(4));
      move.current?.(position);
      setAt(Math.round(position));
      setBetween(Math.abs(position - Math.round(position)) > 0.14);

      const step = last.current < 0 ? 0 : position - last.current;
      last.current = position;
      if (Math.abs(step) < 0.0004) return;
      setWalk((now) => (now.moving && now.back === step < 0 ? now : { moving: true, back: step < 0 }));
      clearTimeout(rest);
      rest = setTimeout(() => setWalk((now) => ({ ...now, moving: false })), 140);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(rest);
    };
  }, [section, count]);

  /** Scrolls the page to a stop */
  const goTo = (i: number) => {
    const el = section.current;
    if (!el) return;
    const way = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (way * i) / (count - 1), behavior: "smooth" });
  };

  return { at, between, ...walk, goTo };
}
