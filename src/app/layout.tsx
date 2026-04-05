// ─────────────────────────────────────────────
//  Root Layout
//  - Loads fonts
//  - Wraps app in PlayerProvider
//  - Mounts hidden YouTubeEmbed (always present)
//  - Mounts sticky PlayerBar at the bottom
// ─────────────────────────────────────────────

import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { PlayerProvider } from "@/context/PlayerContext";
import YouTubeEmbed from "@/components/player/YouTubeEmbed";
import PlayerBar from "@/components/player/PlayerBar";
import "./globals.css";

// ── Fonts ─────────────────────────────────────
// Playfair Display: romantic, editorial display font
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

// DM Sans: clean, modern body font
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Sidhanshi ♡",
  description: "A little music app, just for you.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body cz-shortcut-listen="true">
        <PlayerProvider>
          {/* Hidden YouTube player — always in DOM */}
          <YouTubeEmbed />

          {/* Main page content */}
          <main className="app-main">
            {children}
          </main>

          {/* Sticky player at the bottom */}
          <PlayerBar />
        </PlayerProvider>
      </body>
    </html>
  );
}
