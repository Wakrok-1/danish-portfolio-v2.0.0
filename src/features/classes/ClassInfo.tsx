import type { SkillClass } from "@/data/classes";

/** The text of one class. Used by the panel in game view and by the list in page view. */
export default function ClassInfo({ item, animate = false }: { item: SkillClass; animate?: boolean }) {
  const enter = (order: number) =>
    animate
      ? { className: "animate-fade-in [animation-fill-mode:both]", style: { animationDelay: `${120 + order * 60}ms` } }
      : {};

  return (
    <>
      <div {...enter(0)}>
        <p className="font-semibold text-ink-2">{item.nick}</p>
        <h3 className="mb-3.5 mt-0.5 font-heading text-[clamp(1.6rem,2.3vw,2.1rem)] font-bold leading-[1.1] tracking-tight text-ink">
          {item.name}
        </h3>
      </div>
      <div {...enter(1)}>
        <p className="mb-5 text-lg leading-normal text-ink">{item.pitch}</p>
      </div>
      <div {...enter(2)}>
        <div className="rounded-2xl border border-line bg-surface px-5 pb-5 pt-4">
          <p className="text-sm text-ink-3">Proof</p>
          <h4 className="mb-1.5 mt-0.5 font-heading text-xl font-bold leading-snug text-ink">
            {item.proof.url ? (
              <a
                href={item.proof.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[3px] underline-offset-[5px]"
                style={{ textDecorationColor: item.accent }}
              >
                {item.proof.name}
              </a>
            ) : (
              item.proof.name
            )}
          </h4>
          <p className="text-ink-2">{item.proof.about}</p>
        </div>
      </div>
      <div {...enter(3)}>
        <ul aria-label="Tools" className="mt-4 flex list-none flex-wrap gap-x-5 gap-y-1 font-medium text-ink">
          {item.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
