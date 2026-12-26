"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { classes } from "@/data/classes";

const STEP: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

export default function ClassTabs({ active, onPick }: { active: number; onPick: (index: number) => void }) {
  const row = useRef<HTMLDivElement>(null);

  // On phones the row scrolls sideways, so keep the chosen one in view
  useEffect(() => {
    const tab = row.current?.children[active] as HTMLElement | undefined;
    if (tab) row.current?.scrollTo({ left: tab.offsetLeft - row.current.offsetLeft, behavior: "smooth" });
  }, [active]);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = STEP[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + classes.length) % classes.length;
    onPick(next);
    (row.current?.children[next] as HTMLElement | undefined)?.focus({ preventScroll: true });
  };

  return (
    <div
      ref={row}
      role="tablist"
      aria-label="Classes"
      onKeyDown={onKeyDown}
      className="flex flex-1 gap-2.5 overflow-x-auto [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:overflow-visible"
    >
      {classes.map((item, i) => (
        <button
          key={item.id}
          id={`tab-${item.id}`}
          type="button"
          role="tab"
          aria-selected={i === active}
          aria-controls="class-panel"
          tabIndex={i === active ? 0 : -1}
          onClick={() => onPick(i)}
          className="pointer-events-auto min-h-[64px] flex-none rounded-xl border border-line bg-surface px-3.5 py-2.5 text-left transition-transform duration-200 lg:hover:-translate-y-0.5"
          style={i === active ? { borderColor: item.accent, boxShadow: `inset 0 0 0 2px ${item.accent}` } : undefined}
        >
          <span className="block font-heading font-bold leading-tight text-ink">{item.name}</span>
          <span className="text-sm text-ink-2">{item.nick}</span>
        </button>
      ))}
    </div>
  );
}
