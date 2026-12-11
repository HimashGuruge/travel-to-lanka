import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-enter mx-auto max-w-[1100px] px-6 py-12">
      <h1 className="mb-6 border-l-[6px] border-ocean pl-[14px] text-[1.8rem] font-bold">
        Page not found
      </h1>
      <p className="max-w-[820px] font-sinhala leading-[1.8] text-muted dark:text-[#B4BE96]">
        That page doesn't exist.{" "}
        <Link href="/" className="text-ocean dark:text-gold no-underline hover:underline">
          Back to the home page
        </Link>
        .
      </p>
    </section>
  );
}