const WORDS = [
  "Sigiriya",
  "Ella",
  "Nuwara Eliya",
  "Trincomalee",
  "Mirissa",
  "Kandy",
  "Galle Fort",
  "Jaffna",
  "Adam's Peak",
  "Yala",
  "Hatton",
  "Arugam Bay"
];

/** Infinite scrolling strip of destination names. Pauses on hover. */
export default function Marquee() {
  const line = WORDS.join("  ·  ") + "  ·  ";
  return (
    <div
      aria-hidden
      className="marquee border-y-2 border-ocean/25 py-3 font-mono text-[0.85rem] uppercase tracking-[3px] text-ocean dark:text-[#A9C6BE]"
    >
      <div className="marquee-track">
        <span>{line}</span>
        <span>{line}</span>
      </div>
    </div>
  );
}