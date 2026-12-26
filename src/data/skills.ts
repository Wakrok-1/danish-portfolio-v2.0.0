export type Level = 1 | 2 | 3;
export const levels: { level: Level; name: string }[] = [
  { level: 3, name: "Expert" },
  { level: 2, name: "Proficient" },
  { level: 1, name: "Learning" },
];
export const levelName = (level: Level) => levels.find((l) => l.level === level)!.name;

export interface Skill {
  name: string;
  level: Level;
}

export interface SkillGroup {
  id: string;
  name: string;
  accent: string;
  skills: Skill[];
}

/**
 * One group is one row of the keyboard. The levels are the ones from the first version of this site.
 * CHECK: PostgreSQL, librosa, Groq LLMs, Whisper, MediaPipe, Power Automate, Mendix and Vue
 * had no level in the old list. These are a first guess for Danish to confirm.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    name: "Languages",
    accent: "#a78bfa",
    skills: [
      { name: "Python", level: 3 },
      { name: "SQL", level: 3 },
      { name: "TypeScript", level: 2 },
      { name: "JavaScript", level: 2 },
      { name: "Java", level: 2 },
      { name: "C", level: 2 },
      { name: "C++", level: 2 },
      { name: "C#", level: 1 },
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    accent: "#2f9dff",
    skills: [
      { name: "HTML5", level: 3 },
      { name: "CSS3", level: 3 },
      { name: "React", level: 2 },
      { name: "Next.js", level: 2 },
      { name: "Tailwind CSS", level: 2 },
      { name: "Vue", level: 1 },
      { name: "Framer Motion", level: 1 },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    accent: "#ff9f1c",
    skills: [
      { name: "FastAPI", level: 2 },
      { name: "REST API", level: 2 },
      { name: "Node.js", level: 2 },
      { name: "Express.js", level: 1 },
      { name: ".NET", level: 1 },
    ],
  },
  {
    id: "database",
    name: "Database",
    accent: "#17b5bd",
    skills: [
      { name: "PostgreSQL", level: 2 },
      { name: "Supabase", level: 2 },
      { name: "MySQL", level: 2 },
      { name: "MongoDB", level: 1 },
    ],
  },
  {
    id: "ai",
    name: "AI and data science",
    accent: "#ff6f91",
    skills: [
      { name: "Pandas", level: 3 },
      { name: "NumPy", level: 3 },
      { name: "Matplotlib", level: 3 },
      { name: "Seaborn", level: 3 },
      { name: "Scikit-learn", level: 3 },
      { name: "EDA", level: 3 },
      { name: "TensorFlow", level: 2 },
      { name: "PyTorch", level: 2 },
      { name: "librosa", level: 2 },
      { name: "Groq LLMs", level: 2 },
      { name: "Whisper", level: 2 },
      { name: "MediaPipe", level: 2 },
      { name: "Deep Learning", level: 2 },
      { name: "Data Cleaning", level: 2 },
      { name: "Feature Engineering", level: 2 },
      { name: "HuggingFace", level: 1 },
    ],
  },
  {
    id: "tools",
    name: "Tools",
    accent: "#1fb97f",
    skills: [
      { name: "VS Code", level: 3 },
      { name: "Jupyter", level: 3 },
      { name: "Git", level: 2 },
      { name: "GitHub", level: 2 },
      { name: "Power BI", level: 2 },
      { name: "Power Automate", level: 2 },
      { name: "Mendix", level: 2 },
      { name: "Docker", level: 1 },
    ],
  },
];
