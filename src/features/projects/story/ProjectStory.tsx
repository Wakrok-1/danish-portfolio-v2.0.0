"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useWalk } from "@/components/walk/useWalk";
import "@/components/walk/walk.css";
import Button from "@/components/ui/Button";
import type { Project } from "@/data/projects";
import { projectStories, type StoryStep } from "@/data/projectStories";
import DemoCard from "./demos";
import "./projectStory.css";

const APART = 1.32; // distance between two cards, in card widths
const WAVE = 58; // the road goes up and down by this much

function Links({ item, className }: { item: Project; className: string }) {
  if (!item.url) return null;
  return (
    <div className={`flex-wrap gap-3 ${className}`}>
      <Button href={item.url} target="_blank" rel="noopener noreferrer">Open live site</Button>
      {item.code && <Button href={item.code} target="_blank" rel="noopener noreferrer" variant="outline">See the code</Button>}
    </div>
  );
}

function StepText({ step }: { step: StoryStep }) {
  return (
    <>
      <h3 className="font-heading text-[clamp(1.55rem,3.2vw,3rem)] font-bold leading-[1.06] tracking-tight text-ink [text-wrap:balance]">{step.title}</h3>
      <p className="mt-3 max-w-[40ch] text-[clamp(1.02rem,1.35vw,1.2rem)] leading-snug text-ink-2 lg:mt-4">{step.text}</p>
    </>
  );
}

/**
 * The story of the equipped project: scrolling follows a line over a map, from the pain to the
 * result. Every stop is a small demo that turns from a sketch to colour when the line gets there.
 */
export default function ProjectStory({ item }: { item: Project }) {
  const steps = projectStories[item.id];
  const section = useRef<HTMLElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const road = useRef<SVGPathElement>(null);
  const spark = useRef<HTMLSpanElement>(null);
  const [card, setCard] = useState(440); // width of a card

  useEffect(() => {
    const fit = () => setCard(window.innerWidth < 1024 ? Math.min(440, window.innerWidth * 0.82) : Math.min(580, window.innerWidth * 0.385));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const place = (i: number) => ({ x: i * card * APART, y: i % 2 ? WAVE : -WAVE });
  const bend = card * APART * 0.5;
  const path = steps.map((_, i) => {
    const to = place(i);
    if (!i) return `M${to.x} ${to.y}`;
    const from = place(i - 1);
    return `C${from.x + bend} ${from.y} ${to.x - bend} ${to.y} ${to.x} ${to.y}`;
  }).join(" ");

  // The camera rides on the end of the line
  const onMove = useCallback((position: number) => {
    const line = road.current;
    if (!line || !world.current || !spark.current) return;
    const at = line.getPointAtLength((line.getTotalLength() * position) / (steps.length - 1));
    world.current.style.transform = `translate3d(${-at.x}px, ${-at.y}px, 0)`;
    spark.current.style.transform = `translate(${at.x}px, ${at.y}px)`;
    line.style.strokeDashoffset = String(steps.length - 1 - position);
  }, [steps.length]);
  const { at, between, goTo } = useWalk(section, steps.length, onMove);

  // A new width moves everything, so ask for a fresh position
  useEffect(() => {
    window.dispatchEvent(new Event("scroll"));
  }, [card]);

  const mark = { "--mark": item.accent } as React.CSSProperties;
  return (
    <>
      <section ref={section} id="project-story" aria-label={`How I built ${item.name}`} className="pstory relative bg-bg font-body" style={{ ...mark, height: `${steps.length * 85}svh` }}>
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <div className="pstory-map">
            <div ref={world} className="absolute left-1/2 top-1/2 h-0 w-0 will-change-transform">
              <div aria-hidden="true" className="pstory-dots" />
              <svg width="1" height="1" overflow="visible" aria-hidden="true" className="absolute left-0 top-0" fill="none" strokeLinecap="round">
                <path d={path} stroke="var(--text-3)" strokeWidth="3" strokeDasharray="2 14" />
                <path ref={road} d={path} stroke="var(--mark)" strokeWidth="7" pathLength={steps.length - 1} strokeDasharray={steps.length - 1} strokeDashoffset={steps.length - 1} />
              </svg>
              <span ref={spark} aria-hidden="true" className="pstory-spark" />
              {steps.map((step, i) => {
                const { x, y } = place(i);
                return (
                  <div key={step.label} className="pstory-card" data-on={i <= at} aria-hidden={i !== at} inert={i !== at} style={{ width: card, left: x, top: y }}>
                    <p className="pstory-label">{step.label}</p>
                    {/* Mounted when the line arrives, so its little animation starts then */}
                    <div className="pstory-inside">{i <= at ? <DemoCard demo={step.demo} item={item} /> : <span className="pstory-number">{i + 1}</span>}</div>
                    {i === steps.length - 1 && <Links item={item} className="pstory-links mt-4 flex lg:hidden" />}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pointer-events-none relative mx-auto flex h-full w-[min(1240px,100%-40px)] flex-col pt-[118px] lg:justify-center lg:pt-[64px]">
            <div className="pointer-events-auto lg:w-[43%]">
              <p className="text-ink-2">How I built <b className="font-semibold text-ink">{item.name}</b></p>
              <div className="mt-1 flex whitespace-nowrap" role="group" aria-label="Steps">
                {steps.map((step, i) => (
                  <button key={step.label} type="button" onClick={() => goTo(i)} aria-current={i === at ? "step" : undefined} aria-label={step.label} className="walk-stop min-h-[40px] pr-3 text-[15px] font-medium text-ink-2" style={{ "--stop": item.accent } as React.CSSProperties}>
                    <span className={i === at ? "" : "hidden xl:inline"}>{step.label}</span>
                  </button>
                ))}
              </div>
              <div className="relative mt-3 min-h-[190px] lg:mt-6 lg:min-h-[330px]">
                {steps.map((step, i) => (
                  <article key={step.label} className="walk-card" data-on={i === at && !between} data-past={i < at} aria-hidden={i !== at} inert={i !== at}>
                    <StepText step={step} />
                    {i === steps.length - 1 && <Links item={item} className="mt-6 hidden lg:flex" />}
                  </article>
                ))}
              </div>
              <p className="hidden gap-5 lg:flex">
                <a href="#projects" className="min-h-[44px] content-center font-medium text-ink-2 underline underline-offset-4 hover:text-ink">Back to the wheel</a>
                <a href="#tech" className="min-h-[44px] content-center font-medium text-ink-2 underline underline-offset-4 hover:text-ink">Skip to tech stack</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For visitors who asked for less motion, or have no JavaScript */}
      <section className="pstory-still bg-bg pb-20 font-body" style={mark} aria-label={`How I built ${item.name}`}>
        <div className="mx-auto w-[min(1240px,100%-40px)] space-y-14">
          {steps.map((step, i) => (
            <div key={step.label} className="grid items-center gap-x-14 gap-y-5 lg:grid-cols-2">
              <div>
                <StepText step={step} />
                {i === steps.length - 1 && <Links item={item} className="mt-5 flex" />}
              </div>
              <div className="rounded-2xl border border-line bg-surface p-5"><DemoCard demo={step.demo} item={item} /></div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
