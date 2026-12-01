import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
});

// Set NEXT_PUBLIC_SITE_URL for a custom domain; Vercel fills this in on deploys.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ismail Abelouas — Developer & Designer",
  description:
    "Independent developer and designer in Morocco. Websites, web apps and mobile apps built end to end — design, code and launch.",
  authors: [{ name: "Ismail Abelouas" }],
  creator: "Ismail Abelouas",
  openGraph: {
    title: "Ismail Abelouas — Developer & Designer",
    description:
      "Websites, web apps and mobile apps. Designed and built end to end, from the first sketch to launch.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Ismail Abelouas — Developer & Designer",
    description: "Websites, web apps and mobile apps. Designed and built end to end.",
  },
};

export const viewport: Viewport = {
  themeColor: "#08080b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${serif.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}