import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import PageView from "@/features/page/PageView";

export const metadata: Metadata = { title: "Danish Raimi | Quick read" };

export default function Page() {
  return (
    <>
      <Header view="page" />
      <div className="pt-[105px] lg:pt-[65px]"><PageView /></div>
    </>
  );
}
