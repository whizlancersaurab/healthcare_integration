import Link from "next/link";
import { footerGroups } from "@/lib/content";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[var(--color-line)] bg-[#071a2c] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(18,115,181,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(89,185,71,0.18),transparent_24%)]" />

      <div className="shell relative py-16">
        <section className="mb-10 grid gap-6 rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl lg:grid-cols-[1.15fr_0.85fr] lg:p-8">
          <div>
            <span className="inline-flex rounded-full border border-white/12 bg-white/8 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9ed7ff]">
              Healthcare Integration
            </span>
            <h2 className="display-title mt-5 max-w-2xl text-3xl font-bold tracking-[-0.05em] text-white sm:text-4xl">
              Modern interoperability infrastructure with product, support, and services in one place.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#bfd3e6]">
              A cleaner, more modern footer for the project while keeping the same information architecture and contact intent.
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-[#0d2740] p-5">
            <p className="text-sm font-semibold text-white">Start a conversation</p>
            <p className="mt-3 text-sm leading-7 text-[#bfd3e6]">
              2 Bloor Street West, Suite 700
              <br />
              Toronto, Ontario
              <br />
              +1 (866) 411-7406
              <br />
              info@interfaceware.com
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-strong)]"
              >
                Contact Us
              </Link>
              <Link
                href="/resources"
                className="rounded-full border border-white/12 px-4 py-2.5 text-sm font-semibold text-[#d8e8f5] transition hover:bg-white/8"
              >
                Download
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1fr_2fr]">
          <div className="rounded-[1.75rem] border border-white/10 bg-[#0b2238] p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e88cf] text-lg font-bold text-white">
                iW
              </div>
              <div>
                <p className="display-title text-xl font-bold tracking-[-0.04em] text-white">
                  iNTERFACEWARE
                </p>
                <p className="text-xs uppercase tracking-[0.14em] text-[#8fb9d6]">
                  Healthcare interoperability
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-[#bfd3e6]">
              Product pages, customer proof, resources, and support links presented in a simpler modern footer shell.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {footerGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-[1.75rem] border border-white/8 bg-white/5 p-5 backdrop-blur-sm"
              >
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-[#8fb9d6]">
                  {group.title}
                </p>
                <div className="space-y-3">
                  {group.links.map((link) => (
                    <Link
                      key={link.href + link.label}
                      href={link.href}
                      className="block text-sm text-[#f5fbff] transition hover:text-[#9ed7ff]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-[#8fb9d6] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} iNTERFACEWARE. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/resources" className="transition hover:text-white">
              Resources
            </Link>
            <Link href="/pricing" className="transition hover:text-white">
              Pricing
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
