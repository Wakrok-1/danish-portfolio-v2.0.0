"use client";

import { useState } from "react";
import { projects } from "@/data/projects";

const link = "font-semibold text-accent underline decoration-2 underline-offset-4 hover:text-ink";

/**
 * Projects in page view, like a mail app: the list on the left, the one you picked on the right.
 * On a phone the details open under the name.
 */
export default function ProjectBrowser() {
  const [open, setOpen] = useState(projects[0].id);
  return (
    <ul className="relative list-none border-t border-line lg:min-h-[452px] lg:border-t-0">
      {projects.map((p) => {
        const on = p.id === open;
        return (
          <li key={p.id} className="border-b border-line lg:w-[232px] lg:border-b-0">
            <button
              type="button"
              aria-expanded={on}
              aria-controls={`details-${p.id}`}
              onClick={() => setOpen(on && window.innerWidth < 1024 ? "" : p.id)}
              className="group flex w-full items-center justify-between gap-3 py-3 text-left lg:rounded-xl lg:px-3.5 lg:aria-expanded:bg-surface-2"
            >
              <span>
                <span className="block font-semibold text-ink">{p.name}</span>
                <span className="block text-sm text-ink-2">{p.kind}</span>
              </span>
              <span aria-hidden="true" className="text-xl text-ink-2 transition-transform group-aria-expanded:rotate-90 lg:group-aria-expanded:rotate-0">›</span>
            </button>
            <article id={`details-${p.id}`} hidden={!on} aria-label={p.name} className="pb-6 lg:absolute lg:inset-y-0 lg:left-[264px] lg:right-0 lg:rounded-2xl lg:border lg:border-line lg:bg-surface lg:p-6">
              <div className="grid gap-x-7 gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)]">
                <div>
                  <h3 className="hidden font-heading text-xl font-bold text-ink lg:block">{p.name}</h3>
                  <p className="text-lg leading-snug text-ink lg:mt-1">{p.about}</p>
                </div>
                {p.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt={`The first screen of ${p.name}`} width={960} height={540} loading="lazy" className="aspect-video w-full rounded-xl border border-line object-cover" />
                )}
              </div>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 leading-snug text-ink-2 marker:text-ink-3">
                {p.built.map((line) => <li key={line}>{line}</li>)}
              </ul>
              <p className="mt-4 text-ink"><span className="text-ink-2">Made with </span>{p.tools.join(", ")}</p>
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className={link}>Open live site</a>}
                {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className={link}>See the code</a>}
              </p>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
