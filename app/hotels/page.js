import PageBanner from "../../components/PageBanner.jsx";
const STAYS = [
  {
    name: "දූපත් හෝටල්",
    en: "Luxury Beach Resorts",
    text: "බෙන්තොට, බෙරුවාල, තංගල්ල සහ වෙලිගම වැනි වෙරළබද ප්‍රදේශවල ලෝක සම්මත හෝටල් ඇත. පෞද්ගලික පිහිනුම් තෙරපල්, ස්පා සේවා සහ වෙරළබද කෑම මේස සමඟ සුවසේ සති අවසන් කළ හැක."
  },
  {
    name: "බූටික් හෝටල්",
    en: "Boutique Hotels",
    text: "කොළඹ සහ ගාලු පුරාණ නගරයේ කුඩා, රමණීය හෝටල් ගණනාවක් ඇත. පැරණි ගොඩනැගිලි වඩා සුන්දර වන අතර, ගෘහ සේවා පෞද්ගලිකව සිදු කෙරේ. දෙදෙනෙකුගේ සංචාරයට විශිෂ්ට තේරීමකි."
  },
  {
    name: "වනජීවී කඳවුරු",
    en: "Eco Lodges & Jungle Camps",
    text: "යාල, උඩවලවේ සහ විල්පත්තු වැනි ජාතික උද්‍යාන අසල සත්කාර සහිත කඳවුරු ඇත. උදෑසන සහ සවස සත්ව සංචාර (සපාරි) සමඟ මෙම නිවාස තෝරාගැනීම ප්‍රයෝජනවත් ය."
  },
  {
    name: "තේ කුළුණු",
    en: "Tea Bungalows",
    text: "නුවර එළිය, හැටන් සහ එළ උදු රෝහණ වැනි තේ වගාබිම් අතර පැරණි බදුරන් ඇත. සීතල කාලගුණය, මීදුමින් වැසුණු කන්ද සහ තේ ගඬු අතරින් ගමන් කළ හැක."
  },
  {
    name: "නිවාස සත්කාර",
    en: "Homestays & Guesthouses",
    text: "කන්දි, මැදගමදිනිය සහ ග්‍රාමීය ප්‍රදේශවල ගමනාන්ත සත්කාර ලබා දෙයි. ගමේ ආහාර, ගම්වාසීන්ගේ කතාබස් සහ සාමාන්‍ය ජීවිතය දැනගත හැකි අත්දැකීමකි."
  },
  {
    name: "වෙරළ නිවාස",
    en: "Beach Guesthouses",
    text: "මිරිස්ස, වෙලිගම සහ තංගල්ල වැනි ස්ථානවල ලාභදායී නිවාස ඇත. බොහොමයක් මුහුදට ආසන්න වූ කාමරවලින් යුක්ත වන අතර, දිනකට රු. 3,000–8,000 අතර මිල ගණන් වේ."
  }
];

const TIPS = [
  "දෙසැම්බර්–ජනවාරි සහ ජූලි–අගෝස්තු ඉතාම වැඩි කාලයකි; ඉදිරිපසින්ම වෙන්කරවා ගන්න.",
  "නිවාස සත්කාර තෝරාගැනීමෙන් ගමේ බොහොමයක් ආහාර රස විඳින්නට හැකිය.",
  "වෙන්කරවා ගැනීමට පෙර සමාලෝචන (reviews) සහ අවලංගු කිරීමේ නීති (cancellation policies) පරීක්ෂා කරන්න."
];

const TIP_ACCENTS = ["border-ocean", "border-gold", "border-sunset"];

export const metadata = {
  title: "Hotels — ශ්‍රී ලංකාවේ නවාතැන්",
  description:
    "Where to stay in Sri Lanka — luxury resorts, boutique hotels, eco lodges, tea bungalows, homestays and budget guesthouses, with booking tips."
};

export default function HotelsPage() {
  return (
    <>
      <PageBanner
        image="/images-small/galle.jpg"
        kicker="Where to Stay"
        title="ශ්‍රී ලංකාවේ නවාතැන්"
      />
      <section id="hotels" className="page-enter bg-foam px-6 py-14 dark:bg-night">
        <div className="mx-auto max-w-[1100px]">
          <p className="mb-8 max-w-[820px] font-sinhala leading-[1.8] text-muted dark:text-[#9ECBC5]">
            ශ්‍රී ලංකාවේ නවාතැන් වර්ග විවිධාකාර ය — වෙරළබද දූපත් හෝටල් සිට
            ගමේ නිවාස සත්කාර දක්වා. ඔබේ අයවැයට සහ ගමනේ රීතියට
            සුදුසුම තැන තෝරාගන්න.
          </p>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
            {STAYS.map((s) => (
              <div
                key={s.name}
                className="rounded-lg border-l-4 border-ocean bg-white px-[18px] py-4 dark:bg-panel"
              >
                <span className="mb-0.5 block font-sinhala text-[1.1rem] font-bold text-deep dark:text-foam">
                  {s.name}
                </span>
                <span className="mb-2 block font-mono text-[0.75rem] uppercase tracking-wide text-sunset dark:text-gold">
                  {s.en}
                </span>
                <span className="font-sinhala text-[0.95rem] leading-[1.8] text-ink dark:text-foam">
                  {s.text}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl bg-white p-7 shadow-[0_6px_20px_rgba(21,94,117,0.08)] dark:bg-panel">
            <h3 className="mb-4 font-sinhala text-[1.25rem] font-bold text-deep dark:text-foam">
              නවාතැන් වෙන්කරවා ගැනීමේ උපදෙස්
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