import CvButton from "@/components/ui/CvButton";
import Icon from "@/components/ui/Icon";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import LampCord from "./LampCord";
import ViewSwitch from "./ViewSwitch";
import "./header.css";

/** Sticky header, shared by the game view (/) and the page view (/page). */
export default function Header({ view }: { view: "game" | "page" }) {
  return (
    <header
      id="site-header"
      className="intro-hide fixed inset-x-0 top-0 z-50 border-b border-line bg-[var(--header)]"
    >
      <div className="mx-auto flex min-h-[64px] w-[min(1240px,100%-40px)] flex-wrap items-center py-1.5 lg:flex-nowrap lg:gap-1.5">
        <a href="#home" className="mr-auto whitespace-nowrap font-heading text-lg font-bold text-ink">
          {profile.firstName} <span className="text-accent">{profile.lastName}</span>
        </a>

        <nav aria-label="Social links" className="order-last flex w-full justify-between pr-11 lg:order-none lg:w-auto lg:pr-0">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              title={s.name}
              className="grid h-11 w-11 place-items-center rounded-lg text-ink-2 transition-colors hover:text-accent"
            >
              <Icon name={s.icon} />
            </a>
          ))}
        </nav>

        <span className="hidden sm:block"><CvButton label="CV" size="sm" /></span>
        <ViewSwitch view={view} />
        <LampCord />
      </div>
    </header>
  );
}
