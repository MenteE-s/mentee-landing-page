import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { ScrollToTop } from "@/components/ScrollToTop";
import { CursorTrail } from "@/components/CursorTrail";
import { SiteJsonLd } from "@/components/JsonLd";
import {
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME_FULL,
  SITE_TAGLINE,
  SITE_URL,
  X_HANDLE,
} from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "7TPElgdSdBMXV0qeAJCsNfgK97mp1JS0BJlorG6nvD8",
  },
  title: {
    default: `${SITE_NAME_FULL} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME_FULL}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME_FULL,
  keywords: [
    "MenteE",
    "MenteE AI",
    "menteeai.org",
    "AI research company",
    "AI research and technology company",
    "research organization",
    "open research",
    "applied research",
    "reproducible",
    "mentee-embed",
    "multilingual embeddings",
    "Arabic NLP",
    "Urdu NLP",
    "text embeddings",
    "knowledge distillation",
    "adaptive computation",
    "autonomous software engineering",
    "Syed Syab Ahmad",
    "syab.tech",
  ],
  authors: [{ name: SITE_NAME_FULL, url: SITE_URL }],
  creator: SITE_NAME_FULL,
  publisher: SITE_NAME_FULL,
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    types: { "application/rss+xml": "/feed.xml" },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME_FULL,
    title: `${SITE_NAME_FULL} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    title: `${SITE_NAME_FULL} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PC622GPGMP"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PC622GPGMP');
          `}
        </Script>
        <SiteJsonLd />
      </head>
      <body className="min-h-full flex flex-col bg-white text-neutral-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <ScrollToTop />
        <CursorTrail />
        {children}
      </body>
    </html>
  );
}
