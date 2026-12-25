import { classes } from "@/data/classes";
import ClassInfo from "./ClassInfo";

/** "What I do" in page view: everything open, no 3D. */
export default function ClassList() {
  return (
    <section id="whatido" className="bg-bg py-16 font-body">
      <div className="mx-auto w-[min(1240px,100%-40px)]">
        <h2 className="mb-10 font-heading text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-none tracking-tight text-ink">
          What I do
        </h2>
        <div className="grid gap-x-14 gap-y-12 lg:grid-cols-2">
          {classes.map((item) => (
            <article key={item.id}>
              <ClassInfo item={item} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
