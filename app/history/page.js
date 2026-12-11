import { db } from "../../lib/db.js";
import { HistorySection } from "../../lib/models.js";
import RichText from "../../components/RichText.jsx";
import PageBanner from "../../components/PageBanner.jsx";

export const metadata = {
  title: "History & Politics — ශ්‍රී ලංකාවේ ඉතිහාසය",
  description:
    "Over 2,500 years of Sri Lankan history — ancient kingdoms, UNESCO World Heritage sites, cultural heritage and modern politics."
};

export const dynamic = "force-dynamic";

export default async function HistoryPage() {
  await db();
  const items = await HistorySection.find().sort({ order: 1 }).lean();

  return (
    <>
      <PageBanner
        image="/images-small/sigiriya.jpg"
        kicker="History & Politics"
        title="ශ්‍රී ලංකාවේ ඉතිහාසය සහ දේශපාලනය"
      />
      <section id="history" className="page-enter bg-white dark:bg-panel px-6 py-14">
        <div className="mx-auto max-w-[1100px]">
          <p className="mb-8 max-w-[800px] font-sinhala leading-[1.8] text-muted dark:text-[#9ECBC5]">
            ශ්‍රී ලංකාවේ වසර 2,500කට අධික ඉතිහාසය, පුරාණ ලෝක උරුම සම්පත්, සංස්කෘතික
            උරුමය සහ නූතන දේශපාලන "ගේම්" (බල අරගල) පිළිබඳ විස්තර පහත දැක්වේ.
          </p>

          {items.map((s) => (
            <div
              key={String(s._id)}
              className="mb-[26px] rounded-xl bg-foam dark:bg-panel2 p-7 shadow-[0_6px_20px_rgba(21,94,117,0.08)]"
            >
              <h3 className="mb-4 font-sinhala text-[1.25rem] font-bold text-deep dark:text-foam">{s.title}</h3>
              {s.lead && (
                <p className="mb-1.5 font-sinhala leading-[1.8] text-ink dark:text-foam">
                  <RichText text={s.lead} />
                </p>
              )}
              {s.blocks.map((b, bi) => (
                <div key={bi}>
                  {b.heading && (
                    <h4 className="mb-3 mt-5 font-sinhala text-[1.05rem] font-semibold text-deep dark:text-[#9ECBC5]">
                      {b.heading}
                    </h4>
                  )}
                  {b.items.map((it, ii) =>
                    it.type === "table" ? (
                      <table
                        key={ii}
                        className="w-full overflow-hidden rounded-[10px] border-collapse bg-white dark:bg-panel font-sinhala shadow-[0_4px_14px_rgba(21,94,117,0.08)]"
                      >
                        <tbody>
                          <tr>
                            {it.headers.map((h) => (
                              <th
                                key={h}
                                className="bg-deep px-4 py-[14px] text-left text-[0.92rem] font-semibold text-white"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                          {it.rows.map((row, ri) => (
                            <tr key={ri}>
                              {row.map((cell, ci) => (
                                <td
                                  key={ci}
                                  className={`px-4 py-[14px] align-top leading-[1.7] text-ink dark:text-foam ${
                                    ri === it.rows.length - 1 ? "" : "border-b border-foam"
                                  }`}
                                >
                                  <RichText text={cell} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <ul key={ii} className="m-0 list-none p-0">
                        <li className="mb-[14px] rounded-lg border-l-4 border-ocean bg-white dark:bg-panel px-[18px] py-4 font-sinhala leading-[1.8] text-ink dark:text-foam last:mb-0">
                          <b className="text-deep dark:text-foam">
                            <RichText text={it.label} />
                          </b>{" "}
                          <RichText text={it.text} />
                        </li>
                      </ul>
                    )
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}