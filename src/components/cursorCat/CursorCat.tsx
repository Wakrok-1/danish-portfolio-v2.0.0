"use client";

import { useEffect, useRef, useState } from "react";
import CatDrawing from "./CatDrawing";
import "./cursorCat.css";

// The cat hangs on the mouse like on a spring
const STIFFNESS = 180;
const DAMPING = 22;
const MASS = 0.8;
const STEP = 1 / 240; // small fixed steps, so it moves the same on every screen

const REST_AFTER = 200; // no mouse movement for this long: it stops walking
const BLINK = 120;
const CLICK = 350;

/** A cat that runs after the mouse. Nothing is drawn before the mouse moves, and nothing runs while the cat stands still. */
export default function CursorCat() {
  const body = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [here, setHere] = useState(false);
  const [walking, setWalking] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const at = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const speed = { x: 0, y: 0 };
    const goal = { ...at };
    let request = 0;
    let last = 0;
    let rest: ReturnType<typeof setTimeout>;
    let click: ReturnType<typeof setTimeout>;

    const frame = (now: number) => {
      request = 0;
      const steps = Math.min(16, Math.max(1, Math.round((now - last) / 1000 / STEP)));
      last = now;
      for (let i = 0; i < steps; i++) {
        for (const axis of ["x", "y"] as const) {
          speed[axis] += ((STIFFNESS * (goal[axis] - at[axis]) - DAMPING * speed[axis]) / MASS) * STEP;
          at[axis] += speed[axis] * STEP;
        }
      }
      const arrived = Math.abs(goal.x - at.x) + Math.abs(goal.y - at.y) < 0.1 && Math.abs(speed.x) + Math.abs(speed.y) < 1;
      if (arrived) Object.assign(at, goal);
      if (body.current) body.current.style.transform = `translate3d(${at.x}px, ${at.y}px, 0)`;
      if (!arrived) request = requestAnimationFrame(frame);
    };

    const events = new AbortController();
    const on = { signal: events.signal, passive: true };
    window.addEventListener("mousemove", (e) => {
      goal.x = e.clientX - 28;
      goal.y = e.clientY - 40;
      if (!request) {
        last = performance.now();
        request = requestAnimationFrame(frame);
      }
      setStarted(true);
      setHere(true);
      setWalking(true);
      clearTimeout(rest);
      rest = setTimeout(() => setWalking(false), REST_AFTER);
    }, on);
    window.addEventListener("mousedown", () => {
      setClicking(true);
      clearTimeout(click);
      click = setTimeout(() => setClicking(false), CLICK);
    }, on);
    document.addEventListener("mouseleave", () => setHere(false), on);
    document.addEventListener("mouseenter", () => setHere(true), on);
    return () => {
      events.abort();
      cancelAnimationFrame(request);
      clearTimeout(rest);
      clearTimeout(click);
    };
  }, []);

  useEffect(() => {
    if (!here) return;
    let open: ReturnType<typeof setTimeout>;
    const blink = setInterval(() => {
      setBlinking(true);
      open = setTimeout(() => setBlinking(false), BLINK);
    }, 2000 + Math.random() * 4000);
    return () => {
      clearInterval(blink);
      clearTimeout(open);
      setBlinking(false);
    };
  }, [here]);

  if (!started) return null;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <div ref={body} className="cursor-cat" data-walking={walking} data-clicking={clicking} data-blink={blinking}>
      <div className="cursor-cat-show" data-on={here}>
        <div className="cursor-cat-click">
          <div className="cursor-cat-float">
            <CatDrawing walking={walking} still={still} />
          </div>
        </div>
      </div>
    </div>
  );
}
