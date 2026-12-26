import "server-only";

export interface StudyNotes {
  /** Where I used a skill. The key is the name in data/skills.ts. */
  skills: Record<string, string>;
  /** Interview questions with my answers */
  questions: { q: string; a: string }[];
}

/** Reads my notes from the STUDY_NOTES environment variable. Null when it is missing or not valid JSON. */
export function readStudyNotes(): StudyNotes | null {
  try {
    const notes = JSON.parse(process.env.STUDY_NOTES ?? "") as Partial<StudyNotes>;
    return { skills: notes.skills ?? {}, questions: notes.questions ?? [] };
  } catch {
    return null;
  }
}
