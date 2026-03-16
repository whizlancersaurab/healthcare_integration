import type { Metadata } from "next";
import { PreviewGrid, ResourceCards } from "@/components/content-blocks";
import { getResources } from "@/lib/content-store";

export const metadata: Metadata = {
  title: "Resources",
  description: "Guides, solution pages, and comparison content.",
};

export default async function ResourcesPage() {
  const resources = await getResources();

  return (
    <main className="pb-20">
      <PreviewGrid
        eyebrow="Resources"
        title="Guides, comparisons, and solution pages"
        description="This resource hub consolidates the guide-style pages and comparison content exposed in the navigation and footer."
      >
        <ResourceCards resources={resources} />
      </PreviewGrid>
    </main>
  );
}
