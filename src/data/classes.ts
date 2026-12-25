export type ClassId = "builder" | "voice" | "wizard" | "explorer";

export interface SkillClass {
  id: ClassId;
  name: string;
  nick: string;
  /** Colour of the circle, the collar and the selected button */
  accent: string;
  pitch: string;
  proof: { name: string; about: string; url?: string };
  tools: string[];
}

export const classes: SkillClass[] = [
  {
    id: "builder",
    name: "Full Stack Engineer",
    nick: "The builder",
    accent: "#ff9f1c",
    pitch: "I take a web app from the database to the screen: the API, the login, the dashboard and the deploy.",
    proof: {
      name: "HR Feedback System",
      about:
        "Factory workers report a problem without an account. Admins, vendors and a superadmin take it through to a final sign-off.",
      url: "https://hrfeedbacksystem.vercel.app",
    },
    tools: ["React", "TypeScript", "FastAPI", "PostgreSQL", "C# / .NET"],
  },
  {
    id: "voice",
    name: "AI Engineer",
    nick: "The voice",
    accent: "#2f9dff",
    pitch: "I put AI inside real apps, where it has an actual job to do.",
    proof: {
      name: "InterviewIQ",
      about:
        "Mock interviews that write down your answer, score it, and check your eye contact and posture while you talk.",
      url: "https://interviewiq-omega.vercel.app",
    },
    tools: ["Next.js", "Groq", "Llama 3.3", "Whisper", "MediaPipe"],
  },
  {
    id: "wizard",
    name: "ML Engineer",
    nick: "The wizard",
    accent: "#9a6bff",
    pitch: "I train models on real data, then turn them into something people can use.",
    proof: {
      name: "Iqra’Now",
      about: "My final year project. It listens to Quran recitation and checks the Tajweed.",
      url: "https://iqranow.vercel.app",
    },
    tools: ["Python", "TensorFlow", "librosa"],
  },
  {
    id: "explorer",
    name: "Data Analyst",
    nick: "The explorer",
    accent: "#1fb97f",
    pitch: "I turn raw company data into dashboards and forecasts that people can decide with.",
    proof: {
      name: "Transport demand forecasting",
      about:
        "Built during my internship at Jabil. It forecasts how many seats are needed and flags routes that run too full or too empty.",
    },
    tools: ["MySQL", "Power BI", "DAX"],
  },
];
