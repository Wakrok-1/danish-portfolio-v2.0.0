import SketchArt from "@/components/art/SketchArt";
import { stops } from "@/data/experience";
import { places } from "./places";
import StopCard from "./StopCard";

/** Experience in page view: newest first, everything open. */
export default function ExperienceList({ id = "experience" }: { id?: string }) {
  return (
    <section id={id} className="bg-bg py-16 font-body">
      <div className="mx-auto w-[min(1240px,100%-40px)]">
        <h2 className="mb-8 font-heading text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-none tracking-tight text-ink">Experience</h2>
        {[...stops].reverse().filter((stop) => stop.id !== "signpost").map((stop) => (
          <article key={stop.id} className="grid items-center gap-x-12 gap-y-6 border-t border-line py-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,300px)]">
            <div><StopCard stop={stop} /></div>
            <SketchArt art={places[stop.id]} on className="aspect-[360/260] w-full max-w-[300px]" />
          </article>
        ))}
      </div>
    </section>
  );
}
