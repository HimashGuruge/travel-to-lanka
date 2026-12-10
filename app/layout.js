import "./globals.css";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import ScrollToTop from "../components/ScrollToTop.jsx";
import BackToTop from "../components/BackToTop.jsx";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:5174"),
  title: {
    default: "Travel to Lanka — Sri Lanka Travel Guide",
    template: "%s · Travel to Lanka"
  },
  description:
    "From ancient rock fortresses to golden beaches and misty tea hills — Sri Lanka packs a whole world into one small island.",
  openGraph: {
    title: "Travel to Lanka",
    description:
      "A Sri Lanka travel guide in English and Sinhala — destinations, mountains, food, history and cinema.",
    type: "website",
    siteName: "Travel to Lanka",
    images: [{ url: "/images-small/travel.jpg", alt: "Travelling through Sri Lanka" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Travel to Lanka",
    description:
      "A Sri Lanka travel guide in English and Sinhala — destinations, mountains, food, history and cinema.",
    images: [{ url: "/images-small/travel.jpg", alt: "Travelling through Sri Lanka" }]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.theme==='dark')document.documentElement.classList.add('dark')}catch(e){}`
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;600&family=Noto+Sans+Sinhala:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ocean focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <ScrollToTop />
        <Header />
        <main id="main">{children}</main>
        <BackToTop />
        <Footer />
      </body>
    </html>
  );
}