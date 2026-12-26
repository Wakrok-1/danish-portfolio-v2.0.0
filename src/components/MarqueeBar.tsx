import "./marquee.css";

const ITEMS = [
  "React", "Next.js", "Python", "TensorFlow", "Node.js",
  "PostgreSQL", "Docker", "Pandas", "Scikit-learn", "TypeScript",
  "Tailwind CSS", "PyTorch", "HuggingFace", "FastAPI", "MongoDB",
  "Jupyter", "Power BI", "Git", "REST API", "Supabase",
];

/** Skills that run past. Only CSS, so the graphics card does the work and no JavaScript is loaded. */
export default function MarqueeBar({ direction = "left", seconds = 62 }: { direction?: "left" | "right"; seconds?: number }) {
  const row = ITEMS.map((item) => <li key={item}>{item}</li>);
  return (
    <div className="marquee relative flex w-full overflow-hidden" data-direction={direction} style={{ "--time": `${seconds}s` } as React.CSSProperties}>
      <ul className="marquee-row">{row}</ul>
      <ul className="marquee-row" aria-hidden="true">{row}</ul>
    </div>
  );
}
