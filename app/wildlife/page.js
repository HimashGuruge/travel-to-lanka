import PageBanner from "../../components/PageBanner.jsx";
const PARKS = [
  {
    name: "යාල ජාතික උද්‍යානය",
    en: "Yala National Park",
    text: "ලෝකයේ චිත්ත ඝනත්වය වැඩිම ජාතික උද්‍යානය මෙයයි. හම්බන්තොට ඇත්තු, වන අලු, මාංගසේ ගස්වන ගිවිස්සා සහ නරලුවා දැකීමට හැකිය. වසන්ත කාලයේ උද්‍යානය මැයි–සැප්තැම්බර් මාසවල දිනකට වසා දමයි."
  },
  {
    name: "උඩවලවේ ජාතික උද්‍යානය",
    en: "Udawalawe National Park",
    text: "ඇත්තු නිරීක්ෂණය සඳහා වඩාත්ම සුදුසු උද්‍යානයයි. වසර පුරාම ඇත්තු පවුල් සමූහ ලෙස දැකිය හැක. පොකුණු අසල ඇත්තු එකතු වන දර්ශන ඉතාම ලස්සන ය."
  },
  {
    name: "මින්නේරිය ජාතික උද්‍යානය",
    en: "Minneriya National Park",
    text: "අගෝස්තු–අක්තෝබර් කාලයේ 'The Gathering' සිදු වේ — එක් වෙලාවේ 300කටත් වැඩි ඇත්තු එකතු වන දර්ශනයකි. ලෝකයේ විශාලතම ඇත්තු රැස්වීම් දර්ශනය මෙයයි."
  },
  {
    name: "විල්පත්තු ජාතික උද්‍යානය",
    en: "Wilpattu National Park",
    text: "ශ්‍රී ලංකාවේ විශාලතම උද්‍යානය වන අතර 'විල් පොකුණු' (willu) නමින් හැඳින්වෙන ස්වාභාවික ජල පොකුණු ගණනාවක් ඇත. නිසඳක් නොමැති, නිසල වනජීවී අත්දැකීමක් ලබා දෙයි."
  },
  {
    name: "හෝර්ටන් ප්ලේන්ස්",
    en: "Horton Plains National Park",
    text: "ලෝකයේ අවසානය (World's End) දැක බලා ගැනීමට පැය කිහිපයේ ගමනකි. උදෑසන මීදුමින් වැසුණු තණබිම් සහ උඩුගම් ගල් මතින් යා යුතුය. සංචාරකයන්ට උදෑසන 6ට පෙර පැමිණිය යුතුය."
  },
  {
    name: "සිනහරජ වනාන්තර",
    en: "Sinharaja Forest Reserve",
    text: "යුනෙස්කෝ ලෝක උරුම ලැයිස්තුවේ ඇති වැසි වනාන්තරයකි. ශ්‍රී ලංකාවේ පමණක් දක්නට ලැබෙන පක්ෂීන් 20කටත් වැඩි සංඛ්‍යාවක් මෙහි ජීවත් වේ. ස්වභාවධර්ම ප්‍රේමීන්ට විශිෂ්ට ගමනකි."
  },
  {
    name: "පින්නවල ඇත්තු ඇමතුම්",
    en: "Pinnawala Elephant Orphanage",
    text: "1975 සිට පිහිටු ඇමතුම් ලබන ඇත්තු ඇමතුම් ළමාගාරය කේගල් දිස්ත්‍රික්කයේ පිහිටා ඇත. ඇත්තු ස්නානය කරන වේලා (උදෑසන 10 සහ සවස 2) නරඹන්න. ළමුන් සමඟ යාමට සුදුසු තැනකි."
  },
  {
    name: "මිරිස්ස — තිරිංගු නිරීක්ෂණය",
    en: "Mirissa Whale Watching",
    text: "නොවැම්බර්–අප්‍රේල් කාලයේ නිල් තිරිංගු (Blue Whale) සහ ස්පර්මර් තිරිංගු දැකීමට හැකිය. මිරිස්ස වරායෙන් බෝට්ටු ගමන් සිදු කෙරේ; උදෑසන ගමන් වඩාත්ම ප්‍රතිඵලදායී ය."
  }
];

const TIPS = [
  "සෙරි සංචාර සඳහා දෙසැම්බර්–ජූලි (වැසි නොවන කාලය) වඩාත්ම සුදුසු ය.",
  "උදෑසන 6–10 සහ සවස 4–6 සත්ව නිරීක්ෂණය සඳහා හොඳම වේලාවන් ය; ජීප් රථයක් පෙරහැරක් සිදු කරන්න.",
  "සත්වයන්ගෙන් සුරක්ෂිත දුරක් තබා ගන්නට සහ සද්දයෙන් තොර වන්න — ඔබේ හැසිරීම වනයේ නීතියයි."
];

const TIP_ACCENTS = ["border-ocean", "border-gold", "border-sunset"];

export const metadata = {
  title: "Wildlife — ශ්‍රී ලංකාවේ වනජීවී",
  description:
    "Sri Lanka's wildlife and national parks — Yala leopards, Udawalawe elephants, Minneriya gathering, whale watching and safari tips."
};

export default function WildlifePage() {
  return (
    <>
      <PageBanner
        image="/images-small/elephant.jpg"
        kicker="Wildlife & Safari"
        title="ශ්‍රී ලංකාවේ වනජීවී"
      />
      <section id="wildlife" className="page-enter bg-foam px-6 py-14 dark:bg-night">
        <div className="mx-auto max-w-[1100px]">
          <p className="mb-8 max-w-[820px] font-sinhala leading-[1.8] text-muted dark:text-[#9ECBC5]">
            ශ්‍රී ලංකාව කුඩා දූපතක් වුවත්, එහි වනජීවී විවිධත්වය ඉතා විශාල ය.
            අක්සි චිත්ත, ඇත්තු, තිරිංගු සහ පක්ෂීන් — ජාතික උද්‍යානවල සිදුකරන
            සෙරි සංචාරයන් මගින් ලෝකයට පමණක් නොවන අත්දැකීම් ලැබේ.
          </p>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
            {PARKS.map((p) => (
              <div
                key={p.name}
                className="rounded-lg border-l-4 border-ocean bg-white px-[18px] py-4 dark:bg-panel"
              >
                <span className="mb-0.5 block font-sinhala text-[1.1rem] font-bold text-deep dark:text-foam">
                  {p.name}
                </span>
                <span className="mb-2 block font-mono text-[0.75rem] uppercase tracking-wide text-sunset dark:text-gold">
                  {p.en}
                </span>
                <span className="font-sinhala text-[0.95rem] leading-[1.8] text-ink dark:text-foam">
                  {p.text}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl bg-white p-7 shadow-[0_6px_20px_rgba(21,94,117,0.08)] dark:bg-panel">
            <h3 className="mb-4 font-sinhala text-[1.25rem] font-bold text-deep dark:text-foam">
              සෙරි සංචාර උපදෙස්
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