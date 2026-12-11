import { db } from "../../lib/db.js";
import { Film } from "../../lib/models.js";
import RichText from "../../components/RichText.jsx";
import LinkChips from "../../components/LinkChips.jsx";
import PageBanner from "../../components/PageBanner.jsx";

export const metadata = {
  title: "Cinema — ශ්‍රී ලංකාවේ සිනමා ඉතිහාසය",
  description:
    "The best of Sinhala cinema — classic award-winning films, modern critically acclaimed movies and commercial blockbusters."
};

export const dynamic = "force-dynamic";

const CATEGORIES = [
  {
    key: "classic",
    heading: "1. සම්භාව්‍ය සහ ජාත්‍යන්තර සම්මානලාභී චිත්‍රපට (Classic & Award-Winning)"
  },
  {
    key: "modern",
    heading: "2. නූතන සහ විචාරක පැසසුමට ලක් වූ චිත්‍රපට (Modern & Critically Acclaimed)"
  },
  {
    key: "commercial",
    heading: "3. වාණිජමය වශයෙන් අතිශය ජනප්‍රිය වූ චිත්‍රපට (Commercial Blockbusters)"
  }
];

export default async function CinemaPage() {
  await db();
  const films = await Film.find().sort({ order: 1 }).lean();

  return (
    <>
      <PageBanner
        image="/images-small/culture.jpg"
        kicker="Cinema"
        title="ශ්‍රී ලංකාවේ සිනමා ඉතිහාසය"
      />
      <section id="cinema" className="page-enter bg-foam px-6 py-14 dark:bg-night">
        <div className="mx-auto max-w-[1100px]">
          <p className="mb-8 max-w-[820px] font-sinhala leading-[1.8] text-muted dark:text-[#9ECBC5]">
            ශ්‍රී ලංකාවේ සිනමා ඉතිහාසය තුළ දේශීය මෙන්ම ජාත්‍යන්තර වශයෙන්ද ඉහළම ඇගයීමට
            ලක් වූ විශිෂ්ටතම සිංහල චිත්‍රපට කිහිපයක් පහත දැක්වේ.
          </p>

          {CATEGORIES.map(({ key, heading }) => {
            const categoryFilms = films.filter((f) => f.category === key);
            if (!categoryFilms.length) return null;
            return (
              <div
                key={key}
                className="mb-[26px] rounded-xl bg-white dark:bg-panel p-7 shadow-[0_6px_20px_rgba(21,94,117,0.08)]"
              >
                <h3 className="mb-[18px] font-sinhala text-[1.25rem] font-bold text-deep dark:text-foam">{heading}</h3>
                {categoryFilms.map((f) => (
                  <div
                    key={String(f._id)}
                    className="mb-[14px] rounded-lg border-l-4 border-sunset bg-sand dark:bg-panel2 px-[18px] py-[14px] font-sinhala leading-[1.7] transition last:mb-0 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(21,94,117,0.16)]"
                  >
                    <span className="mb-1 block text-[1.1rem] font-bold text-deep dark:text-foam">{f.title}</span>
                    <span className="mb-2 block text-[0.85rem] font-semibold text-deep dark:text-[#9ECBC5]">
                      අධ්‍යක්ෂණය: {f.director}
                    </span>
                    <span className="text-[0.95rem] text-ink dark:text-foam [&_b]:text-deep dark:[&_b]:text-[#9ECBC5]">
                      <RichText text={f.note} />
                    </span>
                    {f.links && f.links.length > 0 && (
                      <LinkChips variant="film" links={f.links} />
                    )}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}