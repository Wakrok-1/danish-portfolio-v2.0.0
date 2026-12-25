import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { levelName, skillGroups } from "@/data/skills";
import { studyNotes } from "@/data/study";

export const metadata: Metadata = { title: "Study notes", robots: { index: false, follow: false } };

/**
 * My own page, to prepare for interviews. The public site answers with a 404.
 * It opens on my laptop (npm run dev) and on Vercel preview links, which need my login.
 */
export default function StudyPage() {
  if (process.env.VERCEL_ENV === "production") notFound();
  return (
    <main className="mx-auto w-[min(820px,100%-40px)] py-12 font-body">
      <h1 className="font-heading text-3xl font-bold text-ink">Study notes</h1>
      <p className="mt-2 text-ink-2">Only for me. For each skill: can I say where I used it, why I chose it, and what went wrong?</p>
      {skillGroups.map((group) => (
        <section key={group.id} className="mt-9">
          <h2 className="font-heading text-xl font-bold text-ink">{group.name}</h2>
          <dl className="mt-2">
            {group.skills.map((s) => (
              <div key={s.name} className="grid gap-x-5 border-t border-line py-2.5 sm:grid-cols-[150px_96px_minmax(0,1fr)]">
                <dt className="font-semibold text-ink">{s.name}</dt>
                <dd className="text-ink-2">{levelName(s.level)}</dd>
                <dd className={studyNotes[s.name] ? "text-ink" : "text-accent"}>{studyNotes[s.name] ?? "Gap: where did I use this?"}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </main>
  );
}
