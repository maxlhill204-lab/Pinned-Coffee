import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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
  metadataBase: new URL("https://pinned-coffee.vercel.app"),
  title: {
    default: "Pinned Coffee | Rankins Lane Melbourne Coffee Shop",
    template: "%s | Pinned Coffee",
  },
  description:
    "Pinned Coffee is a modern Melbourne coffee shop on Rankins Lane, focused on creative coffee, carefully made drinks, and warm laneway cafe energy.",
  keywords: [
    "Pinned Coffee",
    "Melbourne coffee shop",
    "Rankins Lane coffee",
    "Rankins Lane Melbourne cafe",
    "creative coffee Melbourne",
  ],
  openGraph: {
    title: "Pinned Coffee, Rankins Lane",
    description:
      "Creative coffee, carefully made drinks, and Melbourne laneway cafe energy on Rankins Lane.",
    type: "website",
    locale: "en_AU",
    images: [
      {
        url: "/images/exteriorfronton.png",
        width: 582,
        height: 953,
        alt: "Pinned Coffee shopfront on Rankins Lane",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pinned Coffee, Rankins Lane",
    description:
      "A modern Melbourne coffee shop focused on creative coffee and carefully made drinks.",
    images: ["/images/exteriorfronton.png"],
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
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="min-h-dvh bg-white text-black antialiased">
        <SiteHeader />
        <main className="min-h-dvh">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
