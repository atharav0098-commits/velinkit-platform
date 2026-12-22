import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "VELINKIT — Technology That Moves You Forward",
    template: "%s — VELINKIT",
  },
  description: site.description,
  keywords: [
    "VELINKIT",
    "software company",
    "independent software products",
    "resume builder",
    "invoice generator",
    "QR code generator",
    "productivity software",
  ],
  authors: [{ name: "VELINKIT" }],
  creator: "VELINKIT",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: "VELINKIT — Technology That Moves You Forward",
    description: site.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "VELINKIT — independent software company" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VELINKIT — Technology That Moves You Forward",
    description: site.description,
    images: ["/images/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f5f1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable} ${plex.variable}`}>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <Navbar />
        <div id="main" className="pt-[68px]">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
