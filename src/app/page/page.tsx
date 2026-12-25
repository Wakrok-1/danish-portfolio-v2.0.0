import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import ClassList from "@/features/classes/ClassList";
import ExperienceList from "@/features/experience/ExperienceList";
import Hero from "@/features/landing/Hero";
import ProjectList from "@/features/projects/ProjectList";
import SkillList from "@/features/skills/SkillList";

export const metadata: Metadata = { title: "Danish Raimi | Page view" };

/** Page view: the same data with no intro, scene, wheel or music. */
export default function PageView() {
  return (
    <>
      <Header view="page" />
      <main>
        <Hero plain />
        <ClassList />
        <ExperienceList />
        <ProjectList />
        <SkillList />
      </main>
    </>
  );
}
