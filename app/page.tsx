import {
  CaseStudyCards,
  PreviewGrid,
  ResourceCards,
  TestimonialCards,
} from "@/components/content-blocks";
import { FeatureGrid, HomeHero, LogoStrip } from "@/components/home-sections";
import { getCaseStudies, getResources, getTestimonials } from "@/lib/content-store";

export default async function Home() {
  const [studies, testimonials, resources] = await Promise.all([
    getCaseStudies(),
    getTestimonials(),
    getResources(),
  ]);

  return (
    <main>
      <HomeHero />
      <LogoStrip />
      <FeatureGrid />
      <PreviewGrid
        eyebrow="Case Studies"
        title="Customer proof from healthcare organizations"
        description="The live site leans hard on case studies and testimonials. That pattern stays, but the shell now matches the software-product design more closely."
      >
        <CaseStudyCards studies={studies.slice(0, 4)} />
      </PreviewGrid>
      <PreviewGrid
        eyebrow="Testimonials"
        title="Reference-style credibility blocks"
        description="Testimonials remain structured data, but the surrounding layout now sits inside a cleaner and more accurate visual system."
      >
        <TestimonialCards testimonials={testimonials.slice(0, 2)} />
      </PreviewGrid>
      <PreviewGrid
        eyebrow="Resources"
        title="Resources, guides, and supporting content"
        description="Resource links remain routed pages so the navigation and footer can point to the same destinations used throughout the site."
      >
        <ResourceCards resources={resources} />
      </PreviewGrid>
    </main>
  );
}
