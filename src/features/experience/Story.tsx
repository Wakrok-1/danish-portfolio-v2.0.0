"use client";

import { useRef } from "react";
import { useWalk } from "@/components/walk/useWalk";
import "@/components/walk/walk.css";
import SketchArt from "@/components/art/SketchArt";
import { stops } from "@/data/experience";
import Duo from "./duo/Duo";
import ExperienceList from "./ExperienceList";
import { places } from "./places";
import { bridge } from "./places/bridge";
import { trees } from "./places/trees";
import StopCard from "./StopCard";
import "./story.css";

/**
 * Experience in game view: scroll, and I walk my cat through my story.
 * The walk starts with an opening (only shadows), so stop number one is position 1.
 */
export default function Story() {
  const section = useRef<HTMLElement>(null);
  const { at: position, between, moving, back, goTo } = useWalk(section, stops.length + 1);
  const at = position - 1; // -1 is the opening

  return (
    <>
      <section ref={section} id="experience" aria-label="Experience" className="story relative bg-bg font-body" style={{ height: `${(stops.length + 1) * 95}svh` }}>
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <div aria-hidden="true" className="story-world" data-opening={at < 0}>
            <div className="story-sun" style={{ backgroundColor: at < 0 ? "#ff8a3d" : stops[at].accent }} />
            <div className="story-hills" />
            <div className="story-track">
              <div className="story-bridge"><SketchArt art={bridge} on={at > 0} className="h-full w-full" /></div>
              {[-0.66, 1.34, 2.34].map((i) => (
                <div key={i} className="story-place story-trees" style={{ "--i": i } as React.CSSProperties}>
                  <SketchArt art={trees} on={at > i} className="h-full w-full" />
                </div>
              ))}
              {stops.map((stop, i) => (
                <div key={stop.id} className="story-place" data-far={Math.abs(at - i) > 1} style={{ "--i": i } as React.CSSProperties}>
                  <SketchArt art={places[stop.id]} on={at >= i} className="h-full w-full" />
                </div>
              ))}
            </div>
            <div className="story-road" />
            <Duo at={at < 0 ? null : stops[at].id} moving={moving} back={back} />
          </div>

          <div className="relative mx-auto w-[min(1240px,100%-40px)] pt-[124px] lg:pt-[104px]">
            <h2 className="font-heading text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-none tracking-tight text-ink">Experience</h2>
            <div className="mt-4 flex flex-wrap gap-x-1 gap-y-1" role="group" aria-label="Stops">
              {stops.map((stop, i) => (
                <button key={stop.id} type="button" onClick={() => goTo(i + 1)} aria-current={i === at ? "step" : undefined} className="walk-stop min-h-[44px] pr-4 font-medium text-ink-2" style={{ "--stop": stop.accent } as React.CSSProperties}>
                  {stop.short}
                </button>
              ))}
            </div>
            <div className="relative mt-3 max-w-[560px]">
              <p className="walk-card text-lg text-ink-2" data-on={at < 0 && !between} data-past={at >= 0} aria-hidden={at >= 0}>Four stops, a few outfits and one stubborn cat. Scroll, and walk with us.</p>
              {stops.map((stop, i) => (
                <article key={stop.id} className="walk-card" data-on={i === at && !between} data-past={i < at} aria-hidden={i !== at}>
                  <StopCard stop={stop} />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* For visitors who asked for less motion, or have no JavaScript */}
      <div className="story-still">
        <ExperienceList id="experience-list" />
      </div>
    </>
  );
}
