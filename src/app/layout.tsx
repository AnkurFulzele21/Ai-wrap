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

export const metadata: Metadata = {
  title: "AI Wrap 2026 — Your Year in Prompts",
  description:
    "Turn your ChatGPT, Claude, or Gemini chat history into 15 downloadable Liquid-Glass recap cards. 100% free and private in your browser.",
  openGraph: {
    title: "AI Wrap 2026 — Your Year in Prompts",
    description:
      "Turn your ChatGPT, Claude, or Gemini history into 15 downloadable recap cards. Zero API keys, 100% browser-local.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Wrap 2026 — Your Year in Prompts",
    description:
      "Turn your ChatGPT, Claude, or Gemini history into 15 downloadable recap cards.",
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
