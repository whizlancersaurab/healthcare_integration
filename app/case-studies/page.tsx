import type { Metadata } from "next";
import { CaseStudyCards, PreviewGrid } from "@/components/content-blocks";
import { getCaseStudies } from "@/lib/content-store";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Healthcare integration implementation stories.",
};

export default async function CaseStudiesPage() {
  const studies = await getCaseStudies();

  return (
    <main className="pb-20">
      <PreviewGrid
        eyebrow="Case Studies"
        title="Healthcare integration implementations"
        description="The live iNTERFACEWARE site highlights healthcare customer outcomes heavily. This page keeps that proof-first structure."
      >
        <CaseStudyCards studies={studies} />
      </PreviewGrid>
    </main>
  );
}
