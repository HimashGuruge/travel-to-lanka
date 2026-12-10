import Link from "next/link";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/mountains", label: "Mountains" },
  { to: "/facts", label: "Facts" },
  { to: "/food", label: "Food" },
  { to: "/about", label: "About" },
  { to: "/history", label: "History" },
  { to: "/cinema", label: "Cinema" }
];

export default function Footer() {
  return (
    <footer className="bg-deep px-6 py-8 text-center text-[0.85rem] text-[#A9C6BE]">
      <nav aria-label="Footer" className="mb-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
        {LINKS.map((l) => (
          <Link
            key={l.to}
            href={l.to}
            className="text-foam/80 no-underline transition-colors hover:text-gold"
          >
            {l.label}
          </Link>
        ))}
      </nav>
      Photos from{" "}
      <a
        href="https://www.pexels.com"
        target="_blank"
        rel="noopener"
        className="text-gold no-underline"
      >
        Pexels
      </a>{" "}
      (free to use) · Made with ❤ for travellers
    </footer>
  );
}