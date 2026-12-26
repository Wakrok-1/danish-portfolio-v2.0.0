"use client";

import { useRef } from "react";
import { THEME_KEY } from "@/lib/boot";

/**
 * Light and dark mode as a lamp with a cord. Everybody knows what to do with a cord.
 * The theme lives on <html data-theme>, so CSS lights the lamp and no React state is needed.
 */
export default function LampCord() {
  const cord = useRef<HTMLSpanElement>(null);

  const pull = () => {
    cord.current?.animate(
      [{ transform: "none" }, { transform: "translateY(15px)", offset: 0.35 }, { transform: "translateY(-4px)", offset: 0.7 }, { transform: "none" }],
      { duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 420, easing: "ease-out" },
    );
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  };

  return (
    <button type="button" onClick={pull} aria-label="Pull the lamp cord: switch between light and dark" title="Pull for light or dark" className="lamp relative grid h-11 w-11 flex-none place-items-center">
      <svg viewBox="0 0 44 44" aria-hidden="true" className="h-11 w-11" strokeLinecap="round" strokeLinejoin="round">
        <path className="lamp-beam" d="M14 27 L3 44 L41 44 L30 27 Z" />
        <path d="M22 0 V10" stroke="var(--text-3)" strokeWidth="2.5" />
        <circle className="lamp-bulb" cx="22" cy="27" r="5.5" />
        <path d="M17 10 H27 L34 26 H10 Z" fill="var(--accent)" stroke="var(--text)" strokeWidth="2" />
      </svg>
      <span ref={cord} aria-hidden="true" className="lamp-cord" />
    </button>
  );
}
