import FallingLeaves from "@/components/FallingLeaves";
import Header from "@/components/layout/Header";
import MusicPlayer from "@/components/layout/MusicPlayer";
import { CursorCat } from "@/components/lazy";
import MarqueeBar from "@/components/MarqueeBar";
import TechStack from "@/components/TechStack";
import ClassSelect from "@/features/classes/ClassSelect";
import Hero from "@/features/landing/Hero";
import Intro from "@/features/landing/Intro";
import ProjectWheel from "@/features/projects/ProjectWheel";

/** Game view. The landing page is new; the sections below it are next in line. */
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
        <MarqueeBar direction="right" speed={40} />

        {/* ── Projects ── */}
        <ProjectWheel />

        {/* ── Marquee separator ── */}
        <MarqueeBar speed={35} />

        {/* ── Tech Stack ── */}
        <section
          id="tech"
          className="relative min-h-screen flex flex-col items-center justify-center py-24 px-4 overflow-hidden"
          style={{ background: "var(--bg)" }}
        >
          {/* Falling leaves ambient effect */}
          <FallingLeaves />

          {/* Subtle vignette so leaves don't compete with text */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 40%, var(--bg) 130%)", zIndex: 1 }}
          />

          <div className="relative w-full max-w-6xl" style={{ zIndex: 2 }}>
            <TechStack />
          </div>
        </section>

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
