import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ClientEffects from "@/components/ClientEffects";
import KilnChatWidget from "@/components/KilnChatWidget";
import { ADSENSE_CLIENT, SITE_DOMAIN, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import AmazonClickTracker from "./AmazonClickTracker";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Calculate your electric pottery kiln firing cost from measured kWh or rated amps, apply local electricity rates, and split firing costs per mug, bowl, or commission.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: SITE_DOMAIN,
    title: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    description:
      "Estimate electric kiln firing electricity bills, allocate per-piece load costs across shelves, log studio firings, and compare kiln shelves, posts, stilts, and energy monitors.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    description:
      "Calculate electric kiln firing kWh costs and per-piece studio load expenses with real tariff and shelf-density math.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <head>
        <Script
          id="adsense-script"
          async
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[#faf8f5] text-[#1c1917]">
        <SmoothScroll />
        <ClientEffects />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <KilnChatWidget />
              <AmazonClickTracker />
      </body>
    </html>
  );
}
