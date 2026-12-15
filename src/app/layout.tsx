import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans, Space_Mono, Syne } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#040508",
};

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://ai-wrap-2026.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(rawSiteUrl),
  alternates: {
    canonical: "/",
  },
  title: "AI Wrap 2026 — Your Year in Prompts",
  description:
    "Turn your ChatGPT, Claude, or Gemini chat history into 15 downloadable Liquid-Glass recap cards. 100% free and private in your browser.",
  icons: {
    icon: [
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon-48x48.png"],
  },
  openGraph: {
    title: "AI Wrap 2026 — Your Year in Prompts",
    description:
      "Turn your ChatGPT, Claude, or Gemini history into 15 downloadable Liquid-Glass recap cards. Zero API keys, 100% browser-local.",
    url: "/",
    siteName: "AI Wrap 2026",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-banner.png",
        width: 1200,
        height: 630,
        alt: "AI Wrap 2026 — Your Year in Prompts",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Wrap 2026 — Your Year in Prompts",
    description:
      "Turn your ChatGPT, Claude, or Gemini history into 15 downloadable Liquid-Glass recap cards.",
    images: ["/og-banner.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${instrumentSerif.variable} ${syne.variable} ${plusJakarta.variable} ${spaceMono.variable} ai-wrapped-theme min-h-[100dvh] bg-[#040508] font-cyber-ui text-[#F4F7FF] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
