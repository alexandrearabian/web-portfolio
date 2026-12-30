import "~/styles/globals.css";
import { LanguageProvider } from "~/contexts/LanguageContext";
import { type Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import { SITE_URL } from "~/lib/contact";
import { isLanguage, LANGUAGES } from "~/lib/language";
import { translations } from "~/lib/translations";
import { Navbar } from "~/components/navbar";
import { SkipLink } from "~/components/skip-link";
import { Analytics } from "@vercel/analytics/next";

// Runs before first paint so a saved dark theme never flashes light.
// Light is the default; only an explicit choice switches. data-js tells
// the styles that scroll entrances will be played, so they may hide what
// hasn't been seen yet.
const themeScript = `var d=document.documentElement.dataset;d.js="";try{d.theme=localStorage.getItem("theme")||"light"}catch(e){}`;

// Without JavaScript the board can't open anything: show the sections one
// after another instead.
const noScriptStyles = `#board{display:none}.room{display:flex!important;visibility:visible!important;opacity:1!important;margin:0!important;min-height:0!important}.room-content{opacity:1!important;translate:none!important}`;

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

type Props = Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>;

export const generateStaticParams = () => LANGUAGES.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  const { title, description } = translations[lang].meta;
  const url = lang === "en" ? "/" : `/${lang}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: "/", es: "/es", "x-default": "/" },
    },
    openGraph: {
      title: "Alexandre Arabian",
      description,
      type: "website",
      url,
      locale: lang === "en" ? "en_US" : "es_ES",
    },
    // The image comes from opengraph-image.tsx.
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return (
    <html
      lang={lang}
      className={`${geist.variable} ${instrumentSerif.variable}`}
      // The theme script sets attributes before React hydrates.
      suppressHydrationWarning
    >
      <head>
        <Script id="theme" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <noscript>
          <style>{noScriptStyles}</style>
        </noscript>
      </head>
      {/* overflow-x: clip, not hidden: `hidden` turns <body> into a scroll
          container as soon as <html> stops scrolling (the board locks it
          during its moves), and the pinned board then jumps off-screen. */}
      <body className="overflow-x-clip" suppressHydrationWarning>
        <LanguageProvider initial={lang}>
          <SkipLink />
          <Navbar />
          <main id="main">{children}</main>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
