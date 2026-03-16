import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-pad">
      <div className="shell rounded-[2rem] border border-[var(--color-line)] bg-[var(--color-panel)] p-10 text-center">
        <p className="eyebrow justify-center">Not Found</p>
        <h1 className="display-title mt-4 text-4xl font-semibold tracking-[-0.05em] text-[var(--color-ink)]">
          That page could not be found.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[var(--color-ink-muted)]">
          Use the main navigation to jump back into the marketing pages, case studies, resources,
          or contact flow.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold text-white"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
