import type { Metadata } from "next";
import { Barlow_Condensed, Barlow, Barlow_Semi_Condensed } from "next/font/google";
import "./globals.css";

const f0 = Barlow_Condensed({ weight:["600","700"], subsets: ["latin"], variable: "--font-cond", display: "swap" });
const f1 = Barlow({ weight:["400","500"], subsets: ["latin"], variable: "--font-body", display: "swap" });
const f2 = Barlow_Semi_Condensed({ weight:["500","600"], subsets: ["latin"], variable: "--font-semi", display: "swap" });

export const metadata: Metadata = {
  title: "OpenPace: every feature, zero subscription",
  description: "Track, analyse and share your runs and rides. Free.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${f0.variable} ${f1.variable} ${f2.variable}`}>
      <body>{children}</body>
    </html>
  );
}
