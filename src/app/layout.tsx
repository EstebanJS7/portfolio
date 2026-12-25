import type { Metadata } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import "./globals.css";

// The first proposal is kept, unrouted, in src/app/_v1. It used Bricolage Grotesque
// (--font-display) and Schibsted Grotesk (--font-body); load them again to bring it back.
const rhDisplay = Red_Hat_Display({ variable: "--font-rh-display", subsets: ["latin"] });
const rhText = Red_Hat_Text({ variable: "--font-rh-text", subsets: ["latin"] });

const title = "Esteban Jiménez, desarrollador full stack y mobile";
const description =
  "Desarrollador full stack y mobile de Paraguay. Productos digitales de punta a punta: web, apps nativas y backend con Android nativo, React Native, React y Next.js.";

const image = { url: "/og-3.png", width: 1200, height: 630, alt: title };

export const metadata: Metadata = {
  metadataBase: new URL("https://esteban-jimenez.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "es_PY", url: "/", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${rhDisplay.variable} ${rhText.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
