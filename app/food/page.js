import PageBanner from "../../components/PageBanner.jsx";
const DISHES = [
  {
    name: "රයිස් ඇන්ඩ් කරි",
    en: "Rice & Curry",
    text: "ශ්‍රී ලංකාවේ ජාතික ආහාරය මෙයයි. එකම පිඟානේ මාළු කරි, ඩාල් කරි, එළවළු කරි, පොල් සම්බෝල සහ පැපඩ් — වී පිඬු සමඟ සියල්ල එකට භුක්ති විඳින්න."
  },
  {
    name: "කොත්තු රොටි",
    en: "Kottu Roti",
    text: "කුඩා කොටස්වලට කපන ලද රොටි, එළවළු, බිත්තර, කුකුළු මස් හෝ මාළු සහ කුළුබඩු සමඟ උදුනේ ලෝහ තැටියක් මත කපමින් සාදන ජනප්‍රිය රාත්‍රී කෑම. එහි කපන හඬ ශ්‍රී ලාංකික රාත්‍රීයක අත්විඳිය යුතු අත්දැකීමකි."
  },
  {
    name: "ආප්ප",
    en: "Hoppers (Appa)",
    text: "හාල් පිටි සහ පොල් කිරි මිශ්‍ර කර කුඩා වටකුරු උදුනක් මත වටකොට පිළිස්සන පැනකේක් වැනි ආහාරය. බිත්තර ආප්ප, කිරි ආප්ප වැනි වර්ග ඇත. උදෑසනට සහ රාත්‍රී ආහාරයට ජනප්‍රියයි."
  },
  {
    name: "ඉඳි ආප්ප",
    en: "String Hoppers",
    text: "හාල් පිටි මිශ්‍රයක් වටක් සේ හැදවා, වාෂ්පයෙන් උදුරා සාදන සුළු ආහාරය. ඩාල් කරි සහ ලුනු මිරිස් සමඟ උදෑසන කෑමක් ලෙස බොහෝ දෙනා කනු."
  },
  {
    name: "කිරිබත්",
    en: "Kiribath (Milk Rice)",
    text: "පොල් කිරි සමඟ උයන ලද බතෙන් සාදන ආහාරය. ලුනු මිරිස් සහ සීනි සොම්බල් සමඟ කනු අත්‍යවශ්‍යයි. සිංහල හා දෙමළ අලුත් අවුරුද්දේ පිසනු ලබන ප්‍රධාන ආහාරය මෙයයි."
  },
  {
    name: "වටලප්පන්",
    en: "Watalappan",
    text: "කිතුල් පැණි, පොල් කිරි, බිත්තර සහ කුළුබඩු සමඟ වාෂ්පයෙන් උදුරන මිහිරි අතුරුපසයකි. උත්සව සහ විශේෂ අවස්ථා වලදී බොහෝ නිවෙස්වල සාදනු ලබයි."
  },
  {
    name: "සිලෝන් තේ",
    en: "Ceylon Tea",
    text: "ලෝකයේ ප්‍රසිද්ධතම තේ වර්ගයන්ගෙන් එකක්. නුවර එළිය, හැටන් සහ බදුල්ල වැනි කන්දරාවේ වගා කරන තේ දළු, එහි සුවඳ සහ පැහැය සියල්ලම ලංකාවේ විශේෂත්වයකි."
  },
  {
    name: "මුහුදු ආහාර",
    en: "Coastal Seafood",
    text: "දකුණු සහ බස්නාහිර වෙරළබද ප්‍රදේශවල මුහුදෙන් ලැබෙන නව මාළු, එළා සහ කකුළුවන් — පොල් කිරි සමඟ සාදන දකුණේ විශේෂ කරි රසය රස විඳින්න."
  }
];

const TIPS = [
  "රාත්‍රී කෑමට කොත්තු කඩයකට යන්න — රොටි කපන හඬ සමඟ මුළු අත්දැකීමම වෙනස් ය.",
  "තේ වගාබිම් සහ තේ කම්හල් බැලීමට කන්දරාවේ (නුවර එළිය, හැටන්) ගමන් කරන්න.",
  "වීදි කෑම සොයන විට පිරිසිදු තැන් තෝරාගන්න — රියදුරන් කන තැන් සෑම විටම හොඳ තේරීමකි."
];

const TIP_ACCENTS = ["border-ocean", "border-gold", "border-sunset"];

export const metadata = {
  title: "Food — ශ්‍රී ලංකාවේ ආහාර සංස්කෘතිය",
  description:
    "Sri Lankan food culture — rice & curry, kottu roti, hoppers, watalappan, Ceylon tea, and tips for eating like a local."
};

export default function FoodPage() {
  return (
    <>
      <PageBanner
        image="/images-small/food.jpg"
        kicker="Food & Flavour"
        title="ශ්‍රී ලංකාවේ ආහාර සංස්කෘතිය"
      />
      <section id="food" className="page-enter bg-foam px-6 py-14 dark:bg-night">
        <div className="mx-auto max-w-[1100px]">
          <p className="mb-8 max-w-[820px] font-sinhala leading-[1.8] text-muted dark:text-[#9ECBC5]">
            ශ්‍රී ලංකාවේ ආහාර සංස්කෘතිය ඉතා විවිධත්වයක් ගනී — පොල්, මුහුදු ආහාර,
            කුළුබඩු සහ තේ මේ සියල්ල එකට රසවත් කරයි. එක් එක් ප්‍රදේශයටම වෙනස්
            විශේෂ ආහාර ඇත; පහත දැක්වෙන ඒවා අත්‍යවශ්‍යම වේ.
          </p>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
            {DISHES.map((d) => (
              <div
                key={d.name}
                className="rounded-lg border-l-4 border-ocean bg-white px-[18px] py-4 dark:bg-panel"
              >
                <span className="mb-0.5 block font-sinhala text-[1.1rem] font-bold text-deep dark:text-foam">
                  {d.name}
                </span>
                <span className="mb-2 block font-mono text-[0.75rem] uppercase tracking-wide text-sunset dark:text-gold">
                  {d.en}
                </span>
                <span className="font-sinhala text-[0.95rem] leading-[1.8] text-ink dark:text-foam">
                  {d.text}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl bg-white p-7 shadow-[0_6px_20px_rgba(21,94,117,0.08)] dark:bg-panel">
            <h3 className="mb-4 font-sinhala text-[1.25rem] font-bold text-deep dark:text-foam">
              ආහාර අත්විඳින උපදෙස්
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
