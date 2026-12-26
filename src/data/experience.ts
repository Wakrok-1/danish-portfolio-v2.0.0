import type { PlaceId } from "@/features/experience/places";

export interface Stop {
  id: PlaceId;
  /** Short name for the stop buttons */
  short: string;
  title: string;
  place: string;
  when: string;
  points: string[];
  accent: string;
}

/**
 * My story, oldest first. Work is described in general words on purpose: no company data.
 */
export const stops: Stop[] = [
  {
    id: "campus",
    short: "IIUM",
    title: "Computer Science graduate",
    place: "IIUM",
    when: "Graduated December 2026",
    points: [
      "Majored in Data Science and Computational Intelligence, with a minor in Cybersecurity",
      "CGPA 3.53, and on the Dean’s List in 2023",
      "Built Iqra’Now, a Tajweed checker, as my final year project",
      "Commissioned as a Second Lieutenant (PSSTUDM)",
    ],
    accent: "#2f9dff",
  },
  {
    id: "factory",
    short: "Jabil",
    title: "HR Software Developer Intern",
    place: "Jabil, Penang",
    when: "March to September 2026",
    points: [
      "Built an HR feedback system, first on Power Platform, then in Mendix",
      "Built a dashboard that forecasts transport demand, with MySQL and Power BI",
      "Automated HR reports with Power Automate",
      "Became a certified Mendix Rapid Developer",
    ],
    accent: "#ff9f1c",
  },
  {
    id: "office",
    short: "Lingkail",
    title: "Software Engineer",
    place: "Lingkail, Penang",
    when: "October 2026 to now",
    points: [
      "Work on web apps with C# and .NET",
      "Connect sensors and devices to dashboards, over MQTT and LoRaWAN",
      "Deploy with Docker on Linux",
    ],
    accent: "#1fb97f",
  },
  {
    id: "signpost",
    short: "Next",
    title: "The next stop could be yours",
    place: "Penang, willing to relocate",
    when: "Open to new quests",
    points: ["Software Engineer, AI Engineer and ML Engineer roles"],
    accent: "#a78bfa",
  },
];
