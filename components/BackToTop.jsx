"use client";

import { useEffect, useState } from "react";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-6 right-6 z-40 rounded-full bg-ocean px-4 py-3 text-[1.1rem] font-bold text-white shadow-[0_8px_24px_rgba(21,94,117,0.35)] transition hover:bg-deep hover:-translate-y-1"
    >
      ↑
    </button>
  );
}