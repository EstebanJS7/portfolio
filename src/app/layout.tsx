import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ConsentNotice } from "@/components/ConsentNotice";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { site } from "@/site";
import "./globals.css";
import "./v2.css";

// The first proposal is kept, unrouted, in src/app/_v1. It used Bricolage Grotesque
// (--font-display) and Schibsted Grotesk (--font-body); load them again to bring it back.
const rhDisplay = Red_Hat_Display({ variable: "--font-rh-display", subsets: ["latin"] });
const rhText = Red_Hat_Text({ variable: "--font-rh-text", subsets: ["latin"] });

const { title, description } = site;

const image = { url: "/og-3.png", width: 1200, height: 630, alt: title };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  // Set in Vercel when the site is claimed in Search Console and Bing; nothing is rendered until then.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  openGraph: { siteName: site.name, title, description, type: "website", locale: "es_PY", url: "/", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

// The notice comes in the HTML, so it is painted with the page and not after it. This hides it
// before that first paint for visitors who already answered. The key is the one in src/consent.ts.
const hideAnsweredNotice =
  'try{if(localStorage.getItem("google-analytics"))document.documentElement.dataset.gaAnswered=""}catch{}';

export const viewport: Viewport = { themeColor: "#0b1f3f" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${rhDisplay.variable} ${rhText.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <script dangerouslySetInnerHTML={{ __html: hideAnsweredNotice }} />
        )}
        <a className="skip" href="#contenido">
          Ir al contenido
        </a>
        <ConsentNotice />
        {children}
        <GoogleAnalytics />
        {/* Vercel's own measurement, without cookies. Both must be enabled in the Vercel project. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
