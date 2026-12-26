"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const HINT_KEY = "view-hint-seen";

function PageIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3 H15 L19 7 V21 H6 Z M9 11 H16 M9 15 H16 M9 7 H11" />
    </svg>
  );
}
function PadIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 7 H17 C20 7 21.5 10 22 14 C22.4 18 19.5 19 17.5 16.5 L16.5 15 H7.5 L6.5 16.5 C4.5 19 1.6 18 2 14 C2.5 10 4 7 7 7 Z M7 11 H10 M8.5 9.5 V12.5 M15.5 11 H15.6 M17.5 12.5 H17.6" />
    </svg>
  );
}

/**
 * The button says what you get, not what you are in: a quick read for people in a hurry,
 * or the game. In the game a small note points at it once per visit.
 */
export default function ViewSwitch({ view }: { view: "game" | "page" }) {
  const [hint, setHint] = useState(false);

  useEffect(() => {
    if (view === "page") return;
    try {
      if (sessionStorage.getItem(HINT_KEY)) return;
    } catch {
      return;
    }
    let hide: ReturnType<typeof setTimeout>;
    // Wait for the intro to end, then a moment more
    const watch = setInterval(() => {
      if (document.documentElement.dataset.intro === "play") return;
      clearInterval(watch);
      hide = setTimeout(() => {
        setHint(true);
        try {
          sessionStorage.setItem(HINT_KEY, "1");
        } catch {
          // then it may show again, no harm
        }
        hide = setTimeout(() => setHint(false), 8000);
      }, 2200);
    }, 400);
    return () => {
      clearInterval(watch);
      clearTimeout(hide);
    };
  }, [view]);

  const game = view === "game";
  return (
    <span className="relative ml-1.5">
      <Link
        href={game ? "/page" : "/"}
        title={game ? "Everything on one simple page" : "Back to the interactive version"}
        className={`flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg border-2 px-3 font-body font-semibold transition-colors ${game ? "border-line bg-surface text-ink hover:border-accent" : "border-accent bg-accent text-on-accent"}`}
      >
        {game ? <PageIcon /> : <PadIcon />}
        {game ? "Quick read" : "Play it"}
      </Link>
      {hint && (
        <span role="status" className="view-hint">
          In a hurry? Get everything on one page.
        </span>
      )}
    </span>
  );
}
