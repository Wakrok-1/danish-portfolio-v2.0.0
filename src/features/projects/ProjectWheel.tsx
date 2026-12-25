"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import ProjectInfo from "./ProjectInfo";
import ProjectStory from "./story/ProjectStory";
import Wheel from "./Wheel";

/** Projects in game view: one weapon wheel, one slice per project, and the story of the equipped one under it. */
export default function ProjectWheel() {
  const [active, setActive] = useState(0);
  const [aimed, setAimed] = useState<number | null>(null);
  const [open, setOpen] = useState(true); // open from the start, so it also works without JavaScript
  const section = useRef<HTMLElement>(null);
  const item = projects[active];

  // If the visitor is still above it, close the wheel and let it open in front of them
  useEffect(() => {
    const el = section.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOpen(false);
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setOpen(true);
        seen.disconnect();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <>
      <section ref={section} id="projects" aria-label="Projects" className="relative overflow-hidden bg-bg pb-20 pt-14 font-body lg:-scroll-mt-20 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-10 lg:pt-[104px]">
        <div className="mx-auto grid w-[min(1240px,100%-40px)] items-center gap-x-20 gap-y-8 sm:gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-y-6">
          <div>
            <h2 className="mb-2.5 font-heading text-[clamp(2rem,3vw,2.7rem)] font-bold leading-[1.05] tracking-tight text-ink">Things I build and develop</h2>
            <p className="text-ink-2">Equip one and experience how it works.</p>
          </div>

          <div className="relative mx-auto aspect-square w-[92%] max-w-[600px] lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div aria-hidden="true" className="wheel-disc absolute inset-[-4%] sm:inset-[-6%] rounded-full" style={{ backgroundColor: item.accent }} />
            <Wheel active={active} aimed={aimed} open={open} onAim={setAimed} onPick={setActive} />
          </div>

          <div
            id="project-panel"
            role="tabpanel"
            aria-labelledby={`project-${item.id}`}
            className="project-panel lg:min-h-[640px]"
            data-dim={aimed !== null && aimed !== active}
          >
            <div key={item.id} className="project-enter">
              <ProjectInfo item={item} />
            </div>
          </div>
        </div>
      </section>
      <ProjectStory key={item.id} item={item} />
    </>
  );
}
