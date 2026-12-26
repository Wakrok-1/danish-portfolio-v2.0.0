import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { notFound } from "next/navigation";
import StudyGate from "@/features/study/StudyGate";
import StudyNotesView from "@/features/study/StudyNotesView";
import { authOptions, isMe, studyIsSetUp } from "@/lib/studyAuth";
import { readStudyNotes } from "@/lib/studyNotes";

export const metadata: Metadata = { title: "Private page", robots: { index: false, follow: false } };

/** My interview notes. The server checks who is asking on every visit, before it reads the notes. */
export default async function StudyPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  if (!studyIsSetUp) notFound();
  const session = await getServerSession(authOptions);
  if (!isMe(session?.user?.email)) return <StudyGate refused={Boolean(session) || error === "AccessDenied"} />;
  return <StudyNotesView notes={readStudyNotes()} />;
}
