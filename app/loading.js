/** Shown while a page's server data (MongoDB) is still loading. */
export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="page-enter mx-auto max-w-[1100px] px-6 py-24 text-center"
    >
      <div
        aria-hidden
        className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-ocean/30 border-t-ocean dark:border-gold/30 dark:border-t-gold"
      />
      <p className="font-mono text-[0.85rem] uppercase tracking-[2px] text-muted dark:text-[#B4BE96]">
        Loading…
      </p>
    </div>
  );
}