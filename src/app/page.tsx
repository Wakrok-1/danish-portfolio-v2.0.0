import Header from "@/components/layout/Header";
import MusicPlayer from "@/components/layout/MusicPlayer";
import CursorCat from "@/components/cursorCat/CursorCat";
import MarqueeBar from "@/components/MarqueeBar";
import ClassSelect from "@/features/classes/ClassSelect";
import ContactPhone from "@/features/contact/ContactPhone";
import Story from "@/features/experience/Story";
import Hero from "@/features/landing/Hero";
import Intro from "@/features/landing/Intro";
import ProjectWheel from "@/features/projects/ProjectWheel";
import SkillKeyboard from "@/features/skills/SkillKeyboard";

/** Game view: every section with its game part. The page view shows the same data as plain text. */
export default function HomePage() {
  return (
    <>
      <Intro />
      <div className="intro-hide">
        <CursorCat />
      </div>
      <Header view="game" />
      <MusicPlayer />

      <main className="relative overflow-x-clip">
        <Hero />

        {/* ── Marquee separator ── */}
        <MarqueeBar />

        {/* ── What I Do ── */}
        <ClassSelect />

        {/* ── Marquee separator (reverse) ── */}
        <MarqueeBar direction="right" />

        {/* ── Projects ── */}
        <ProjectWheel />

        {/* ── Marquee separator ── */}
        <MarqueeBar seconds={71} />

        {/* ── Tech stack ── */}
        <SkillKeyboard />

        {/* ── Experience ── */}
        <Story />

        {/* ── Contact ── */}
        <ContactPhone />

        {/* ── Footer ── */}
        <footer
          className="relative py-8 text-center"
          style={{ borderTop: "1px solid var(--border)", background: "var(--surface)" }}
        >
          <p className="font-mono text-[10px] tracking-[0.15em] uppercase" style={{ color: "var(--text-3)" }}>
            © {new Date().getFullYear()} Danish Raimi · Built with passion
          </p>
          <div className="mt-3 flex items-center justify-center gap-3">
            <div className="h-px w-12" style={{ background: "var(--border-hover)" }} />
            <div className="w-1 h-1 rounded-full" style={{ background: "var(--accent)", boxShadow: "0 0 6px rgba(167,139,250,0.7)" }} />
            <div className="h-px w-12" style={{ background: "var(--border-hover)" }} />
          </div>
        </footer>
      </main>
    </>
  );
}
