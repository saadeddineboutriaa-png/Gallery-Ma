import type { Metadata } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono, Noto_Serif_JP } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const notoSerifJp = Noto_Serif_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: ["300", "500"],
});

export const metadata: Metadata = {
  title: "Gallery Ma 間 — Architecture as Interval",
  description:
    "MA / 間 explores the relationship between space, light and human perception. An art gallery project where solids and voids converse — by Saad Eddine Boutriaa.",
  keywords: [
    "Gallery Ma",
    "ma 間",
    "architecture",
    "art gallery",
    "Saad Eddine Boutriaa",
    "Renzo Piano",
    "Tadao Ando",
    "interior architecture",
  ],
  authors: [{ name: "Saad Eddine Boutriaa" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 fill=%22%231B1815%22/><text y=%22.9em%22 x=%2250%22 font-size=%2280%22 text-anchor=%22middle%22 fill=%22%23F7F4EF%22 font-family=%22serif%22>間</text></svg>",
  },
  openGraph: {
    title: "Gallery Ma 間 — Architecture as Interval",
    description:
      "An art & culture place where solids and voids dialogue to create spatial sequences. Interior architecture project, 2026.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} ${notoSerifJp.variable} antialiased bg-[#F7F4EF] text-[#1B1815]`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
