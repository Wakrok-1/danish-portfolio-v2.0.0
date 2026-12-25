"use client";

import { useEffect, useRef } from "react";
import type { Stage } from "./three/stage";

/** The canvas. Three.js is only downloaded when this section is getting close. */
export default function CatStage({ active, onPick }: { active: number; onPick: (index: number) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<Stage | null>(null);
  const latest = useRef({ active, onPick });

  useEffect(() => {
    latest.current = { active, onPick };
    stage.current?.pick(active);
  }, [active, onPick]);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let gone = false;
    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        const { createStage } = await import("./three/stage");
        if (gone) return;
        try {
          const made = await createStage(el, latest.current.active, (i) => latest.current.onPick(i));
          if (gone) made.dispose();
          else {
            stage.current = made;
            made.pick(latest.current.active); // someone may have picked another one while it was loading
          }
        } catch (error) {
          console.warn("The 3D stage could not start, the text still works.", error);
        }
      },
      { rootMargin: "600px" },
    );
    near.observe(el);
    return () => {
      gone = true;
      near.disconnect();
      stage.current?.dispose();
      stage.current = null;
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="absolute inset-x-0 top-[138px] h-[min(106vw,480px)] w-full touch-pan-y lg:inset-0 lg:h-full"
    />
  );
}
