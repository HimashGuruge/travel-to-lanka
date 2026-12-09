"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle.jsx";

const LINKS = [
  { to: "/mountains", label: "Mountains" },
  { to: "/facts", label: "Facts" },
  { to: "/about", label: "About" },
  { to: "/history", label: "History" },
  { to: "/cinema", label: "Cinema" }
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (to) =>
    `ml-[18px] text-[0.95rem] no-underline transition-colors hover:text-ocean ${
      pathname === to
        ? "font-semibold text-ocean"
        : "text-muted dark:text-[#A9C6BE]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ocean bg-white/85 px-6 py-4 backdrop-blur-md dark:bg-panel/85">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="text-[1.2rem] font-extrabold tracking-wide text-ink no-underline dark:text-foam"
        >
          Travel<span className="text-sunset">·</span>to Lanka
        </Link>
        <div className="flex items-center gap-3">
          <nav className="max-[600px]:hidden">
            {LINKS.map((l) => (
              <Link key={l.to} href={l.to} className={linkClass(l.to)}>
                {l.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="hidden rounded-md border-2 border-ocean/40 px-3 py-1 text-[1.1rem] transition hover:bg-foam dark:border-ocean/60 dark:hover:bg-panel2 max-[600px]:inline-flex"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mt-3 hidden flex-col border-t border-ocean/20 pt-2 max-[600px]:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              href={l.to}
              onClick={() => setOpen(false)}
              className={`py-2 text-[0.95rem] no-underline ${
                pathname === l.to
                  ? "font-semibold text-ocean"
                  : "text-muted dark:text-[#A9C6BE]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}