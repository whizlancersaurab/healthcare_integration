import Link from "next/link";
import { headerSections, memberLinks, utilityLinks } from "@/lib/content";

function DesktopDropdown({
  title,
  links,
}: {
  title: string;
  links: Array<{ href: string; label: string; description?: string }>;
}) {
  return (
    <div className="group relative hidden xl:block">
      <button className="flex items-center gap-2 py-3 text-sm font-semibold text-[var(--color-ink)] transition group-hover:text-[var(--color-link)]">
        {title}
        <span className="text-[10px]">▼</span>
      </button>
      <div className="pointer-events-none absolute left-0 top-full z-50 w-72 translate-y-2 opacity-0 transition duration-150 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
        <div className="soft-card rounded-3xl p-3">
          {links.map((link) => (
            <Link
              key={`${title}-${link.label}`}
              href={link.href}
              className="block rounded-2xl px-4 py-3 transition hover:bg-[var(--color-surface-strong)]"
            >
              <div className="text-sm font-semibold text-[var(--color-ink)]">{link.label}</div>
              {link.description ? (
                <div className="mt-1 text-xs leading-5 text-[var(--color-ink-muted)]">
                  {link.description}
                </div>
              ) : null}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-(--color-line) bg-[rgba(255,255,255,0.96)] backdrop-blur-xl">
      <div className="shell flex items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e88cf] text-lg font-bold text-white">
              iW
            </div>
            <div>
              <div className="display-title text-[1.35rem] font-bold tracking-[-0.04em] text-[var(--color-ink)]">
                iNTERFACEWARE
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                Healthcare interoperability
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 xl:flex">
            {headerSections.map((section) => (
              <DesktopDropdown key={section.title} title={section.title} links={section.links} />
            ))}
            <Link
              href="/resources"
              className="rounded-full bg-[rgba(11,115,181,0.08)] px-3 py-2 text-sm font-semibold text-[var(--color-link)]"
            >
              ✨ IUC2026
            </Link>
            <DesktopDropdown
              title="Members"
              links={memberLinks.map((link) => ({ ...link, description: "Member resources" }))}
            />
          </nav>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href={utilityLinks[0].href}
            className="rounded-full border border-[var(--color-line)] px-4 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition hover:border-[var(--color-link)] hover:text-[var(--color-link)]"
          >
            {utilityLinks[0].label}
          </Link>
          <Link
            href={utilityLinks[1].href}
            className="rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-strong)]"
          >
            {utilityLinks[1].label}
          </Link>
        </div>

        <details className="relative xl:hidden">
          <summary className="list-none rounded-full border border-[var(--color-line)] px-4 py-2 text-sm font-semibold text-[var(--color-ink)]">
            Menu
          </summary>
          <div className="soft-card absolute right-0 mt-3 w-[min(24rem,calc(100vw-2rem))] rounded-3xl p-5">
            {headerSections.map((section) => (
              <div key={section.title} className="mb-5 last:mb-0">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[var(--color-ink-muted)]">
                  {section.title}
                </p>
                <div className="space-y-2">
                  {section.links.map((link) => (
                    <Link key={`${section.title}-${link.label}`} href={link.href} className="block rounded-2xl px-3 py-2 hover:bg-[var(--color-surface-strong)]">
                      <div className="text-sm font-semibold text-[var(--color-ink)]">{link.label}</div>
                      {link.description ? (
                        <div className="text-xs leading-5 text-[var(--color-ink-muted)]">{link.description}</div>
                      ) : null}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div className="mb-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[var(--color-ink-muted)]">
                Members
              </p>
              <div className="space-y-2">
                {memberLinks.map((link) => (
                  <Link key={link.label} href={link.href} className="block rounded-2xl px-3 py-2 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface-strong)]">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {utilityLinks.map((link, index) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`rounded-full px-4 py-3 text-center text-sm font-semibold ${
                    index === 0
                      ? "border border-[var(--color-line)] text-[var(--color-ink)]"
                      : "bg-[var(--color-accent)] text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
