import PageBanner from "../../components/PageBanner.jsx";
const MODES = [
  {
    name: "තුක්-තුක්",
    en: "Tuk-Tuk (Auto Rickshaw)",
    text: "කෙටි දුර ගමන් කිරීමට ශ්‍රී ලංකාවේ වඩාත්ම ජනප්‍රිය මාර්ගයයි. සෑම විටම ගමන පටන් ගැනීමට පෙර මිල අංකයට එකඟ වන්න. PickMe සහ Uber වැනි ඇප් මගින් මිල තීරණය කළ හැක."
  },
  {
    name: "බස්",
    en: "Bus",
    text: "ශ්‍රී ලංකාවේ සියලුම නගර බස් මාර්ගවලින් සම්බන්ධ වී ඇත. රාජ්‍ය බස් සේවා ඉතාම අඩු මිලට යන අතර, පුද්ගලික බස්වල එක් රු. 100–300 පමණ ගාස්තු වේ. සෑම නගරයකටම බස් ඇති බැවින් එය වඩාත්ම ලාභදායී මාර්ගයයි."
  },
  {
    name: "රේළවාහන",
    en: "Train",
    text: "කොළඹ–කන්ද–එළ රේළවාහන මාර්ගය ලෝකයේ ලස්සනම දුමාර් මාර්ගයන්ගෙන් එකකි. 'නිල් රේළවාහනය' (Blue Train) ලෙස හඳුන්වන කන්දරාවේ මාර්ගය මීදුමින් වැසුණු කන්ද අතරින් ගමන් කරයි. ජනප්‍රිය මාර්ගවලට ටිකට් දවසක් පෙර වෙන්කරවා ගන්න."
  },
  {
    name: "රථ සේවා",
    en: "Car with Driver",
    text: "දිවයින වටයක් සඳහා පහසුම ක්‍රමයයි. දෛනික මිල රු. 8,000–15,000 අතර වේ. ගමන් මාර්ග සහ සංචාරක තැන් පිළිබඳ දැනුම ඇති රියදුරෙකු සමඟ යාමෙන් ගමන වඩාත් පහසු වේ."
  },
  {
    name: "අභ්‍යන්තර ගුවන්",
    en: "Domestic Flights",
    text: "කොළඹ සිට ජාෆ්නා, ත්‍රිකුණාමලය සහ මහිලෙන් මිනිත්තු කිහිපයක ගුවන් ගමන් ඇත. දිගු දුර ගමන් සඳහා කාලය ඉදිරිපහත් කිරීමට වැදගත් ය."
  },
  {
    name: "රථ බදු",
    en: "Self-Drive Car Rental",
    text: "ඔබම රිය පැදවීමට කැමති නම්, කොළඹ ගුවන්තොටුපළේ සහ නගරවල රථ බදු සේවා ඇත. නමුත් කන්දරාවේ වක්‍ර මාර්ග ප්‍රවේශම් සහිතව පැදවන්න."
  }
];

const TIPS = [
  "තුක්-තුක් රියදුරුන්ගෙන් මිල අසන්න — ගමනට පෙරම එකඟ වූ මිල ගෙවන්න.",
  "ජනප්‍රිය රේළවාහන කොටස් ටික දවසක් පෙර වෙන්කරවා ගන්න; විශේෂයෙන් එළ–නානුඔය කොටස.",
  "බස් ගමන්දී ඔබේ පහසුකම් සහ මුදල් ආරක්ෂිතව තබා ගන්න — බස්වල මගීන් රැඩිකලු වේ."
];

const TIP_ACCENTS = ["border-ocean", "border-gold", "border-sunset"];

export const metadata = {
  title: "Transport — ශ්‍රී ලංකාවේ ගමන් මාර්ග",
  description:
    "How to get around Sri Lanka — tuk-tuks, buses, trains, car with driver, domestic flights and self-drive rentals, with practical tips."
};

export default function TransportPage() {
  return (
    <>
      <PageBanner
        image="/images-small/train.jpg"
        kicker="Getting Around"
        title="ශ්‍රී ලංකාවේ ගමන් මාර්ග"
      />
      <section id="transport" className="page-enter bg-foam px-6 py-14 dark:bg-night">
        <div className="mx-auto max-w-[1100px]">
          <p className="mb-8 max-w-[820px] font-sinhala leading-[1.8] text-muted dark:text-[#9ECBC5]">
            ශ්‍රී ලංකාවේ ගමන් කිරීමට විවිධ මාර්ග ඇත — තුක්-තුක්,
            බස්, රේළවාහන සහ රථ සේවා. ඔබේ ගමනේ කොටස අනුව
            වඩාත්ම පහසු සහ ලාභදායී මාර්ගය තෝරාගන්න.
          </p>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
            {MODES.map((m) => (
              <div
                key={m.name}
                className="rounded-lg border-l-4 border-ocean bg-white px-[18px] py-4 dark:bg-panel"
              >
                <span className="mb-0.5 block font-sinhala text-[1.1rem] font-bold text-deep dark:text-foam">
                  {m.name}
                </span>
                <span className="mb-2 block font-mono text-[0.75rem] uppercase tracking-wide text-sunset dark:text-gold">
                  {m.en}
                </span>
                <span className="font-sinhala text-[0.95rem] leading-[1.8] text-ink dark:text-foam">
                  {m.text}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl bg-white p-7 shadow-[0_6px_20px_rgba(21,94,117,0.08)] dark:bg-panel">
            <h3 className="mb-4 font-sinhala text-[1.25rem] font-bold text-deep dark:text-foam">
              ගමන් උපදෙස්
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