import { levelName, skillGroups } from "@/data/skills";
import type { StudyNotes } from "@/lib/studyNotes";
import AuthButton from "./AuthButton";

export default function StudyNotesView({ notes }: { notes: StudyNotes | null }) {
  return (
    <main className="mx-auto w-[min(820px,100%-40px)] py-12 font-body">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-3xl font-bold text-ink">Study notes</h1>
        <AuthButton action="out" />
      </div>
      <p className="mt-2 text-ink-2">For each skill: can I say where I used it, why I chose it, and what went wrong?</p>
      {!notes && <p className="mt-6 font-semibold text-accent">STUDY_NOTES is missing or is not valid JSON. Check it in the Vercel settings.</p>}
      {notes?.questions.map(({ q, a }) => (
        <section key={q} className="mt-8 border-t border-line pt-4">
          <h2 className="font-heading text-lg font-bold text-ink">{q}</h2>
          <p className="mt-1 text-ink">{a}</p>
        </section>
      ))}
      {skillGroups.map((group) => (
        <section key={group.id} className="mt-9">
          <h2 className="font-heading text-xl font-bold text-ink">{group.name}</h2>
          <dl className="mt-2">
            {group.skills.map((skill) => {
              const note = notes?.skills[skill.name];
              return (
                <div key={skill.name} className="grid gap-x-5 border-t border-line py-2.5 sm:grid-cols-[170px_96px_minmax(0,1fr)]">
                  <dt className="font-semibold text-ink">{skill.name}</dt>
                  <dd className="text-ink-2">{levelName(skill.level)}</dd>
                  <dd className={note ? "text-ink" : "text-accent"}>{note ?? "To fill in"}</dd>
                </div>
              );
            })}
          </dl>
        </section>
      ))}
    </main>
  );
}
