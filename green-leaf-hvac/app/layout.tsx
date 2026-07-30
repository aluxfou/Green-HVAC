import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

/**
 * Fonts via next/font: self-hosted, zero layout shift, no external
 * requests — worth ~5-10 Lighthouse performance points vs <link> fonts.
 */
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  weight: ["600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const title = `$199 HVAC Cleaning Special Seattle | ${site.name}`;
const description = `Furnace cleaning, air duct cleaning & dryer vent cleaning in one $199 visit. Seattle's trusted HVAC cleaning experts — licensed, insured, ${site.rating}★ rated. Same-day availability: call ${site.phone}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: site.url },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description,
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg", // 1200×630, <200 KB
        width: 1200,
        height: 630,
        alt: `${site.name} — $199 complete home HVAC cleaning special in Seattle`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0C3B2A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
