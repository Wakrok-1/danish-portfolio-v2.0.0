import type { Project } from "@/data/projects";
import Button from "@/components/ui/Button";
import SketchArt from "@/components/art/SketchArt";
import { arts } from "./art";
import "./wheel.css";

function Screen({ item }: { item: Project }) {
  return (
    <div className="project-screen relative aspect-video overflow-hidden rounded-2xl border border-line" style={item.image ? undefined : { background: item.accent }}>
      {item.image ? (
        // Already the right size and format, so it can stay a plain picture
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.image} alt={`The first screen of ${item.name}`} width={960} height={540} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      ) : (
        <SketchArt art={arts[item.art]} on className="absolute left-1/2 top-1/2 aspect-[132/122] h-[74%] -translate-x-1/2 -translate-y-1/2" />
      )}
    </div>
  );
}

/** The panel next to the wheel. The full story is further down. */
export default function ProjectInfo({ item }: { item: Project }) {
  return (
    <>
      <Screen item={item} />
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="font-heading text-[clamp(1.6rem,2.3vw,2.1rem)] font-bold leading-[1.1] tracking-tight text-ink">{item.name}</h3>
        <p className="text-ink-2">
          {item.kind}
          {item.status === "in progress" && <span className="ml-2.5 whitespace-nowrap rounded-full border border-line bg-surface px-2.5 py-0.5 text-sm text-ink">In progress</span>}
        </p>
      </div>
      <p className="mt-2 text-lg leading-snug text-ink">{item.about}</p>
      <ul className="mt-3.5 list-none space-y-1.5 text-ink-2">
        {item.built.map((line) => (
          <li key={line} className="relative pl-5 leading-snug">
            <span aria-hidden="true" className="absolute left-0 top-[0.5em] h-2 w-2 rounded-[2px]" style={{ background: item.accent }} />
            {line}
          </li>
        ))}
      </ul>
      <ul aria-label="Tools" className="mt-3.5 flex list-none flex-wrap gap-x-5 gap-y-1 font-medium text-ink">
        {item.tools.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button href="#project-story">
          See how I built it
          <svg viewBox="0 0 20 20" className="ml-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 3 V16 M4.5 11 L10 16.5 L15.5 11" /></svg>
        </Button>
        {item.url && <Button href={item.url} target="_blank" rel="noopener noreferrer" variant="outline">Open live site</Button>}
      </div>
    </>
  );
}
