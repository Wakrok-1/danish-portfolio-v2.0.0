import { profile } from "@/data/profile";

export default function FactsCard() {
  return (
    <aside
      aria-label="Summary"
      data-reveal
      className="rounded-2xl border border-line bg-surface px-6 pb-2 pt-6 shadow-[0_24px_60px_rgba(0,0,0,0.24)]"
    >
      <div className="flex items-center gap-3.5 pb-5">
        <svg viewBox="0 0 60 60" className="h-[60px] w-[60px] flex-none rounded-xl" aria-hidden="true">
          <rect width="60" height="60" fill="var(--accent)" />
          <path d="M12 60C12 44 20 40 30 40s18 4 18 20Z" fill="var(--on-accent)" />
          <circle cx="30" cy="25" r="11" fill="var(--on-accent)" />
        </svg>
        <div>
          <p className="font-heading text-lg font-bold leading-tight text-ink">{profile.fullName}</p>
          <p className="text-sm text-ink-3">{profile.status}</p>
        </div>
      </div>
      <dl>
        {profile.facts.map((fact) => (
          <div key={fact.label} className="grid grid-cols-[84px_minmax(0,1fr)] gap-3 border-t border-line py-3">
            <dt className="text-[15px] text-ink-3">{fact.label}</dt>
            <dd className="text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
