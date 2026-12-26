import { levels, skillGroups } from "@/data/skills";

/** Skills in page view: one row per area, one column per level. */
export default function SkillTable() {
  return (
    <>
      {/* Wide screens: a table */}
      <table className="hidden w-full border-collapse text-left align-top md:table">
        <thead>
          <tr className="text-ink-2">
            <th scope="col" className="w-[19%] py-2 pr-4 font-medium">Area</th>
            {levels.map((l) => <th key={l.level} scope="col" className="py-2 pr-4 font-medium">{l.name}</th>)}
          </tr>
        </thead>
        <tbody>
          {skillGroups.map((group) => (
            <tr key={group.id} className="border-t border-line align-top">
              <th scope="row" className="py-2.5 pr-4 font-semibold text-ink">{group.name}</th>
              {levels.map(({ level }) => (
                <td key={level} className={`py-2.5 pr-4 ${level === 3 ? "font-medium text-ink" : "text-ink-2"}`}>
                  {group.skills.filter((s) => s.level === level).map((s) => s.name).join(", ")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {/* Phones: one block per level, because that is what people look for */}
      <dl className="md:hidden">
        {levels.map(({ level, name }) => (
          <div key={level} className="border-t border-line py-3">
            <dt className="font-semibold text-ink">{name}</dt>
            <dd className="mt-0.5 text-ink-2">{skillGroups.flatMap((g) => g.skills.filter((s) => s.level === level).map((s) => s.name)).join(", ")}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
