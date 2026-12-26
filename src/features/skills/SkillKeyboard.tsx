"use client";

import { useEffect, useRef, useState } from "react";
import FallingLeaves from "@/components/FallingLeaves";
import { levelName, levels, skillGroups, type Level } from "@/data/skills";
import LevelBars from "./LevelBars";
import { CatHead, CatPaw } from "@/components/cat/PeekingCat";
import { allSkills, useSkillKeys } from "./useSkillKeys";
import "./keyboard.css";

const RESTING = 48; // how far the paw hangs over the edge when it does nothing

/** Tech stack in game view: a keyboard with one key per skill, and a cat that cannot leave it alone. */
export default function SkillKeyboard() {
  const section = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const shoulder = useRef<HTMLSpanElement>(null);
  const keys = useRef<(HTMLButtonElement | null)[]>([]);
  const { active, down, paw, look } = useSkillKeys(section);
  const [arm, setArm] = useState({ length: RESTING, turn: 0 });
  const [gaze, setGaze] = useState({ x: 0, y: 0.6 });
  const [only, setOnly] = useState<Level | null>(null); // light up one level
  const skill = allSkills[active];

  // Point the arm and the eyes at a key, measured from the shoulder
  useEffect(() => {
    const from = shoulder.current;
    const key = keys.current[paw ?? active];
    if (!from || !key) return;
    const x = key.offsetLeft + key.offsetWidth / 2 - from.offsetLeft;
    const y = key.offsetTop + key.offsetHeight / 2 - from.offsetTop;
    setGaze({ x: Math.max(-1, Math.min(1, x / 420)), y: Math.min(1, 0.35 + y / 500) });
    setArm(paw === null ? { length: RESTING, turn: 0 } : { length: Math.hypot(x, y) + 12, turn: (-Math.atan2(x, y) * 180) / Math.PI });
  }, [paw, active]);

  let index = -1;
  return (
    <section ref={section} id="tech" aria-label="Tech stack" className="relative overflow-x-clip bg-bg py-16 font-body lg:-scroll-mt-20 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-12 lg:pt-[104px]">
      <FallingLeaves />
      <div className="relative mx-auto w-[min(1240px,100%-40px)]">
        <h2 className="mb-2.5 font-heading text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-none tracking-tight text-ink">Tech stack</h2>
        <p className="text-ink-2">Press a key, or let the cat do it. He will anyway.</p>

        <div className="contents sm:mt-7 sm:flex sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <div id="skill-screen" className="sticky top-[112px] z-10 mt-5 flex-1 rounded-2xl border border-line bg-surface px-5 py-3.5 sm:static sm:mb-6 sm:mt-0 sm:max-w-[600px] sm:px-6 sm:py-4">
            <div key={active} className="kb-screen flex items-end justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 text-ink-2">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[3px]" style={{ background: skill.group.accent }} />
                  {skill.group.name}
                </p>
                <p className="font-heading text-[clamp(1.5rem,2.3vw,2.1rem)] font-bold leading-tight tracking-tight text-ink">{skill.name}</p>
              </div>
              <div className="pb-1 text-right">
                <p className="text-lg font-semibold text-ink">{levelName(skill.level)}</p>
                <LevelBars level={skill.level} accent={skill.group.accent} />
              </div>
            </div>
          </div>
          <div className="-mb-5 ml-auto mr-[4%] mt-3 w-[132px] sm:ml-0 sm:mt-0 sm:w-[clamp(150px,17vw,210px)]">
            <CatHead lookX={gaze.x} lookY={gaze.y} />
          </div>
        </div>

        <div ref={board} className="kb-case relative rounded-[22px] p-3 pt-[46px] sm:p-4 sm:pt-[56px]">
          {/* Recruiters look for the level first, so each level can light up its own keys */}
          <div role="group" aria-label="Show one level" className="mb-2.5 flex gap-1.5 sm:absolute sm:left-4 sm:top-2 sm:mb-0 sm:gap-2">
            {levels.map(({ level, name }) => (
              <button key={level} type="button" aria-pressed={only === level} onClick={() => setOnly(only === level ? null : level)} className="kb-level flex min-h-[36px] items-center gap-1.5 rounded-full border border-line px-3 text-sm font-medium text-ink-2">
                <LevelBars level={level} small /> {name}
              </button>
            ))}
          </div>

          {skillGroups.map((group) => (
            <ul key={group.id} aria-label={group.name} className="mb-2 flex list-none flex-wrap gap-2 last:mb-0 sm:mb-2.5 sm:gap-2.5">
              {group.skills.map((item) => {
                const i = ++index;
                return (
                  <li key={item.name} className="flex flex-auto">
                    <button
                      ref={(el) => {
                        keys.current[i] = el;
                      }}
                      type="button"
                      aria-pressed={i === active}
                      aria-describedby={i === active ? "skill-screen" : undefined}
                      data-lit={only ? item.level === only : i === active}
                      data-faded={only !== null && item.level !== only}
                      data-down={i === down}
                      className="kb-key w-full"
                      style={{ "--key": group.accent } as React.CSSProperties}
                      onPointerEnter={(event) => event.pointerType === "mouse" && look(i)}
                      onFocus={() => look(i)}
                      onClick={() => look(i)}
                    >
                      {item.name}
                      <LevelBars level={item.level} small />
                    </button>
                  </li>
                );
              })}
            </ul>
          ))}
          {/* The two front paws. The right one does the typing. */}
          <span aria-hidden="true" className="kb-arm right-[calc(4%+88px)] sm:right-[calc(4%+min(12.5vw,164px))]" style={{ height: RESTING }}><CatPaw /></span>
          <span ref={shoulder} aria-hidden="true" className="kb-arm right-[calc(4%+4px)] sm:right-[calc(4%+20px)]" style={{ height: arm.length, transform: `rotate(${arm.turn}deg)` }}><CatPaw /></span>
        </div>
      </div>
    </section>
  );
}
