import Link from "next/link";
import type {
  CaseStudy,
  HighlightCard,
  MarketingPage,
  Resource,
  Stat,
  Testimonial,
} from "@/lib/content";

export function PageHero({ page }: { page: MarketingPage }) {
  return (
    <section className="section-pad overflow-hidden">
      <div className="shell grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="eyebrow">{page.eyebrow}</span>
          <h1 className="display-title mt-6 max-w-4xl text-5xl font-bold leading-[0.94] tracking-[-0.06em] text-[var(--color-ink)] sm:text-6xl">
            {page.heroTitle}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-ink-muted)]">
            {page.heroBody}
          </p>
          <ul className="mt-8 grid gap-3 text-sm text-[var(--color-ink)] sm:grid-cols-2">
            {page.heroBullets.map((item) => (
              <li key={item} className="soft-card rounded-2xl px-4 py-4">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={page.primaryCta.href}
              className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-strong)]"
            >
              {page.primaryCta.label}
            </Link>
            <Link
              href={page.secondaryCta.href}
              className="rounded-full border border-[var(--color-line)] bg-white px-6 py-3 text-sm font-semibold text-[var(--color-ink)] transition hover:border-[var(--color-link)] hover:text-[var(--color-link)]"
            >
              {page.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="glass-panel grid-dots rounded-[2rem] p-6 lg:sticky lg:top-28">
          <div className="rounded-[1.5rem] bg-[linear-gradient(160deg,#0f5f97,#163a61)] p-6 text-white">
            <p className="text-xs uppercase tracking-[0.22em] text-[#9ed7e0]">
              Implementation Snapshot
            </p>
            <div className="mt-6 space-y-4">
              {page.stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="display-title text-3xl font-semibold tracking-[-0.05em]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#cfe6eb]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionStack({ page }: { page: MarketingPage }) {
  return (
    <section className="pb-20">
      <div className="shell space-y-6">
        {page.sections.map((section) => (
          <article key={section.title} className="soft-card grid gap-8 rounded-[2rem] p-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="eyebrow">Section</span>
              <h2 className="display-title mt-4 text-3xl font-semibold tracking-[-0.05em] text-[var(--color-ink)]">
                {section.title}
              </h2>
            </div>
            <div className="space-y-6">
              <div className="prose-copy space-y-4">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.bullets ? (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="rounded-2xl bg-[var(--color-surface-strong)] px-4 py-4 text-sm leading-7 text-[var(--color-ink)]"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.cards ? <CardGroup cards={section.cards} /> : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function CardGroup({ cards }: { cards: HighlightCard[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {cards.map((card) => (
        <article key={card.title} className="soft-card rounded-2xl p-5">
          <h3 className="text-lg font-semibold text-[var(--color-ink)]">{card.title}</h3>
          <p className="mt-3 text-sm leading-7 text-[var(--color-ink-muted)]">{card.copy}</p>
        </article>
      ))}
    </div>
  );
}

export function StatBar({ stats }: { stats: Stat[] }) {
  return (
    <section className="pb-8">
      <div className="shell grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="soft-card rounded-[1.75rem] p-6">
            <p className="display-title text-4xl font-semibold tracking-[-0.05em] text-[var(--color-ink)]">
              {stat.value}
            </p>
            <p className="mt-2 text-sm leading-7 text-[var(--color-ink-muted)]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PreviewGrid({
  title,
  eyebrow,
  description,
  children,
}: {
  title: string;
  eyebrow: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section-pad">
      <div className="shell">
        <div className="mb-8 max-w-3xl">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="display-title mt-4 text-4xl font-semibold tracking-[-0.05em] text-[var(--color-ink)]">
            {title}
          </h2>
          <p className="mt-4 text-base leading-8 text-[var(--color-ink-muted)]">{description}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

export function CaseStudyCards({ studies }: { studies: CaseStudy[] }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {studies.map((study) => (
        <article key={study.slug} className="soft-card rounded-[2rem] p-6">
          <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.18em] text-[var(--color-link)]">
            <span>{study.industry}</span>
            <span>{study.geography}</span>
          </div>
          <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-[var(--color-ink)]">
            {study.title}
          </h3>
          <p className="mt-4 text-sm leading-7 text-[var(--color-ink-muted)]">{study.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[var(--color-surface-strong)] px-3 py-1 text-xs font-semibold text-[var(--color-ink)]"
              >
                {tag}
              </span>
            ))}
          </div>
          <Link
            href={`/case-studies/${study.slug}`}
            className="mt-6 inline-flex text-sm font-semibold text-[var(--color-link)]"
          >
            Read case study
          </Link>
        </article>
      ))}
    </div>
  );
}

export function TestimonialCards({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {testimonials.map((testimonial) => (
        <article key={testimonial.slug} className="soft-card rounded-[2rem] p-6">
          <p className="display-title text-4xl text-[var(--color-link)]">&ldquo;</p>
          <p className="mt-3 text-lg leading-8 text-[var(--color-ink)]">{testimonial.quote}</p>
          <div className="mt-6 border-t border-[var(--color-line)] pt-5">
            <p className="font-semibold text-[var(--color-ink)]">{testimonial.author}</p>
            <p className="text-sm text-[var(--color-ink-muted)]">
              {testimonial.role}, {testimonial.organization}
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--color-accent-strong)]">
              {testimonial.highlight}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ResourceCards({ resources }: { resources: Resource[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {resources.map((resource) => (
        <article key={resource.slug} className="soft-card rounded-[2rem] p-6">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-link)]">
            {resource.category}
          </span>
          <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-[var(--color-ink)]">
            {resource.title}
          </h3>
          <p className="mt-4 text-sm leading-7 text-[var(--color-ink-muted)]">{resource.summary}</p>
          <Link
            href={resource.href}
            className="mt-6 inline-flex text-sm font-semibold text-[var(--color-link)]"
          >
            Open page
          </Link>
        </article>
      ))}
    </div>
  );
}
