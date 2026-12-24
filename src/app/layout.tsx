import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/dg/footer";
import { SiteHeader } from "@/components/dg/header";
import { Passages } from "@/components/dg/passages";
import { LivingField } from "@/components/field/living-field";
import { NAME } from "@/lib/site";

/**
 * The sign cut out: white where the browser is dark, black where it is light.
 * Set by script because Firefox ignores `media` on icon links. Without script
 * the browser falls back to /favicon.ico.
 */
const ICON = `(() => {
  const dark = matchMedia("(prefers-color-scheme: dark)"), icon = document.createElement("link");
  icon.rel = "icon";
  icon.type = "image/png";
  const set = () => { icon.href = "/icons/" + (dark.matches ? "dark" : "light") + "-" + (devicePixelRatio > 1 ? 64 : 32) + ".png"; };
  set();
  dark.addEventListener("change", set);
  document.head.append(icon);
})()`;

export const metadata: Metadata = {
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
        <script dangerouslySetInnerHTML={{ __html: ICON }} />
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
        <Passages />
      </body>
    </html>
  );
}
