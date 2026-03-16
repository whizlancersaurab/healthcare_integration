import Link from "next/link";
import {
  homepageFeatureCards,
  homepageHighlights,
  homepageLogos,
  homePage,
} from "@/lib/content";

function HeroDashboard() {
  return (
    <div className="soft-card relative overflow-hidden rounded-[2rem] bg-white p-4">
      <div className="mb-4 flex items-center justify-between rounded-[1.4rem] bg-[#f3f8fd] px-4 py-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-link)]">
            Iguana Dashboard
          </p>
          <p className="mt-1 text-sm font-semibold text-[var(--color-ink)]">
            Active channels and integrations
          </p>
        </div>
        <div className="rounded-full bg-[var(--color-highlight)] px-3 py-1 text-xs font-semibold text-[var(--color-accent-strong)]">
          Healthy
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="rounded-[1.5rem] bg-[#143a60] p-4 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9fd4ff]">Channels</p>
          <div className="mt-4 space-y-3">
            {["ADT Feed", "Orders", "FHIR API", "Epic Bridge"].map((item, index) => (
              <div key={item} className="rounded-2xl bg-white/8 px-3 py-3">
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span>{item}</span>
                  <span className={index === 2 ? "text-[#8fe18d]" : "text-[#9fd4ff]"}>
                    {index === 2 ? "Live" : "Sync"}
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-white/10">
                  <div
                    className="h-2 rounded-full bg-[#59b947]"
                    style={{ width: `${78 + index * 5}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.5rem] bg-[#f7fbff] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-link)]">
                Throughput
              </p>
              <p className="mt-4 text-4xl font-bold tracking-[-0.04em] text-[var(--color-ink)]">2.1M</p>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">messages processed this month</p>
            </div>
            <div className="rounded-[1.5rem] bg-[#f7fbff] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-link)]">
                Alerts
              </p>
              <p className="mt-4 text-4xl font-bold tracking-[-0.04em] text-[var(--color-ink)]">03</p>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">open exceptions awaiting review</p>
            </div>
          </div>
          <div className="rounded-[1.5rem] border border-[var(--color-line)] p-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-semibold text-[var(--color-ink)]">Queue health</p>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-link)]">
                last 24h
              </p>
            </div>
            <div className="grid h-44 grid-cols-7 items-end gap-3">
              {[48, 82, 64, 76, 90, 68, 86].map((height, index) => (
                <div key={`${height}-${index}`} className="rounded-t-2xl bg-[linear-gradient(180deg,#6ac4ff,#1b80cf)]" style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeHero() {
  return (
    <section className="section-pad overflow-hidden pb-10 pt-10">
      <div className="shell grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="eyebrow">Interoperability with Iguana</span>
          <h1 className="display-title mt-6 max-w-3xl text-[3.3rem] font-bold leading-[0.95] tracking-[-0.06em] text-[var(--color-ink)] sm:text-[4.6rem]">
            Your systems, talking.
            <br />
            Your data, flowing.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-ink-muted)]">
            The home page now follows the live site’s software-company structure: a clean header,
            a product-led hero, strong proof cues, and clear paths into services, pricing, and
            customer stories.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={homePage.primaryCta.href}
              className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-strong)]"
            >
              {homePage.primaryCta.label}
            </Link>
            <Link
              href="/resources"
              className="rounded-full border border-[var(--color-line)] bg-white px-6 py-3 text-sm font-semibold text-[var(--color-ink)] transition hover:border-[var(--color-link)] hover:text-[var(--color-link)]"
            >
              Download Free Trial
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {homepageHighlights.map((item) => (
              <div key={item.title} className="soft-card rounded-[1.5rem] p-5">
                <p className="text-base font-semibold text-[var(--color-ink)]">{item.title}</p>
                <p className="mt-2 text-sm leading-7 text-[var(--color-ink-muted)]">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>

        <HeroDashboard />
      </div>
    </section>
  );
}

export function LogoStrip() {
  return (
    <section className="pb-8">
      <div className="shell rounded-[2rem] border border-[var(--color-line)] bg-white px-6 py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm font-semibold text-[var(--color-ink-muted)]">
            Inspired by the credibility strip on the live site.
          </p>
          <div className="flex flex-wrap gap-3">
            {homepageLogos.map((logo) => (
              <div
                key={logo}
                className="rounded-full border border-[var(--color-line)] px-4 py-2 text-sm font-semibold text-[var(--color-ink)]"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeatureGrid() {
  return (
    <section className="section-pad pt-6">
      <div className="shell">
        <div className="mb-8 max-w-3xl">
          <span className="eyebrow">Why Iguana</span>
          <h2 className="display-title mt-4 text-4xl font-bold tracking-[-0.05em] text-[var(--color-ink)]">
            A healthcare integration engine presented like the live product site should be.
          </h2>
          <p className="mt-4 text-base leading-8 text-[var(--color-ink-muted)]">
            This section replaces the previous editorial cards with a tighter feature grid that
            reads more like a modern healthcare software homepage.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {homepageFeatureCards.map((feature) => (
            <article key={feature.title} className="soft-card rounded-[1.75rem] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(11,115,181,0.08)] text-lg text-[var(--color-link)]">
                +
              </div>
              <h3 className="mt-5 text-xl font-semibold text-[var(--color-ink)]">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--color-ink-muted)]">{feature.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
