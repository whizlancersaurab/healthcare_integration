import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudies, getCaseStudy } from "@/lib/content-store";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy(slug);

  if (!study) {
    return {};
  }

  return {
    title: `${study.title} Case Study`,
    description: study.summary,
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const study = await getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  return (
    <main className="section-pad">
      <div className="shell space-y-6">
        <section className="rounded-[2rem] border border-[var(--color-line)] bg-[var(--color-panel)] p-8 shadow-[0_24px_70px_rgba(22,50,79,0.07)]">
          <p className="eyebrow">{study.industry}</p>
          <h1 className="display-title mt-5 text-5xl font-semibold tracking-[-0.06em] text-[var(--color-ink)]">
            {study.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--color-ink-muted)]">
            {study.summary}
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {study.metrics.map((metric) => (
              <div key={metric.label} className="rounded-[1.5rem] bg-[var(--color-surface)] p-5">
                <p className="display-title text-3xl font-semibold tracking-[-0.04em] text-[var(--color-ink)]">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--color-ink-muted)]">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-[2rem] border border-[var(--color-line)] bg-white p-6">
            <p className="eyebrow">Challenge</p>
            <p className="mt-4 text-sm leading-7 text-[var(--color-ink-muted)]">{study.challenge}</p>
          </article>
          <article className="rounded-[2rem] border border-[var(--color-line)] bg-white p-6">
            <p className="eyebrow">Solution</p>
            <p className="mt-4 text-sm leading-7 text-[var(--color-ink-muted)]">{study.solution}</p>
          </article>
          <article className="rounded-[2rem] border border-[var(--color-line)] bg-white p-6">
            <p className="eyebrow">Outcome</p>
            <p className="mt-4 text-sm leading-7 text-[var(--color-ink-muted)]">{study.outcome}</p>
          </article>
        </section>
      </div>
    </main>
  );
}
