"use client";

import { useEffect, useRef, useState } from "react";

const SONG = "/audio/relaxed.mp3";
const VOLUME = 0.2;

/** Plays only when clicked. The file is not even downloaded before the first click. */
export default function MusicPlayer() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => () => audio.current?.pause(), []);

  const toggle = async () => {
    if (!audio.current) {
      audio.current = new Audio(SONG);
      audio.current.loop = true;
      audio.current.volume = VOLUME;
    }
    if (playing) {
      audio.current.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.current.play();
      setPlaying(true);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  };

  const label = failed ? "Music unavailable" : playing ? "Pause music" : "Play music";

  return (
    <button
      type="button"
      onClick={toggle}
      className="intro-hide fixed bottom-3 right-3 z-40 flex min-h-[44px] items-center gap-2.5 rounded-lg border border-line bg-surface px-4 font-body text-sm font-medium text-ink lg:bottom-5 lg:right-5"
    >
      <span className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
        {[0, 0.2, 0.4].map((delay) => (
          <i
            key={delay}
            className="h-[5px] w-[3px] rounded-sm bg-accent"
            style={playing ? { animation: `equalizer .7s ease-in-out ${delay}s infinite alternate` } : undefined}
          />
        ))}
      </span>
      <span className="sr-only lg:not-sr-only">{label}</span>
    </button>
  );
}
