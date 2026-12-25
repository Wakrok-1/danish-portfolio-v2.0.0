"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { INTRO_KEY } from "@/lib/boot";
import LoadingScreen from "./LoadingScreen";
import { playIntro, type IntroHandle } from "./introTimeline";
import { nameStyle } from "./nameStyle";

/** What the loading screen really waits for. */
const loadTasks = () => [
  document.fonts.ready,
  import("@/components/ProjectWheel"),
  new Promise<void>((done) => {
    if (document.readyState === "complete") done();
    else window.addEventListener("load", () => done(), { once: true });
  }),
];

export default function Intro() {
  const [done, setDone] = useState(false);
  const handle = useRef<IntroHandle | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "play") {
      setDone(true);
      return;
    }
    const intro = playIntro(loadTasks());
    handle.current = intro;
    intro.finished.then((completed) => {
      if (!completed) return; // cancelled because the component unmounted
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        // Storage can be blocked. The intro just plays again next time.
      }
      setDone(true);
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") intro.skip();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      intro.cancel();
    };
  }, []);

  if (done) return null;

  return (
    <div className="intro-only">
      <div id="intro-stage" className="fixed inset-0 z-[60] bg-black text-white">
        <svg id="intro-lines" className="absolute inset-0 h-full w-full opacity-0" fill="none" stroke="#fff" strokeOpacity=".38" aria-hidden="true" />
        <LoadingScreen />
        <button
          type="button"
          onClick={() => handle.current?.skip()}
          className="absolute bottom-5 right-5 min-h-[44px] px-2 font-body text-[#b9b0d0]"
        >
          Skip
        </button>
      </div>
      <div id="intro-frame" className="pointer-events-none fixed z-[80] border border-white/60 opacity-0" />
      <div id="intro-title" aria-hidden="true" className={`pointer-events-none fixed left-0 top-0 z-[81] origin-top-left text-white opacity-0 ${nameStyle}`}>
        {[profile.firstName, profile.lastName].map((word, row) => (
          <span key={word} className={`block overflow-hidden pr-[.06em] ${row ? "text-accent" : ""}`}>
            {[...word].map((letter, i) => (
              <i key={i} data-letter className="inline-block not-italic">{letter}</i>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
