import Button from "@/components/ui/Button";
import CvButton from "@/components/ui/CvButton";
import { profile } from "@/data/profile";
import BridgeScene from "./BridgeScene";
import FactsCard from "./FactsCard";
import SectionIndex from "./SectionIndex";
import SketchReveal from "./SketchReveal";
import { nameStyle } from "./nameStyle";

/** `plain` is the page view: same content, no scene. */
export default function Hero({ plain = false }: { plain?: boolean }) {
  return (
    <section
      id="home"
      className={`relative flex flex-col overflow-hidden bg-bg font-body ${plain ? "" : "min-h-[100svh]"}`}
    >
      {!plain && (
        <>
          <BridgeScene />
          <SketchReveal />
        </>
      )}

      <div
        className={`relative mx-auto grid w-[min(1240px,100%-40px)] flex-1 items-start gap-9 pt-[150px] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14 lg:pt-[clamp(112px,17svh,168px)] ${plain ? "pb-16" : "pb-[clamp(120px,20svh,190px)]"}`}
      >
        <div>
          <p data-reveal className="mb-3.5 font-semibold text-ink">{profile.roles.join(" · ")}</p>
          <h1 id="hero-name" className={`mb-7 text-ink ${nameStyle}`}>
            <span className="block">{profile.firstName}</span>{" "}
            <span className="block text-accent">{profile.lastName}</span>
          </h1>
          <p data-reveal className="mb-7 max-w-[21em] text-[clamp(1.15rem,1.7vw,1.4rem)] leading-snug text-ink">
            {profile.tagline}
          </p>
          <div data-reveal className="flex flex-wrap gap-3">
            <CvButton label="Download CV" />
            <Button href={plain ? "/#projects" : "#projects"} variant="outline">View projects</Button>
          </div>
        </div>
        <FactsCard />
      </div>

      {!plain && <SectionIndex />}
    </section>
  );
}
