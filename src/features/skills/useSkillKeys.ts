"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { skillGroups } from "@/data/skills";

export const allSkills = skillGroups.flatMap((group) => group.skills.map((skill) => ({ ...skill, group })));

const CAT_EVERY = 2700; // the cat taps a key this often
const VISITOR_FIRST = 7000; // and waits this long after the visitor did something
const REACH = 330; // time for the paw to get there
const HOLD = 230;

/**
 * Which key is lit, which one is pressed down and where the paw is.
 * Keys get pressed by the mouse, by the visitor's own keyboard, or by the cat.
 */
export function useSkillKeys(section: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0);
  const [down, setDown] = useState<number | null>(null);
  const [paw, setPaw] = useState<number | null>(null);
  const quietUntil = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const stopCat = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPaw(null);
    setDown(null);
  }, []);

  /** The visitor looks at a key */
  const look = useCallback((i: number) => {
    quietUntil.current = performance.now() + VISITOR_FIRST;
    stopCat();
    setActive(i);
  }, [stopCat]);

  /** The cat reaches for a key, presses it and pulls back */
  const tap = useCallback((i: number) => {
    stopCat();
    setPaw(i);
    timers.current = [
      setTimeout(() => {
        setDown(i);
        setActive(i);
      }, REACH),
      setTimeout(() => {
        setDown(null);
        setPaw(null);
      }, REACH + HOLD),
    ];
  }, [stopCat]);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let clock: ReturnType<typeof setInterval> | undefined;
    let last = 0;

    // Typing a letter goes through the skills that start with it
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || !/^[a-z.]$/i.test(event.key)) return;
      const letter = event.key.toLowerCase();
      const matches = allSkills.flatMap((s, i) => (s.name.toLowerCase().startsWith(letter) ? [i] : []));
      if (!matches.length) return;
      last = matches[(matches.indexOf(last) + 1) % matches.length];
      look(last);
      setDown(last);
      timers.current = [setTimeout(() => setDown(null), 160)];
    };
    const catTurn = () => {
      if (document.hidden || performance.now() < quietUntil.current) return;
      let next = last;
      while (next === last || !allSkills[next].used) next = Math.floor(Math.random() * allSkills.length);
      last = next;
      tap(next);
    };
    const stop = () => {
      clearInterval(clock);
      window.removeEventListener("keydown", onKey);
      stopCat();
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        stop();
        if (!entry.isIntersecting) return;
        window.addEventListener("keydown", onKey);
        if (!calm) clock = setInterval(catTurn, CAT_EVERY);
      },
      { rootMargin: "-25% 0px -25% 0px" },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      stop();
    };
  }, [section, look, tap, stopCat]);

  return { active, down, paw, look, tap };
}
