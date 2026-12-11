import { db } from "../../lib/db.js";
import { Fact } from "../../lib/models.js";
import PageBanner from "../../components/PageBanner.jsx";

export const metadata = {
  title: "Sri Lanka by the Numbers — සංඛ්‍යාලේඛන",
  description:
    "Quick facts and statistics about Sri Lanka — key numbers at a glance."
};

export const dynamic = "force-dynamic";

export default async function FactsPage() {
  await db();
  const items = await Fact.find().sort({ order: 1 }).lean();

  return (
    <>
      <PageBanner
        image="/images-small/sigiriya-aerial.jpg"
        kicker="By the Numbers"
        title="සංඛ්‍යාලේඛනවලින් ශ්‍රී ලංකාව"
      />
      <section id="facts" className="page-enter bg-foam px-6 py-10 dark:bg-night">
        <div className="mx-auto max-w-[1100px]">
          <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4">
            {items.map((f) => (
              <div key={String(f._id)} className="rounded-lg bg-white/75 px-4 py-[14px] dark:bg-panel">
                <b className="block text-[1.4rem] text-deep dark:text-foam">{f.value}</b>
                <span className="text-[0.85rem] text-[#2E6E68] dark:text-[#9ECBC5]">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}