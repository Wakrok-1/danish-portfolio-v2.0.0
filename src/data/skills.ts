export interface Skill {
  name: string;
  /** Where I used it. Leave it out when there is nothing to show yet. */
  used?: string;
}

export interface SkillGroup {
  id: string;
  name: string;
  accent: string;
  skills: Skill[];
}

/**
 * One group is one row of the keyboard.
 * GAP: skills with no `used` line need one from Danish (a project, a course or a job), or should go.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    name: "Languages",
    accent: "#a78bfa",
    skills: [
      { name: "Python", used: "Iqra’Now, and the backend of the HR Feedback System" },
      { name: "TypeScript", used: "InterviewIQ, the HR Feedback System and this site" },
      { name: "C#", used: "My job, together with .NET" },
      { name: "SQL", used: "Transport demand forecasting at Jabil, and the HR Feedback System" },
      { name: "JavaScript" },
      { name: "Java" },
      { name: "C" },
      { name: "C++" },
    ],
  },
  {
    id: "web",
    name: "Web",
    accent: "#2f9dff",
    skills: [
      { name: "React", used: "The HR Feedback System and SportAddict" },
      { name: "Next.js", used: "InterviewIQ and this site" },
      { name: "Tailwind CSS", used: "InterviewIQ, the HR Feedback System, SportAddict and this site" },
      { name: "HTML5", used: "North Sumatra Travel, by hand and without a framework" },
      { name: "CSS3", used: "North Sumatra Travel, by hand and without a framework" },
      { name: "Framer Motion", used: "This site" },
    ],
  },
  {
    id: "backend",
    name: "Backend and data storage",
    accent: "#ff9f1c",
    skills: [
      { name: "FastAPI", used: "The whole backend of the HR Feedback System" },
      { name: ".NET", used: "My job, together with C#" },
      { name: "REST API", used: "The HR Feedback System" },
      { name: "PostgreSQL", used: "The HR Feedback System and InterviewIQ" },
      { name: "Supabase", used: "Login and database of InterviewIQ, and the HR Feedback System" },
      { name: "MySQL", used: "Transport demand forecasting at Jabil" },
      { name: "Node.js" },
      { name: "MongoDB" },
    ],
  },
  {
    id: "ai",
    name: "AI and machine learning",
    accent: "#ff6f91",
    skills: [
      { name: "TensorFlow", used: "Iqra’Now" },
      { name: "librosa", used: "Turning recitation audio into data for Iqra’Now" },
      { name: "PyTorch", used: "A language processing project at university" },
      { name: "Groq LLMs", used: "Scoring answers in InterviewIQ, sorting cases in the HR Feedback System" },
      { name: "Whisper", used: "The exact transcripts in InterviewIQ" },
      { name: "MediaPipe", used: "Eye contact and posture in InterviewIQ" },
      { name: "Scikit-learn" },
    ],
  },
  {
    id: "tools",
    name: "Data and tools",
    accent: "#1fb97f",
    skills: [
      { name: "Power BI", used: "Transport demand forecasting at Jabil" },
      { name: "Power Automate", used: "HR automation at Jabil" },
      { name: "Mendix", used: "My internship at Jabil. Certified Rapid Developer" },
      { name: "Docker", used: "Deploying at my job" },
      { name: "Git", used: "Every project here" },
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "Jupyter" },
    ],
  },
];
