import type { Metadata } from "next";
import { PreviewGrid, TestimonialCards } from "@/components/content-blocks";
import { getTestimonials } from "@/lib/content-store";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Customer proof for the recreated iNTERFACEWARE site.",
};

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <main className="pb-20">
      <PreviewGrid
        eyebrow="Testimonials"
        title="What customers say about the implementation experience"
        description="The target site uses testimonial content to reinforce trust and service quality. This page keeps that function with structured records."
      >
        <TestimonialCards testimonials={testimonials} />
      </PreviewGrid>
    </main>
  );
}
