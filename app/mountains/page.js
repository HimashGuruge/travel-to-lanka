import { db } from "../../lib/db.js";
import { Mountain, MountainDetail } from "../../lib/models.js";
import LinkChips from "../../components/LinkChips.jsx";
import PageBanner from "../../components/PageBanner.jsx";

export const metadata = {
  title: "Top 10 Mountains — ශ්‍රී ලංකාවේ උසම කඳු 10",
  description:
    "The ten highest mountains of Sri Lanka with heights in metres and feet, plus notes on the famous peaks of the central highlands."
};

export const dynamic = "force-dynamic";

export default async function MountainsPage() {
  await db();
  const [rows, details] = await Promise.all([
    Mountain.find().sort({ rank: 1 }).lean(),
    MountainDetail.find().sort({ order: 1 }).lean()
  ]);

  return (
    <>
      <PageBanner
        image="/images-small/adam-peak.jpg"
        kicker="Mountains & Hills"
        title="ශ්‍රී ලංකාවේ උසම කඳු 10"
      />
      <section id="mountains" className="page-enter mx-auto max-w-[1100px] px-6 py-12">
        <p className="mb-6 max-w-[820px] font-sinhala leading-[1.8] text-muted dark:text-[#9ECBC5]">
          ශ්‍රී ලංකාවේ උසම කඳු පිහිටා ඇත්තේ මධ්‍යම කඳුකරයේය. එම කඳු අතරින්
          උසින්ම මුල් 10 පිළිබඳ විස්තර පහත දක්වා ඇත.
        </p>

        <table className="w-full overflow-hidden rounded-[10px] border-collapse bg-white dark:bg-panel font-sinhala shadow-[0_4px_14px_rgba(21,94,117,0.08)]">
          <tbody>
            <tr>
              <th className="bg-deep px-4 py-[14px] text-left text-[0.92rem] font-semibold text-white">ස්ථානය</th>
              <th className="bg-deep px-4 py-[14px] text-left text-[0.92rem] font-semibold text-white">කන්දේ නම</th>
              <th className="bg-deep px-4 py-[14px] text-left text-[0.92rem] font-semibold text-white">උස (මීටර් / අඩි)</th>
              <th className="bg-deep px-4 py-[14px] text-left text-[0.92rem] font-semibold text-white">දිස්ත්‍රික්කය / ප්‍රදේශය</th>
            </tr>
            {rows.map((m) => (
              <tr key={String(m._id)}>
                <td className="border-b border-foam dark:border-panel2 px-4 py-[14px] align-top leading-[1.7] text-ink dark:text-foam">
                  <b className="text-ocean dark:text-gold">{m.rank}</b>
                </td>
                <td className="border-b border-foam dark:border-panel2 px-4 py-[14px] align-top leading-[1.7] text-ink dark:text-foam">
                  <b className="text-ocean dark:text-gold">{m.name}</b>
                </td>
                <td className="border-b border-foam dark:border-panel2 px-4 py-[14px] align-top leading-[1.7] text-ink dark:text-foam">
                  {m.heightMeters} ({m.heightFeet})
                </td>
                <td className="border-b border-foam dark:border-panel2 px-4 py-[14px] align-top leading-[1.7] text-ink dark:text-foam">
                  {m.district}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="mt-[14px] mb-[26px] font-sinhala text-[0.85rem] text-muted dark:text-[#9ECBC5]">
          සටහන: විවිධ මූලාශ්‍රවල Conical Hill සහ මහා කුඩුගල කඳු පිළිබඳ උසෙහි
          සුළු වෙනස්කම් වාර්තා වේ.
        </p>

        <div className="mb-[26px] rounded-xl bg-white dark:bg-panel p-7 shadow-[0_6px_20px_rgba(21,94,117,0.08)]">
          <h3 className="mb-4 font-sinhala text-[1.25rem] font-bold text-deep dark:text-foam">
            ප්‍රසිද්ධ කඳු පිළිබඳ විශේෂ විස්තර
          </h3>
          {details.map((d) => (
            <div
              key={String(d._id)}
              className="mb-[14px] rounded-lg border-l-4 border-sunset bg-sand dark:bg-panel2 px-[18px] py-[14px] font-sinhala leading-[1.7] transition last:mb-0 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(21,94,117,0.16)]"
            >
              <span className="mb-1 block text-[1.1rem] font-bold text-deep dark:text-foam">{d.title}</span>
              <span className="text-[0.95rem] text-ink dark:text-foam">{d.note}</span>
              {d.linkUrl && <LinkChips variant="film" links={[{ label: d.linkLabel, url: d.linkUrl }]} />}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}