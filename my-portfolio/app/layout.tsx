import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Subodhi Kanjula | Development Studies & ICT Portfolio",
  description:
    "Portfolio of Subodhi Kanjula, B.A. (Hons) Development Studies Undergraduate & ICT Enthusiast at the University of Kelaniya. Exploring sustainable development, ICT4D, and digital transformation.",
  keywords: [
    "Subodhi Kanjula",
    "Development Studies",
    "ICT for Development",
    "ICT4D",
    "Sustainable Development",
    "University of Kelaniya",
    "Digital Transformation",
    "Business Coordinator",
  ],
  authors: [{ name: "Subodhi Kanjula" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#09090b] text-zinc-100 selection:bg-emerald-500 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
