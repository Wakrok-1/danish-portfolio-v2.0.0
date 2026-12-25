"use client";

import { useCallback, useState } from "react";
import { classes } from "@/data/classes";
import CatStage from "./CatStage";
import ClassInfo from "./ClassInfo";
import ClassTabs from "./ClassTabs";

const row = "relative mx-auto w-[min(1240px,100%-40px)] lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]";
const stepButton =
  "pointer-events-auto w-12 flex-none rounded-xl border border-line bg-surface text-xl text-ink lg:hidden";

/** "What I do" in game view: pick a class, its cat steps forward. */
export default function ClassSelect() {
  const [active, setActive] = useState(0);
  const pick = useCallback((i: number) => setActive((i + classes.length) % classes.length), []);
  const item = classes[active];

  return (
    <section
      id="whatido"
      aria-label="What I do"
      className="relative -scroll-mt-20 flex flex-col overflow-hidden bg-bg pb-20 font-body lg:min-h-[100svh] lg:pb-0"
    >
      <CatStage active={active} onPick={pick} />

      {/* These rows sit over the canvas, so clicks pass through except on real controls */}
      <div className={`${row} pointer-events-none pb-[min(108vw,490px)] pt-14 lg:pb-0 lg:pt-[clamp(84px,11svh,120px)]`}>
        <div className="lg:col-start-2">
          <h2 className="mb-2.5 font-heading text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-none tracking-tight text-ink">
            Choose a class
          </h2>
          <p className="text-ink-2">What I do, in four characters. Each one brings a project as proof.</p>
        </div>
      </div>

      <div className={`${row} pointer-events-none order-3 lg:order-none lg:flex-1 lg:items-start lg:py-[clamp(20px,4svh,44px)]`}>
        <div
          key={item.id}
          id="class-panel"
          role="tabpanel"
          aria-labelledby={`tab-${item.id}`}
          className="pointer-events-auto lg:col-start-2 lg:min-h-[390px]"
        >
          <ClassInfo item={item} animate />
        </div>
      </div>

      <div className={`${row} pointer-events-none mb-6 mt-5 lg:mt-0`}>
        <div className="flex gap-2.5 lg:mr-9">
          <button type="button" aria-label="Previous class" className={stepButton} onClick={() => pick(active - 1)}>‹</button>
          <ClassTabs active={active} onPick={pick} />
          <button type="button" aria-label="Next class" className={stepButton} onClick={() => pick(active + 1)}>›</button>
        </div>
      </div>
    </section>
  );
}
