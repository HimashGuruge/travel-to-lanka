import Link from "next/link";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/mountains", label: "Mountains" },
  { to: "/beaches", label: "Beaches" },
  { to: "/wildlife", label: "Wildlife" },
  { to: "/food", label: "Food" },
  { to: "/transport", label: "Transport" },
  { to: "/hotels", label: "Hotels" },
  { to: "/facts", label: "Facts" },
  { to: "/about", label: "About" },
  { to: "/history", label: "History" },
  { to: "/cinema", label: "Cinema" }
];

export default function Footer() {
  return (
    <footer className="bg-deep px-6 py-8 text-center text-[0.85rem] text-[#EBEBD8]">
      <nav aria-label="Footer" className="mb-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
        {LINKS.map((l) => (
          <Link
            key={l.to}
            href={l.to}
            className="text-foam/80 no-underline transition-colors hover:text-[#EBEBD8]"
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
        className="text-[#EBEBD8] no-underline hover:underline"
      >
        Pexels
      </a>{" "}
      (free to use) · Made with ❤ for travellers
    </footer>
  );
}