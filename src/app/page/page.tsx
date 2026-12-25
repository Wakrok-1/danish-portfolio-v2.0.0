import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import ClassList from "@/features/classes/ClassList";
import Hero from "@/features/landing/Hero";
import ProjectList from "@/features/projects/ProjectList";

export const metadata: Metadata = { title: "Danish Raimi | Page view" };

/** Page view: the same data with no intro, scene, wheel or music. */
export default function PageView() {
  return (
    <>
      <Header view="page" />
      <main>
        <Hero plain />
        <ClassList />
        <ProjectList />
      </main>
    </>
  );
}
