/**
 * Link chips — source/watch links. Default variant: ocean on foam.
 * `film` variant: sunset on sand (used inside Cinema/Mountain detail cards).
 */
export default function LinkChips({ links, variant = "default" }) {
  if (!links || links.length === 0) return null;

  const base =
    "inline-block rounded-md border px-2.5 py-[5px] font-mono text-[0.75rem] no-underline transition";
  const styles =
    variant === "film"
      ? "border-sunset/25 bg-sand text-sunset hover:-translate-y-[2px] hover:bg-sunset hover:text-white"
      : "border-ocean/25 bg-foam text-ocean hover:-translate-y-[2px] hover:bg-ocean hover:text-white";

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {links.map((l) => (
        <a key={l.url} href={l.url} target="_blank" rel="noopener" className={`${base} ${styles}`}>
          {l.label}
        </a>
      ))}
    </div>
  );
}