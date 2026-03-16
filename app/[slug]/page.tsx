import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero, SectionStack, StatBar } from "@/components/content-blocks";
import { marketingPages, routableSlugs } from "@/lib/content";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return routableSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = marketingPages[slug];

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description,
  };
}

export default async function MarketingPage({ params }: PageProps) {
  const { slug } = await params;
  const page = marketingPages[slug];

  if (!page) {
    notFound();
  }

  return (
    <main>
      <PageHero page={page} />
      <StatBar stats={page.stats} />
      <SectionStack page={page} />
    </main>
  );
}
