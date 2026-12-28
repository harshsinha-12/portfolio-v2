import type { Metadata } from "next";
import { Inter, Indie_Flower } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { VoiceAgent } from "@/components/voice/VoiceAgent";
import {
  educationList,
  experiences,
  nationalFinalistAchievements,
  siteConfig,
} from "@/data/portfolio";
import { getSiteUrl } from "@/lib/siteUrl";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const indieFlower = Indie_Flower({
  variable: "--font-indie-flower",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    siteConfig.name,
    siteConfig.role,
    ...experiences.map((item) => item.organisation),
    ...nationalFinalistAchievements.map((item) => item.event),
    ...educationList.map((item) => item.title),
    "Video Agents",
    "Software Developer",
    "Quant",
    "Backend",
    "AI Agents",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/api/og/spotify",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: "@sinhaharsh12",
    images: ["/api/og/spotify"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "iu76VLnA_sc4s5X6KOqrngUQYN_t-f7qtf87HgUAm0s",
  },
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": [
        { url: "/llms.txt", title: "llms.txt" },
        { url: "/llms-full.txt", title: "Full markdown CV" },
      ],
      "application/json": [{ url: "/api/about", title: "JSON profile" }],
      "application/rss+xml": [{ url: "/rss.xml", title: "Harsh Sinha — Field Notes" }],
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${indieFlower.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <link rel="describedby" href="/llms.txt" type="text/markdown" />
      </head>
      <body className="min-h-full">
        {children}
        <Analytics />
        <VoiceAgent />
      </body>
    </html>
  );
}
