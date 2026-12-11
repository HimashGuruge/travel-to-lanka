import PageBanner from "../../components/PageBanner.jsx";
const BEACHES = [
  {
    name: "මිරිස්ස",
    en: "Mirissa",
    text: "දකුණු වෙරළේ ජනප්‍රියතම වෙරළ. නැගිට බඳුනක් මෙන් වට වූ මෙම වෙරළේ රැයක් සන්සුන් කැලේ, වෙරළබඩ කැෆේ සහ සන්ධ්‍යා හිරු බැස යාම අත්විඳිය හැක. මිරිස්ස වරායෙන් නෙව්තීරුයන් නිරීක්ෂණය ද ජනප්‍රියයි."
  },
  {
    name: "උණාවාතුණ",
    en: "Unawatuna",
    text: "ගාලුවෙන් මිනිත්තු කිහිපයක් දුරින් පිහිටි සුළු බඳුනක වෙරළ. මෙහි මුහුද සාමවාන් බැවින් පිහිනුමට සුදුසුය. ජපාන සාම ස්මාරකයෙන් බලන විට රාත්‍රී දර්ශන මනරම් ය."
  },
  {
    name: "ඇරුගම් බේ",
    en: "Arugam Bay",
    text: "ලෝක ප්‍රසිද්ධ සර්ෆිං ස්ථානයක්. මැයි–සැප්තැම්බර් කාලයේදී ලෝකයෙන් පැමිණෙන සර්ෆර් මෙයට එක් වේ. මාසයන් කිහිපයක් දුරට දිගු වෙරළ සහ නිදහස් වාතාවරණයකින් යුක්ත ය."
  },
  {
    name: "පස්සිකුඩ",
    en: "Passikudah",
    text: "නැගෙනහිර වෙරළේ පිහිටි ඉතාම සාමවාන්, ගැඹුරු නොවන වෙරළකි. සම්පූර්ණයෙන්ම මුහුද හා ගැඹුරු වන තෙක්ම පා ගමනින් යා හැක. මාලිගා වර්ග සහ ආරාම ඉතාම ලාභදායී ය."
  },
  {
    name: "නිලවේලි",
    en: "Nilaveli (Trincomalee)",
    text: "නැගෙනහිර වෙරළේ ලස්සනම වෙරළකි. පිජියන් දිවයින (Pigeon Island) වෙත බෝට්ටු ගමන් සහ දිවයින අසල මාළු සහ කුහුඹු පාසල් නරඹන ස්නෝර්කලිං ක්‍රීඩාව ජනප්‍රිය ය. පස්සිකුදාවෙන් මිනිත්තු කිහිපයක් දුරින් පිහිටා ඇත."
  },
  {
    name: "බෙන්තොට",
    en: "Bentota",
    text: "ජල ක්‍රීඩා සඳහා වඩාත්ම සුදුසු වෙරළයි. ජෙට් ස්කයි, වෙනි සර්ෆිං සහ කැයාකිං වැනි ක්‍රීඩා මෙහි ලබා ගත හැක. බෙන්තොට ගඟ තුළින් මැංග්‍රෝව් වනාන්තර සංචාරයක් ද ඇත."
  },
  {
    name: "වෙලිගම",
    en: "Weligama",
    text: "ආරම්භක සර්ෆර් සඳහා හොඳම වෙරළයි. සුළු රළු සහ දිගු වෙරළ මීට සුදුසු ය. එසේම මානව ශිල්පීන්ගේ උඩින් මසුන් ඇල්ලීමේ ජාතික ක්‍රීඩාව දැක බලා ගත හැක."
  },
  {
    name: "කැල්පිටිය",
    en: "Kalpitiya",
    text: "ඩෝල්ෆින් නිරීක්ෂණය සහ කයිට් සර්ෆිං සඳහා ලෝකයේ දන්නා ස්ථානයකි. ඩීසර් ලගූනෝ, වැසුමුළු දිවයින සහ මධුරා දූපත් ගමන් මෙතැනින් සිදු කෙරේ."
  }
];

const TIPS = [
  "බස්නාහිර සහ දකුණු වෙරළ නොවැම්බර්–අප්‍රේල් දී සහ නැගෙනහිර වෙරළ මැයි–සැප්තැම්බර් දී වඩාත්ම ලස්සන ය.",
  "කොග්ගල සහ වෙලිගම හි 'තිත්තා මසුන් ඇල්ලීම' දැකීමට උදෑසන ටිකක් ඉදිරියෙන් යන්න.",
  "මුහුදු ආරක්ෂාව සඳහා සෑම විටම සේදුම්කරුගේ ධජ වර්ණ පරීක්ෂා කර, රැයේ සුළු වේලාවල පිහිනන්න."
];

const TIP_ACCENTS = ["border-ocean", "border-gold", "border-sunset"];

export const metadata = {
  title: "Beaches — ශ්‍රී ලංකාවේ මුහුදු වෙරළ",
  description:
    "Sri Lanka's best beaches — Mirissa, Unawatuna, Arugam Bay, Passikudah, Nilaveli and tips for a perfect beach holiday."
};

export default function BeachesPage() {
  return (
    <>
      <PageBanner
        image="/images-small/beach.jpg"
        kicker="Beaches & Coasts"
        title="ශ්‍රී ලංකාවේ මුහුදු වෙරළ"
      />
      <section id="beaches" className="page-enter bg-foam px-6 py-14 dark:bg-night">
        <div className="mx-auto max-w-[1100px]">
          <p className="mb-8 max-w-[820px] font-sinhala leading-[1.8] text-muted dark:text-[#9ECBC5]">
            ශ්‍රී ලංකාව කොටසකින් මුහුදු වෙරළ 1,400 km පමණ පිහිටා ඇත.
            බස්නාහිර, දකුණු සහ නැගෙනහිර වෙරළ සියල්ලම වෙනස් සුන්දරත්වයන් ගනී.
            පහත දැක්වෙන වෙරළ අතරින් ඔබේ ගමනට සුදුසුම තෝරා ගන්න.
          </p>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
            {BEACHES.map((b) => (
              <div
                key={b.name}
                className="rounded-lg border-l-4 border-ocean bg-white px-[18px] py-4 dark:bg-panel"
              >
                <span className="mb-0.5 block font-sinhala text-[1.1rem] font-bold text-deep dark:text-foam">
                  {b.name}
                </span>
                <span className="mb-2 block font-mono text-[0.75rem] uppercase tracking-wide text-sunset dark:text-gold">
                  {b.en}
                </span>
                <span className="font-sinhala text-[0.95rem] leading-[1.8] text-ink dark:text-foam">
                  {b.text}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl bg-white p-7 shadow-[0_6px_20px_rgba(21,94,117,0.08)] dark:bg-panel">
            <h3 className="mb-4 font-sinhala text-[1.25rem] font-bold text-deep dark:text-foam">
              වෙරළ සංචාර උපදෙස්
            </h3>
            <ul className="m-0 list-none p-0">
              {TIPS.map((tip, i) => (
                <li
                  key={tip}
                  className={`mb-[14px] rounded-lg border-l-4 ${
                    TIP_ACCENTS[i % TIP_ACCENTS.length]
                  } bg-foam px-[18px] py-[14px] font-sinhala leading-[1.8] text-ink transition-all last:mb-0 hover:translate-x-1 hover:shadow-[0_4px_14px_rgba(21,94,117,0.12)] dark:bg-panel2 dark:text-foam dark:hover:shadow-[0_4px_14px_rgba(0,0,0,0.4)]`}
                >
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}