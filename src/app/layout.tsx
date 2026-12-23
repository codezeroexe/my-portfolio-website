import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/dg/footer";
import { SiteHeader } from "@/components/dg/header";
import { LivingField } from "@/components/field/living-field";
import { NAME } from "@/lib/site";

// the sign cut out, black on a light browser and white on a dark one. A browser that ignores `media` still has /favicon.ico
const icon = ["light", "dark"].flatMap((theme) =>
  [16, 32, 192].map((n) => ({
    url: `/icons/${theme}-${n}.png`,
    type: "image/png",
    sizes: `${n}x${n}`,
    media: `(prefers-color-scheme: ${theme})`,
  })),
);

export const metadata: Metadata = {
  icons: { icon },
  title: { default: `${NAME} | AI, apps and web`, template: `%s | ${NAME}` },
  description: "Voice assistants, agents, web and apps, with quality design down to the details.",
  // the picture itself is opengraph-image.png, next to this file
  openGraph: { type: "website", siteName: NAME },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {/* one file for the page and for the letters in the field, which a worker draws */}
        <link rel="preload" href="/fonts/Geist.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/GeistSerif.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-ground"
        >
          Skip to content
        </a>
        <LivingField />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
