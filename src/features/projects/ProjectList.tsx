import { projects } from "@/data/projects";
import ProjectInfo from "./ProjectInfo";

/** Projects in page view: everything open, no wheel. */
export default function ProjectList() {
  return (
    <section id="projects" className="bg-bg py-16 font-body">
      <div className="mx-auto w-[min(1240px,100%-40px)]">
        <h2 className="mb-10 font-heading text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-none tracking-tight text-ink">Projects</h2>
        <div className="grid gap-x-14 gap-y-16 lg:grid-cols-2">
          {projects.map((item) => (
            <article key={item.id}>
              <ProjectInfo item={item} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
