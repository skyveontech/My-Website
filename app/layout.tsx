// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { Sora } from "next/font/google";
import SiteHeader from "./components/layout/SiteHeader";
import HeroBackgroundFX from "./components/sections/HeroBackgroundFX";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

export const metadata: Metadata = {
  title: "Skyveontech — Solutions in Every Horizon",
  description:
    "Skyveontech designs, builds, and operates modern systems: apps, cloud foundations, data platforms, Workday & Salesforce, and pragmatic AI — engineered for reliability, security, and scale.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Ensure proper mobile scaling */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${sora.variable} font-sans bg-white text-gray-900 relative`}>
        {/* Global full-page aurora/glow — kept behind everything */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <HeroBackgroundFX />
        </div>

        {/* Global sticky header (z-50 handled in component) */}
        <SiteHeader />

        {/* Spacer below header */}
        <div className="h-16 md:h-20 bg-transparent" aria-hidden="true" />

        {/* Page content */}
        {children}
      </body>
    </html>
  );
}