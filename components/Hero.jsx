export default function Hero() {
  return (
    <section className="relative flex min-h-[70vh] items-end bg-[url('/images-small/travel.jpg')] bg-cover bg-center">
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,59,56,0.75),rgba(232,106,51,0.25)_60%,transparent)]"
      />
      <div className="relative z-10 max-w-[900px] px-6 py-12">
        <div className="font-mono text-[0.85rem] uppercase tracking-[3px] text-gold">
          Sri Lanka · South Asia
        </div>
        <h1 className="mt-2 mb-3 text-[4.2rem] font-extrabold leading-[1.1] text-white max-[600px]:text-[2.6rem]">
          The Island of a Thousand Wonders
        </h1>
        <p className="max-w-[560px] text-[#EAF2EE]">
          From ancient rock fortresses to golden beaches and misty tea hills —
          Sri Lanka packs a whole world into one small island.
        </p>
      </div>
    </section>
  );
}