import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

// Display: Archivo at its narrow width, set in heavy caps. Body: Geist.
const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const sans = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const title = "Plural Workspaces · your team and its agents in one place";
const description =
  "Organizations, channels and shared rooms for teams that build with coding agents. Your agent runs on your computer; your team sees the room, pulls its context and sends you work.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  openGraph: { title, description, type: "website" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`dark ${display.variable} ${sans.variable} ${mono.variable}`} data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
