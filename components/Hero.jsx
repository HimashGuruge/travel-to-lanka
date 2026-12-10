"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import WaveDivider from "./WaveDivider.jsx";

const WORDS = ["The", "Island", "of", "a", "Thousand", "Wonders"];

export default function Hero() {
  const bgRef = useRef(null);

  // Parallax: drift the background image down as the page scrolls.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 500);
        if (bgRef.current) {
          bgRef.current.style.transform = `translateY(${y * 0.28}px) scale(1.1)`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-deep">
      <div
        ref={bgRef}
        aria-hidden
        className="absolute left-0 right-0 -top-[35%] bottom-0 will-change-transform"
      >
        <Image
          src="/images-small/travel.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,59,56,0.78),rgba(232,106,51,0.25)_60%,transparent)]"
      />

      {/* drifting glow blobs */}
      <div
        aria-hidden
        className="animate-drift pointer-events-none absolute -left-16 top-8 h-56 w-56 rounded-full bg-gold/25 blur-3xl"
      />
      <div
        aria-hidden
        className="animate-drift pointer-events-none absolute right-10 top-24 h-44 w-44 rounded-full bg-sunset/25 blur-3xl"
        style={{ animationDelay: "-6s", animationDuration: "11s" }}
      />

      <div className="relative z-10 max-w-[900px] px-6 pb-20 pt-12">
        <div className="animate-rise font-mono text-[0.85rem] uppercase tracking-[3px] text-gold">
          Sri Lanka · South Asia
        </div>
        <h1 className="mt-2 mb-3 text-[4.2rem] font-extrabold leading-[1.1] text-white max-[600px]:text-[2.6rem]">
          {WORDS.map((w, i) => (
            <span
              key={w}
              className="animate-rise mr-[0.35em] inline-block"
              style={{ animationDelay: `${120 + i * 110}ms` }}
            >
              {w}
            </span>
          ))}
        </h1>
        <p
          className="animate-rise max-w-[560px] text-[#EAF2EE]"
          style={{ animationDelay: "900ms" }}
        >
          From ancient rock fortresses to golden beaches and misty tea hills —
          Sri Lanka packs a whole world into one small island.
        </p>
      </div>

      <div
        aria-hidden
        className="absolute bottom-24 right-8 z-10 hidden flex-col items-center gap-1 text-gold sm:flex"
      >
        <span className="font-mono text-[0.7rem] uppercase tracking-[2px]">
          scroll
        </span>
        <span className="animate-bob text-[1.2rem]">▾</span>
      </div>

      <WaveDivider tone="deep" className="absolute bottom-0 left-0 right-0 z-10" />
    </section>
  );
}