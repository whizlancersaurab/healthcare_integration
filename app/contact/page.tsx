import type { Metadata } from "next";
import { submitContact } from "@/app/contact/actions";
import { hasSupabaseEnv } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact page with Supabase-backed lead capture.",
};

type ContactProps = {
  searchParams: Promise<{ status?: string }>;
};

const messages: Record<string, string> = {
  sent: "Your message was saved to Supabase.",
  missing: "Please complete the required fields before submitting.",
  env: "Supabase environment variables are missing. Configure them to store submissions.",
  error: "The form could not be saved. Check your Supabase table and permissions.",
};

export default async function ContactPage({ searchParams }: ContactProps) {
  const params = await searchParams;
  const message = params.status ? messages[params.status] : null;
  const configured = hasSupabaseEnv();

  return (
    <main className="section-pad">
      <div className="shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-[2rem] border border-[var(--color-line)] bg-[var(--color-panel)] p-8">
          <p className="eyebrow">Contact</p>
          <h1 className="display-title mt-5 text-5xl font-semibold tracking-[-0.06em] text-[var(--color-ink)]">
            Talk to the integration team.
          </h1>
          <p className="mt-5 text-base leading-8 text-[var(--color-ink-muted)]">
            Contact the integration team and store submissions directly in Supabase.
          </p>
          <div className="mt-8 space-y-4 rounded-[1.5rem] bg-[var(--color-surface)] p-6 text-sm leading-7 text-[var(--color-ink)]">
            <p>Toronto, Ontario</p>
            <p>+1 (866) 411-7406</p>
            <p>info@interfaceware.com</p>
            <p>{configured ? "Supabase is configured." : "Supabase env vars are not configured yet."}</p>
          </div>
        </section>

        <section className="rounded-[2rem] border border-[var(--color-line)] bg-white p-8 shadow-[0_20px_60px_rgba(22,50,79,0.06)]">
          {message ? (
            <div className="mb-6 rounded-2xl bg-[var(--color-highlight)] px-4 py-3 text-sm text-[var(--color-ink)]">
              {message}
            </div>
          ) : null}
          <form action={submitContact} className="grid gap-4">
            <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
              Name
              <input
                name="name"
                required
                className="rounded-2xl border border-[var(--color-line)] px-4 py-3 outline-none transition focus:border-[var(--color-accent)]"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
              Email
              <input
                name="email"
                type="email"
                required
                className="rounded-2xl border border-[var(--color-line)] px-4 py-3 outline-none transition focus:border-[var(--color-accent)]"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
              Company
              <input
                name="company"
                className="rounded-2xl border border-[var(--color-line)] px-4 py-3 outline-none transition focus:border-[var(--color-accent)]"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
              What are you interested in?
              <input
                name="interest"
                placeholder="HL7, FHIR, Epic, migration, or services"
                className="rounded-2xl border border-[var(--color-line)] px-4 py-3 outline-none transition focus:border-[var(--color-accent)]"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
              Message
              <textarea
                name="message"
                required
                rows={6}
                className="rounded-2xl border border-[var(--color-line)] px-4 py-3 outline-none transition focus:border-[var(--color-accent)]"
              />
            </label>
            <button
              type="submit"
              className="rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-strong)]"
            >
              Submit
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
