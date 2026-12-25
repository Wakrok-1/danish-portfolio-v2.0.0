"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { projects } from "@/data/projects";
import SketchArt from "@/components/art/SketchArt";
import { arts } from "./art";
import { HUB, ROUND, SIZE, angleOf, artPlace, push, shortestTurn, slicePath } from "./wheelShape";

const COUNT = projects.length;
const STEP: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

interface Props {
  active: number;
  /** The slice under the mouse, if any */
  aimed: number | null;
  open: boolean;
  onAim: (index: number | null) => void;
  onPick: (index: number) => void;
}

/** The weapon wheel. Aim to look, click to equip. */
export default function Wheel({ active, aimed, open, onAim, onPick }: Props) {
  const slices = useRef<(SVGGElement | null)[]>([]);
  const shown = aimed ?? active;
  const item = projects[shown];

  // The needle always takes the short way round
  const [turn, setTurn] = useState(angleOf(active, COUNT));
  useEffect(() => setTurn((from) => shortestTurn(from, angleOf(shown, COUNT))), [shown]);

  const onKeyDown = (event: KeyboardEvent, i: number) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      return onPick(i);
    }
    const step = STEP[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (i + step + COUNT) % COUNT;
    onPick(next);
    slices.current[next]?.focus({ preventScroll: true });
  };

  return (
    <div className="wheel relative mx-auto aspect-square w-full max-w-[600px]" data-open={open} style={{ containerType: "inline-size" }}>
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} overflow="visible" role="tablist" aria-label="Projects" className="absolute inset-0 h-full w-full" onPointerLeave={() => onAim(null)}>
        {projects.map((project, i) => {
          const equipped = i === active;
          const d = slicePath(i, COUNT);
          return (
            <g
              key={project.id}
              ref={(el) => {
                slices.current[i] = el;
              }}
              id={`project-${project.id}`}
              role="tab"
              aria-label={project.name}
              aria-selected={equipped}
              aria-controls="project-panel"
              tabIndex={equipped ? 0 : -1}
              className="wheel-slice cursor-pointer"
              data-aimed={i === aimed}
              style={{ transform: equipped ? push(i, COUNT, 14) : undefined, transitionDelay: open ? undefined : "0ms" }}
              onClick={() => onPick(i)}
              onKeyDown={(event) => onKeyDown(event, i)}
              onPointerEnter={(event) => event.pointerType === "mouse" && onAim(i)}
            >
              <path d={d} className="wheel-rim" strokeWidth={ROUND + 4} strokeLinejoin="round" />
              <path d={d} className="wheel-face" strokeWidth={ROUND} strokeLinejoin="round" style={equipped ? { fill: project.accent, stroke: project.accent } : undefined} />
            </g>
          );
        })}

        <g aria-hidden="true">
          <circle cx={SIZE / 2} cy={SIZE / 2} r={HUB} fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
          <g className="wheel-needle" style={{ transform: `rotate(${turn}deg)` }}>
            <circle cx={SIZE / 2} cy={SIZE / 2} r={HUB - 5} fill="none" stroke={item.accent} strokeWidth="6" strokeLinecap="round" pathLength="360" strokeDasharray="58 302" strokeDashoffset="119" />
            <path d={`M${SIZE / 2} ${SIZE / 2 - HUB - 13} l-13 17 h26 Z`} fill={item.accent} stroke={item.accent} strokeWidth="5" strokeLinejoin="round" />
          </g>
        </g>
      </svg>

      {projects.map((project, i) => (
        <div
          key={project.id}
          className="wheel-art pointer-events-none absolute w-[21%]"
          style={{ ...artPlace(i, COUNT, i === active), transitionDelay: open ? `${160 + i * 70}ms` : "0ms" }}
          data-on={i === active}
          data-aimed={i === aimed}
        >
          <SketchArt art={arts[project.art]} on={open && i === active} className="aspect-[132/122] w-full" />
          {/* The equipped one has its full name in the middle of the wheel */}
          <p className="wheel-label absolute inset-x-[-30%] top-full hidden pt-[0.4cqw] text-center text-[clamp(12px,2.5cqw,15px)] font-semibold text-ink-2 sm:block">{project.short}</p>
        </div>
      ))}

      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 grid w-[31%] -translate-x-1/2 -translate-y-1/2 place-items-center text-center">
        <p className="font-heading text-[clamp(15px,4.3cqw,26px)] font-bold leading-[1.1] tracking-tight text-ink">{item.name}</p>
        <p className="mt-[1.4cqw] text-[clamp(12px,2.5cqw,15px)] leading-tight text-ink-2">{shown === active ? "Equipped" : "Click to equip"}</p>
      </div>
    </div>
  );
}
