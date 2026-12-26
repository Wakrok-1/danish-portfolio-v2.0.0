import type { ArtId } from "@/features/projects/art";

export interface Project {
  id: string;
  name: string;
  /** Short name for the slice of the wheel */
  short: string;
  kind: string;
  accent: string;
  art: ArtId;
  about: string;
  built: string[];
  tools: string[];
  /** Picture in /public, 960 x 540 */
  image?: string;
  url?: string;
  code?: string;
  status: "live" | "in progress";
}

/** One slice of the wheel each. Add a project here and the wheel makes room for it. */
export const projects: Project[] = [
  {
    id: "interviewiq",
    name: "InterviewIQ",
    short: "InterviewIQ",
    kind: "AI web app",
    accent: "#2f9dff",
    art: "mic",
    about: "A mock interview in your browser. It listens, watches, and tells you how you did.",
    built: [
      "Shows your words live, then Whisper writes the exact transcript for scoring",
      "An AI model scores each answer and checks for the STAR structure",
      "The camera tracks eye contact and posture while you talk",
    ],
    tools: ["Next.js", "TypeScript", "Groq", "Whisper", "MediaPipe", "Supabase"],
    image: "/projects/interviewiq.webp",
    url: "https://interviewiq-omega.vercel.app",
    code: "https://github.com/Wakrok-1/interviewiq",
    status: "live",
  },
  {
    id: "hr-feedback",
    name: "HR Feedback System",
    short: "HR Feedback",
    kind: "Full stack system",
    accent: "#ff9f1c",
    art: "megaphone",
    about: "Factory workers report a problem, and everyone can see it move until it is solved.",
    built: [
      "Workers report and follow a case without an account",
      "HR, vendors and a superadmin each get their own portal, up to the final sign-off",
      "AI sorts, translates and drafts replies, and a check every 30 minutes flags anything unusual",
    ],
    tools: ["FastAPI", "React", "TypeScript", "PostgreSQL", "TanStack Query", "Groq"],
    image: "/projects/hr-feedback.webp",
    url: "https://hrfeedbacksystem.vercel.app",
    status: "live",
  },
  {
    id: "iqranow",
    name: "Iqra’Now",
    short: "Iqra’Now",
    kind: "ML, final year project",
    accent: "#9a6bff",
    art: "book",
    about: "It listens to someone recite the Quran and checks the Tajweed.",
    built: [
      "The model is built with TensorFlow and PyTorch, on recitation audio prepared with librosa",
      "Speaks and transcribes with the Web Speech API, and installs on a phone like an app",
      "Has its own module for learning to read the Quran",
    ],
    tools: ["Python", "TensorFlow", "PyTorch", "librosa", "Web Speech API"],
    image: "/projects/iqranow.webp",
    url: "https://iqranow.vercel.app",
    status: "live",
  },
  {
    id: "sportaddict",
    name: "SportAddict",
    short: "SportAddict",
    kind: "Frontend, demo site",
    accent: "#ff5d73",
    art: "shoe",
    about: "A landing page for a sports gear service, built to practise layout and motion.",
    built: [
      "Numbers that count up and sections that appear as you scroll",
      "A panel for each sport with its own services",
      "Works from phone to desktop",
    ],
    tools: ["React", "Vite", "Tailwind CSS"],
    image: "/projects/sportaddict.webp",
    url: "https://p1-seven-ruby.vercel.app/",
    code: "https://github.com/Wakrok-1/landing-page-example-site-1",
    status: "live",
  },
  {
    id: "north-sumatra",
    name: "North Sumatra Travel",
    short: "N. Sumatra",
    kind: "Frontend, website",
    accent: "#17b5bd",
    art: "boat",
    about: "A travel site for Lake Toba tours, made by hand without a framework.",
    built: [
      "Two 4-day trips, planned day by day",
      "A booking form for the route, date and group size",
      "A journey map that shows the whole trip at a glance",
    ],
    tools: ["HTML5", "CSS3"],
    image: "/projects/north-sumatra.webp",
    url: "https://north-sumatra-travel.vercel.app",
    code: "https://github.com/Wakrok-1/north-sumatra-travel",
    status: "live",
  },
];
