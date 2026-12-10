import { db } from "../../lib/db.js";
import { Fact } from "../../lib/models.js";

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
    <section id="facts" className="page-enter bg-foam px-6 py-10">
      <div className="mx-auto max-w-[1100px]">
        <h1 className="mb-4 text-[1.6rem] text-deep">සංඛ්‍යාලේඛනවලින් ශ්‍රී ලංකාව</h1>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4">
          {items.map((f) => (
            <div key={String(f._id)} className="rounded-lg bg-white/75 px-4 py-[14px] dark:bg-panel">
              <b className="block text-[1.4rem] text-deep">{f.value}</b>
              <span className="text-[0.85rem] text-[#3E5F58]">{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}