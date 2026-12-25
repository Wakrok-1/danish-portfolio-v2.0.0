import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Hero from "@/features/landing/Hero";

export const metadata: Metadata = { title: "Danish Raimi | Page view" };

/** Page view: the same data with no intro, scene, wheel or music. */
export default function PageView() {
  return (
    <>
      <Header view="page" />
      <main>
        <Hero plain />
      </main>
    </>
  );
}
