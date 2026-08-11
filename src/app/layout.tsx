import type { Metadata } from "next";
import { Playfair_Display, Inter, Caveat } from "next/font/google";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import ParticleCursor from "@/components/shared/ParticleCursor";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "IBRAHIM QOYUM | Digital Craftsman",
  description:
    "I dey build digital things wey actually work. Web design, video editing, and AI automation for small businesses in Rennes.",
  keywords: [
    "web design",
    "video editing",
    "AI automation",
    "landing page",
    "small business",
    "Rennes",
    "France",
  ],
  authors: [{ name: "Ibrahim Qoyum" }],
  openGraph: {
    title: "IBRAHIM QOYUM | Digital Craftsman",
    description:
      "I dey build digital things wey actually work. Web design, video editing, and AI automation for small businesses.",
    type: "website",
    locale: "en_US",
    siteName: "IBRAHIM QOYUM Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "IBRAHIM QOYUM | Digital Craftsman",
    description:
      "I dey build digital things wey actually work. Web design, video editing, and AI automation.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${inter.variable} ${caveat.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-cream text-text-primary antialiased">
        <ParticleCursor />
        <Nav />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
