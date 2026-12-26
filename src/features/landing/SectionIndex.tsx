import { sections } from "@/data/sections";

export default function SectionIndex() {
  return (
    <nav aria-label="Sections" data-reveal className="relative bg-bg pb-6">
      <ul className="mx-auto grid w-[min(1240px,100%-40px)] list-none grid-cols-2 gap-x-6 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="block border-t-2 border-line py-3.5 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
