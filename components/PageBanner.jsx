import Image from "next/image";
import WaveDivider from "./WaveDivider.jsx";

/**
 * Compact photo banner for interior pages — same mood as the homepage
 * hero but smaller: themed photo, gradient, kicker label and headline.
 *
 * image:  path under /public (e.g. "/images-small/beach.jpg")
 * kicker: small uppercase label above the title
 * title:  large headline (usually Sinhala)
 */
export default function PageBanner({ image, kicker, title }) {
  return (
    <section className="relative flex min-h-[44vh] items-end overflow-hidden bg-deep">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* readability gradient */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(21,94,117,0.85),rgba(224,168,46,0.18)_55%,transparent)]"
      />

      {/* drifting glow blob */}
      <div
        aria-hidden
        className="animate-drift pointer-events-none absolute -right-16 top-6 h-44 w-44 rounded-full bg-ocean/25 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1100px] px-6 pb-20 pt-16">
        {kicker && (
          <div className="animate-rise font-mono text-[0.8rem] uppercase tracking-[3px] text-[#F2ECDB]">
            {kicker}
          </div>
        )}
        <h1
          className="animate-rise mt-2 text-[2.4rem] font-extrabold leading-tight text-white max-[600px]:text-[1.7rem]"
          style={{ animationDelay: "120ms" }}
        >
          {title}
        </h1>
      </div>

      <WaveDivider
        tone="deep"
        className="absolute bottom-0 left-0 right-0 z-10"
      />
    </section>
  );
}