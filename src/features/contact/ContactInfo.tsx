import CvButton from "@/components/ui/CvButton";
import Icon from "@/components/ui/Icon";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import CopyEmail from "./CopyEmail";

/** All the ways to reach me. Shown next to the phone, and on its own in page view. */
export default function ContactInfo({ hint }: { hint?: string }) {
  const facts = profile.facts.filter((f) => f.label === "Open to" || f.label === "Based in");
  return (
    <>
      <h2 className="font-heading text-[clamp(2.4rem,5.2vw,4.6rem)] font-bold leading-[0.98] tracking-tight [text-wrap:balance] text-ink">Got a mission for me?</h2>
      {hint && <p className="mt-4 max-w-[46ch] text-lg text-ink-2">{hint}</p>}
      <dl className="mt-6 max-w-[560px]">
        {facts.map((f) => (
          <div key={f.label} className="grid grid-cols-[88px_minmax(0,1fr)] gap-3 border-t border-line py-2.5">
            <dt className="text-ink-2">{f.label}</dt>
            <dd className="font-medium text-ink">{f.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6"><CopyEmail /></div>
      <ul className="mt-6 flex list-none flex-wrap gap-2.5">
        {socials.map((s) => (
          <li key={s.name}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center gap-2 rounded-lg border border-line bg-surface px-3.5 font-medium text-ink transition-colors hover:border-accent hover:text-accent">
              <Icon name={s.icon} />
              {s.name}
            </a>
          </li>
        ))}
        <li><CvButton label="Download CV" /></li>
      </ul>
    </>
  );
}
