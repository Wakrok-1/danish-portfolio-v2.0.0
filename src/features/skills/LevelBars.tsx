import type { Level } from "@/data/skills";

/** Three steps, filled up to the level. The word next to it (or the label) says the same. */
export default function LevelBars({ level, accent = "currentColor", small }: { level: Level; accent?: string; small?: boolean }) {
  return (
    <span aria-hidden="true" className={`inline-flex items-end ${small ? "gap-[2px]" : "gap-1"}`}>
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={small ? "w-[3px] rounded-[1px]" : "w-3 rounded-[2px]"}
          style={{ height: n * (small ? 4 : 7), background: accent, opacity: n <= level ? 1 : 0.22 }}
        />
      ))}
    </span>
  );
}
