"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import LinkChips from "./LinkChips.jsx";
import Reveal from "./Reveal.jsx";

export default function Destinations({ items }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites") || "[]");
    } catch {
      return [];
    }
  });

  const tags = useMemo(
    () => Array.from(new Set(items.map((d) => d.tag))),
    [items]
  );

  const toggleFavorite = (id) => {
    const key = String(id);
    const next = favorites.includes(key)
      ? favorites.filter((f) => f !== key)
      : [...favorites, key];
    setFavorites(next);
    try {
      localStorage.setItem("favorites", JSON.stringify(next));
    } catch {}
  };

  const filtered = items.filter((d) => {
    const q = query.trim().toLowerCase();
    return (
      (!tag || d.tag === tag) &&
      (q === "" ||
        d.name.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q))
    );
  });

  const chip = (active) =>
    `rounded-full border-2 px-3 py-1 text-[0.8rem] font-mono uppercase tracking-wide transition ${
      active
        ? "border-ocean bg-ocean text-white"
        : "border-ocean/40 text-muted hover:border-ocean hover:text-ocean dark:border-ocean/60 dark:text-[#9ECBC5]"
    }`;

  return (
    <section id="destinations" className="mx-auto max-w-[1100px] px-6 py-12">
      <h2 className="text-pan mb-6 border-l-[6px] border-ocean pl-[14px] text-[1.8rem] font-bold">
        ප්‍රධාන ගමන් ස්ථාන
      </h2>

      <div className="mb-7 flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search destinations…"
          aria-label="Search destinations"
          className="w-full max-w-[300px] rounded-full border-2 border-ocean/40 bg-white px-4 py-2 text-[0.95rem] text-ink transition focus:border-ocean focus:outline-none dark:bg-panel dark:border-ocean/60 dark:text-foam"
        />
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setTag(null)} className={chip(tag === null)}>
            All
          </button>
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(tag === t ? null : t)}
              className={chip(tag === t)}
            >
              {t}
            </button>
          ))}
        </div>
        {favorites.length > 0 && (
          <span className="font-mono text-[0.8rem] text-sunset dark:text-gold">
            ♥ {favorites.length} saved
          </span>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted dark:text-[#9ECBC5]">No destinations match that search.</p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-5">
          {filtered.map((d, i) => (
            <Reveal key={String(d._id)} delay={i * 60}>
              <div className="group relative overflow-hidden rounded-lg bg-white shadow-[0_6px_20px_rgba(21,94,117,0.12)] transition hover:-translate-y-[6px] hover:shadow-[0_14px_30px_rgba(21,94,117,0.22)] dark:bg-panel">
                <img
                  src={d.image}
                  alt={d.name}
                  loading="lazy"
                  decoding="async"
                  className="h-[220px] w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.08]"
                />
                <div aria-hidden className="sheen" />
                <button
                  onClick={() => toggleFavorite(d._id)}
                  aria-label={
                    favorites.includes(String(d._id))
                      ? "Remove from favorites"
                      : "Save to favorites"
                  }
                  title="Save to favorites"
                  className={`absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[1rem] shadow transition hover:scale-110 ${
                    favorites.includes(String(d._id)) ? "text-sunset" : "text-muted"
                  }`}
                >
                  {favorites.includes(String(d._id)) ? "♥" : "♡"}
                </button>
                <div className="p-4">
                  <div className="font-mono text-[0.75rem] uppercase tracking-[2px] text-ocean dark:text-gold">
                    {d.tag}
                  </div>
                  <h3 className="mt-1 mb-1.5 text-[1.25rem]">{d.name}</h3>
                  <p className="text-[0.95rem] text-muted dark:text-[#9ECBC5]">
                    {d.description}
                  </p>
                  {d.linkUrl && <LinkChips links={[{ label: d.linkLabel, url: d.linkUrl }]} />}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}