import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/dg/header";
import { NAME } from "@/lib/site";

// Geist speaks, Geist Mono measures, Geist Serif quotes, Geist Pixel performs.
const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const serif = localFont({
  src: "./fonts/GeistSerif-Regular.woff2",
  variable: "--font-geist-serif",
  display: "swap",
});
const pixel = localFont({
  src: "./fonts/GeistPixel-Square.woff2",
  variable: "--font-geist-pixel",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${NAME} — AI developer and web designer`, template: `%s — ${NAME}` },
  description:
    "Building, experimenting, and figuring things out along the way. Interested in technology, design, and the things that happen somewhere in between.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${serif.variable} ${pixel.variable}`}
    >
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-ground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <footer className="dg-wrap">
          <div className="dg-rule flex flex-wrap items-center justify-between gap-4 py-8">
            <span className="dg-label">© {new Date().getFullYear()} {NAME}</span>
            <span className="dg-label">Kerala → Pune</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
