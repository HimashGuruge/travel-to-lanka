import WaveDivider from "./WaveDivider.jsx";

export default function Intro() {
  return (
    <section className="relative overflow-hidden bg-deep px-6 pb-16 pt-10 text-center text-white">
      {/* drifting glow blobs */}
      <div
        aria-hidden
        className="animate-drift pointer-events-none absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-ocean/30 blur-3xl"
      />
      <div
        aria-hidden
        className="animate-drift pointer-events-none absolute -right-16 top-0 h-40 w-40 rounded-full bg-ocean/25 blur-3xl"
        style={{ animationDelay: "-4s", animationDuration: "12s" }}
      />

      <p className="relative mx-auto max-w-[720px] font-mono text-[0.8rem] uppercase tracking-[2px] text-[#EBEBD8]">
        Where to go
      </p>
      <p className="relative mx-auto max-w-[720px]">
        Sri Lanka is small, but it is full of contrast: UNESCO forts, wild
        elephants, slow trains through tea country, and warm Indian-Ocean
        beaches. Here are the places every traveller should see.
      </p>

      <WaveDivider tone="sand" className="absolute bottom-0 left-0 right-0" />
    </section>
  );
}