import { skillGroups } from "@/data/skills";

/** Tech stack in page view: every skill with where it was used. */
export default function SkillList() {
  return (
    <section id="tech" className="bg-bg py-16 font-body">
      <div className="mx-auto w-[min(1240px,100%-40px)]">
        <h2 className="mb-10 font-heading text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-none tracking-tight text-ink">Tech stack</h2>
        <div className="grid gap-x-14 gap-y-12 lg:grid-cols-2">
          {skillGroups.map((group) => {
            const more = group.skills.filter((s) => !s.used);
            return (
              <div key={group.id}>
                <h3 className="mb-2 font-heading text-xl font-bold text-ink">{group.name}</h3>
                <dl>
                  {group.skills.filter((s) => s.used).map((s) => (
                    <div key={s.name} className="grid grid-cols-[136px_minmax(0,1fr)] gap-3 border-t border-line py-2.5">
                      <dt className="font-semibold text-ink">{s.name}</dt>
                      <dd className="text-ink-2">{s.used}</dd>
                    </div>
                  ))}
                  {more.length > 0 && (
                    <div className="grid grid-cols-[136px_minmax(0,1fr)] gap-3 border-t border-line py-2.5">
                      <dt className="font-semibold text-ink">Also</dt>
                      <dd className="text-ink-2">{more.map((s) => s.name).join(", ")}</dd>
                    </div>
                  )}
                </dl>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
