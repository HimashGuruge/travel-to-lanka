"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import WaveDivider from "./WaveDivider.jsx";

const SLIDES = [
  {
    src: "/images-small/sigiriya.jpg",
    place: "Sigiriya",
    line: "A 1,500-year-old rock fortress rising out of the jungle.",
  },
  {
    src: "/images-small/elephant.jpg",
    place: "Wild Lanka",
    line: "Elephants herding through national parks and misty hills.",
  },
  {
    src: "/images-small/train.jpg",
    place: "Tea-country line",
    line: "The great train ride — Kandy to Ella, slow and green.",
  },
  {
    src: "/images-small/beach.jpg",
    place: "Golden coast",
    line: "Palm-backed beaches on both shores of the island.",
  },
];

const WORDS = ["The", "Island", "of", "a", "Thousand", "Wonders"];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance the slideshow; pause on hover, skip entirely when the
  // user prefers reduced motion.
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % SLIDES.length),
      5000
    );
    return () => clearInterval(id);
  }, [paused]);

  const slide = SLIDES[index];

  return (
    <section
      className="relative flex min-h-[78vh] items-end overflow-hidden bg-deep"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* crossfading background photos */}
      {SLIDES.map((s, i) => (
        <div
          key={s.src}
          aria-hidden
          className={`absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.src}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ))}

      {/* readability gradient */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(21,94,117,0.82),rgba(224,168,46,0.22)_55%,transparent)]"
      />

      {/* drifting glow blob */}
      <div
        aria-hidden
        className="animate-drift pointer-events-none absolute -left-16 top-8 h-56 w-56 rounded-full bg-ocean/30 blur-3xl"
      />

      <div className="relative z-10 max-w-[900px] px-6 pb-24 pt-12">
        <div className="animate-rise font-mono text-[0.85rem] uppercase tracking-[3px] text-[#F2ECDB]">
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

        {/* per-slide caption; the key remount replays the rise animation */}
        <div key={index} className="animate-rise">
          <div className="font-mono text-[0.8rem] uppercase tracking-[2px] text-[#F2ECDB]">
            {String(index + 1).padStart(2, "0")} · {slide.place}
          </div>
          <p className="mt-1 max-w-[560px] text-[#F2ECDB]">{slide.line}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#destinations"
            className="rounded-full bg-ocean px-5 py-2.5 font-semibold text-white no-underline transition hover:brightness-110"
          >
            Explore destinations
          </a>
          <Link
            href="/about"
            className="rounded-full border-2 border-foam/60 px-5 py-2.5 font-semibold text-foam no-underline transition hover:border-gold hover:text-[#F2ECDB]"
          >
            Plan your trip
          </Link>
        </div>

        {/* slide dots */}
        <div className="mt-6 flex gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              onClick={() => setIndex(i)}
              aria-label={`Show ${s.place}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-7 bg-gold" : "w-2 bg-foam/50 hover:bg-foam"
              }`}
            />
          ))}
        </div>
      </div>

      <div
        aria-hidden
        className="absolute bottom-24 right-8 z-10 hidden flex-col items-center gap-1 text-[#F2ECDB] sm:flex"
      >
        <span className="font-mono text-[0.7rem] uppercase tracking-[2px]">
          scroll
        </span>
        <span className="animate-bob text-[1.2rem]">▾</span>
      </div>

      <WaveDivider
        tone="deep"
        className="absolute bottom-0 left-0 right-0 z-10"
      />
    </section>
  );
}