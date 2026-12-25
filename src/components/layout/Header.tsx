import Link from "next/link";
import CvButton from "@/components/ui/CvButton";
import Icon from "@/components/ui/Icon";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";

/** Sticky header, shared by the game view (/) and the page view (/page). */
export default function Header({ view }: { view: "game" | "page" }) {
  const other = view === "game" ? { href: "/page", label: "Page view" } : { href: "/", label: "Game view" };

  return (
    <header
      id="site-header"
      className="intro-hide fixed inset-x-0 top-0 z-50 border-b border-line bg-[var(--header)] backdrop-blur-md"
    >
      <div className="mx-auto flex min-h-[64px] w-[min(1240px,100%-40px)] flex-wrap items-center py-1.5 lg:flex-nowrap lg:gap-1.5">
        <a href="#home" className="mr-auto whitespace-nowrap font-heading text-lg font-bold text-ink">
          {profile.firstName} <span className="text-accent">{profile.lastName}</span>
        </a>

        <nav aria-label="Social links" className="order-last flex w-full justify-between lg:order-none lg:w-auto">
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

        <Link
          href={other.href}
          className="grid min-h-[44px] place-items-center whitespace-nowrap px-3 font-body font-medium text-ink transition-colors hover:text-accent"
        >
          {other.label}
        </Link>
        <ThemeToggle />
        <CvButton label="CV" size="sm" />
      </div>
    </header>
  );
}
