"use client";

/** Shown when a page fails to load (e.g. the database is unreachable). */
export default function Error({ reset }) {
  return (
    <section className="page-enter mx-auto max-w-[1100px] px-6 py-24 text-center">
      <h1 className="mb-4 text-[1.8rem] font-bold">Something went wrong</h1>
      <p className="mb-7 text-muted dark:text-[#9ECBC5]">
        The page could not be loaded. Please check your connection and try again.
      </p>
      <button
        onClick={reset}
        className="rounded-lg bg-ocean px-7 py-3 font-bold text-white transition hover:-translate-y-[2px] hover:bg-deep"
      >
        Try again
      </button>
    </section>
  );
}