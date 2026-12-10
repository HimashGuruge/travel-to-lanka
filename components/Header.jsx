"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle.jsx";

const LINKS = [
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

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (to) =>
    `ml-[14px] text-[0.95rem] no-underline transition-colors hover:text-gold ${
      pathname === to
        ? "font-semibold text-gold"
        : "text-foam/80"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-foam/20 bg-deep/80 px-6 py-4 backdrop-blur-xl backdrop-saturate-150">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="text-[1.2rem] font-extrabold tracking-wide text-foam no-underline"
        >
          Travel<span className="text-sunset">·</span>to Lanka
        </Link>
        <div className="flex items-center gap-3">
          <nav aria-label="Main" className="max-[600px]:hidden">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                href={l.to}
                aria-current={pathname === l.to ? "page" : undefined}
                className={linkClass(l.to)}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="hidden rounded-md border-2 border-foam/40 px-3 py-1 text-[1.1rem] transition hover:border-gold hover:bg-foam/10 max-[600px]:inline-flex"
          >
            <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="mt-3 hidden flex-col border-t border-foam/20 pt-2 max-[600px]:flex"
        >
          {LINKS.map((l) => (
            <Link
              key={l.to}
              href={l.to}
              onClick={() => setOpen(false)}
              aria-current={pathname === l.to ? "page" : undefined}
              className={`py-2 text-[0.95rem] no-underline ${
                pathname === l.to
                  ? "font-semibold text-gold"
                  : "text-foam/80"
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