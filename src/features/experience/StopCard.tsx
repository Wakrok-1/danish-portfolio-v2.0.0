import type { Stop } from "@/data/experience";

/** The text of one stop. Used by the story and by the page view. */
export default function StopCard({ stop }: { stop: Stop }) {
  return (
    <>
      <p className="flex items-center gap-2 text-ink-2">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[3px]" style={{ background: stop.accent }} />
        {stop.when}
      </p>
      <h3 className="mt-1 font-heading text-[clamp(1.5rem,2.4vw,2.2rem)] font-bold leading-[1.12] tracking-tight text-ink">{stop.title}</h3>
      <p className="text-lg text-ink">{stop.place}</p>
      <ul className="mt-2.5 list-none space-y-1.5 text-ink-2">
        {stop.points.map((point) => (
          <li key={point} className="relative pl-5 leading-snug">
            <span aria-hidden="true" className="absolute left-0 top-[0.5em] h-2 w-2 rounded-[2px]" style={{ background: stop.accent }} />
            {point}
          </li>
        ))}
      </ul>
    </>
  );
}
