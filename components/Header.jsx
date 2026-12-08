"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { to: "/mountains", label: "Mountains" },
  { to: "/facts", label: "Facts" },
  { to: "/about", label: "About" },
  { to: "/history", label: "History" },
  { to: "/cinema", label: "Cinema" }
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between border-b-[3px] border-ocean bg-white px-6 py-4">
      <Link href="/" className="text-[1.2rem] font-extrabold tracking-wide text-ink no-underline">
        Travel<span className="text-sunset">·</span>to Lanka
      </Link>
      <nav className="max-[600px]:hidden">
        {LINKS.map((l) => (
          <Link
            key={l.to}
            href={l.to}
            className={`ml-[18px] text-[0.95rem] no-underline transition-colors hover:text-ocean ${
              pathname === l.to ? "font-semibold text-ocean" : "text-muted"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}