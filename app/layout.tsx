import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://property-industrial.vercel.app"),
  title: {
    default: "Dotcom Capital Group | Sydney Property & Investment Advisors",
    template: "%s | Dotcom Capital Group",
  },
  description:
    "Independent property advisory firm offering strategy-led decision support and data-driven property guidance for buyers, investors, and sellers across Sydney and Australia.",
  keywords: [
    "property advisory",
    "Sydney real estate",
    "property investment",
    "buyers agent",
    "property strategy",
    "real estate advisory Sydney",
    "industrial property investment",
    "commercial property Australia",
  ],
  authors: [{ name: "Dotcom Capital Group" }],
  creator: "Dotcom Capital Group",
  verification: {
    google: "Q52p1p0kzTb0xyza6Vm9zDcFtzEqQHIKxmJYMKCXhUE",
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://property-industrial.vercel.app",
    siteName: "Dotcom Capital Group",
    title: "Dotcom Capital Group | Sydney Property & Investment Advisors",
    description:
      "Independent property advisory firm offering strategy-led decision support and data-driven property guidance for buyers, investors, and sellers across Sydney and Australia.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dotcom Capital Group | Sydney Property & Investment Advisors",
    description:
      "Independent property advisory firm offering strategy-led decision support and data-driven property guidance for buyers, investors, and sellers across Sydney and Australia.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://property-industrial.vercel.app",
  },
};

export const viewport: Viewport = {
  themeColor: "#2c2418",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
