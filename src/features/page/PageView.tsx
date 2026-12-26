import CvButton from "@/components/ui/CvButton";
import CopyEmail from "@/features/contact/CopyEmail";
import { classes } from "@/data/classes";
import { stops } from "@/data/experience";
import { certificates, degree } from "@/data/learning";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import Block from "./Block";
import ProjectBrowser from "./ProjectBrowser";
import SideMenu from "./SideMenu";
import SkillTable from "./SkillTable";

const menu = [
  { id: "home", label: "Overview" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "tech", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
const jobs = stops.filter((s) => s.id === "factory" || s.id === "office").reverse();
const row = "grid gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[176px_minmax(0,1fr)]";

/** Page view: for people in a hurry. A menu that stays, short rows, and nothing to play. */
export default function PageView() {
  return (
    <div className="mx-auto w-[min(1240px,100%-40px)] font-body lg:grid lg:grid-cols-[212px_minmax(0,1fr)] lg:gap-16">
      <aside className="sticky top-[105px] z-20 -mx-5 border-b border-line bg-bg px-5 py-1.5 lg:top-[65px] lg:-ml-3 lg:mr-0 lg:h-[calc(100svh-65px)] lg:border-b-0 lg:px-0 lg:pt-11">
        <SideMenu items={menu} />
      </aside>

      <main className="pt-8 lg:pt-11">
        <section id="home" className="scroll-mt-[168px] pb-14 lg:scroll-mt-[96px]">
          <h1 className="font-heading text-[clamp(2.1rem,4vw,3.1rem)] font-bold leading-[1.05] tracking-tight text-ink">{profile.fullName}</h1>
          <p className="mt-1.5 text-xl text-ink">{profile.roles.join(" · ")}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3"><CvButton label="Download CV" /></div>
          <dl className="mt-7 grid gap-x-10 sm:grid-cols-2">
            {profile.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[80px_minmax(0,1fr)] gap-3 border-t border-line py-3">
                <dt className="text-ink-2">{f.label}</dt>
                <dd className="text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
          <h2 className="mt-9 font-heading text-2xl font-bold tracking-tight text-ink">What I do</h2>
          <dl className="mt-4 grid gap-x-10 sm:grid-cols-2">
            {classes.map((c) => (
              <div key={c.id} className="border-t border-line py-3.5">
                <dt className="font-semibold text-ink">{c.name}</dt>
                <dd className="mt-0.5 leading-snug text-ink-2">{c.pitch}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Block id="experience" title="Experience" note="Newest first.">
          {jobs.map((job) => (
            <article key={job.id} className={row}>
              <p className="text-ink-2">{job.when}</p>
              <div>
                <h3 className="text-lg font-semibold leading-snug text-ink">{job.title}</h3>
                <p className="text-ink">{job.place}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 leading-snug text-ink-2 marker:text-ink-3">
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </Block>

        <Block id="projects" title="Projects" note="Pick one to see what it does.">
          <ProjectBrowser />
        </Block>

        <Block id="tech" title="Skills">
          <SkillTable />
        </Block>

        <Block id="education" title="Education and certificates">
          <div className={row}>
            <p className="text-ink-2">{degree.year}</p>
            <div>
              <h3 className="text-lg font-semibold leading-snug text-ink">{degree.name}</h3>
              <p className="text-ink">{degree.school}</p>
              <p className="mt-1 text-ink-2">{degree.notes}</p>
            </div>
          </div>
          {certificates.map((c) => (
            <div key={c.name} className={`${row} !py-2.5`}>
              <p className="text-ink-2">{c.year}</p>
              <p className="text-ink">{c.name} <span className="text-ink-2">{c.by}</span></p>
            </div>
          ))}
        </Block>

        <Block id="contact" title="Contact" note={`${profile.facts.find((f) => f.label === "Open to")?.value}. ${profile.facts.find((f) => f.label === "Based in")?.value}`}>
          <CopyEmail />
          <ul className="mt-5 flex list-none flex-wrap gap-x-7 gap-y-1">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center font-semibold text-accent underline decoration-2 underline-offset-4 hover:text-ink">{s.name}</a>
              </li>
            ))}
          </ul>
        </Block>
      </main>
    </div>
  );
}
