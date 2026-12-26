"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import type { Demo } from "@/data/projectStories";

type Of<K extends Demo["kind"]> = Extract<Demo, { kind: K }>;
const late = (i: number, start = 0.45, step = 0.28) => ({ animationDelay: `${start + i * step}s` });

function Talk({ demo }: { demo: Of<"talk"> }) {
  return (
    <div className="space-y-2.5">
      {demo.lines.map((line, i) => (
        <p key={line.text} className={`demo-in w-fit max-w-[86%] rounded-2xl px-4 py-2.5 leading-snug ${line.me ? "ml-auto rounded-br-md bg-[var(--mark)] font-medium text-[#130b2b]" : "rounded-bl-md bg-surface-2 text-ink"}`} style={late(i, 0.45, 0.55)}>
          {line.text}
        </p>
      ))}
    </div>
  );
}

function Compare({ demo }: { demo: Of<"compare"> }) {
  return (
    <div className="space-y-3">
      {demo.rows.map((row, i) => (
        <div key={row.from} className="demo-in rounded-xl bg-surface-2 px-4 py-3" style={late(i, 0.45, 0.6)}>
          <p className="text-sm text-ink-2">{row.from}</p>
          <p className="text-lg text-ink">
            {row.text.split("*").map((part, n) => (n % 2 ? <mark key={part} className="rounded bg-[var(--mark)] px-1 text-[#130b2b]">{part}</mark> : part))}
          </p>
        </div>
      ))}
      <p className="demo-in leading-snug text-ink-2" style={late(2, 0.45, 0.6)}>{demo.note}</p>
    </div>
  );
}

/** 12 camera frames. One or two closed ones are a blink. Most of them closed means the eyes are away. */
function Frames() {
  const [shut, setShut] = useState([4, 5]);
  const away = shut.length > 6;
  const flip = (i: number) => setShut((now) => (now.includes(i) ? now.filter((n) => n !== i) : [...now, i]));
  return (
    <div>
      <div className="grid grid-cols-6 gap-2">
        {Array.from({ length: 12 }, (_, i) => {
          const closed = shut.includes(i);
          return (
            <button key={i} type="button" onClick={() => flip(i)} aria-pressed={closed} aria-label={`Frame ${i + 1}, eyes ${closed ? "closed" : "open"}`} className="demo-in grid aspect-square place-items-center rounded-lg bg-surface-2 text-ink transition-colors hover:bg-line" style={late(i, 0.4, 0.06)}>
              <svg viewBox="0 0 40 40" className="w-[72%]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                {closed ? <path d="M6 19 Q20 29 34 19 M11 25 L8 29 M20 27 V32 M29 25 L32 29" /> : <><path d="M4 20 Q20 4 36 20 Q20 36 4 20 Z" /><circle cx="20" cy="20" r="5.5" fill="var(--mark)" /></>}
              </svg>
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-lg font-semibold text-ink" aria-live="polite">{away ? "Looking away" : shut.length ? "Just a blink. Eye contact is fine" : "Eye contact is fine"}</p>
      <p className="text-ink-2">Try it: tap the frames to close or open the eyes.</p>
    </div>
  );
}

function Bars({ demo }: { demo: Of<"bars"> }) {
  return (
    <div>
      <p className="mb-3 font-semibold text-ink">{demo.title} <span className="font-normal text-ink-2">({demo.note.toLowerCase()})</span></p>
      {demo.bars.map((bar, i) => (
        <div key={bar.name} className="mb-3">
          <p className="flex justify-between text-ink"><span>{bar.name}</span><span className="font-semibold">{bar.value}</span></p>
          <div className="mt-1 h-3 overflow-hidden rounded-full bg-surface-2"><div className="demo-bar h-full rounded-full bg-[var(--mark)]" style={{ width: `${bar.value}%`, ...late(i, 0.4, 0.15) }} /></div>
        </div>
      ))}
    </div>
  );
}

function Flow({ demo }: { demo: Of<"flow"> }) {
  return (
    <ol className="list-none">
      {demo.steps.map((step, i) => (
        <li key={i} className="demo-in relative flex gap-3.5 pb-3.5 last:pb-0" style={late(i, 0.4, 0.32)}>
          {i < demo.steps.length - 1 && <span aria-hidden="true" className="absolute bottom-[-2px] left-[13px] top-[28px] w-[3px] bg-[var(--mark)] opacity-50" />}
          <span aria-hidden="true" className="grid h-[29px] w-[29px] flex-none place-items-center rounded-full bg-[var(--mark)] text-sm font-bold text-[#130b2b]">{i + 1}</span>
          <span className="leading-snug"><b className="block font-semibold text-ink">{step.name}</b><span className="text-ink-2">{step.does}</span></span>
        </li>
      ))}
    </ol>
  );
}

function Fixes({ demo }: { demo: Of<"fixes"> }) {
  return (
    <div className="space-y-4">
      {demo.fixes.map((fix, i) => (
        <div key={fix.broke} className="demo-in overflow-hidden rounded-xl bg-surface-2" style={late(i, 0.45, 0.6)}>
          <p className="border-l-4 border-[#ff5d73] px-4 py-2.5 leading-snug text-ink-2"><span className="block text-sm font-semibold text-ink">What broke</span>{fix.broke}</p>
          <p className="border-l-4 border-[#3fcf93] px-4 py-2.5 leading-snug text-ink"><span className="block text-sm font-semibold">The fix</span>{fix.fixed}</p>
        </div>
      ))}
    </div>
  );
}

function Ticks({ demo }: { demo: Of<"ticks"> }) {
  return (
    <ul className="list-none space-y-2.5">
      {demo.items.map((item, i) => (
        <li key={item} className="demo-in flex items-start gap-3 rounded-xl bg-surface-2 px-4 py-3 leading-snug text-ink" style={late(i, 0.4, 0.25)}>
          <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="var(--mark)" /><path d="M5.5 10.5 L9 13.8 L14.8 7" fill="none" stroke="#130b2b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Picks the right demo for a step */
export default function DemoCard({ demo, item }: { demo: Demo; item: Project }) {
  switch (demo.kind) {
    case "talk": return <Talk demo={demo} />;
    case "compare": return <Compare demo={demo} />;
    case "frames": return <Frames />;
    case "bars": return <Bars demo={demo} />;
    case "flow": return <Flow demo={demo} />;
    case "fixes": return <Fixes demo={demo} />;
    case "ticks": return <Ticks demo={demo} />;
    case "picture":
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={item.image} alt={`The first screen of ${item.name}`} width={960} height={540} loading="lazy" className="aspect-video w-full rounded-lg object-cover" />;
  }
}
