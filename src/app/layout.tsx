import type { Metadata } from "next";
import { Scroll } from "@/components/scroll";
import { SiteFooter, SiteNav } from "@/components/ui";
import { Edges } from "@/components/edges";
import { INTRO, LINE, NAME, SITE_URL } from "@/lib/site";
import "@/nihilum/nihilum.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${NAME}. ${LINE}`, template: `%s | ${NAME}` },
  description: INTRO,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Edges />
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
        <Scroll />
      </body>
    </html>
  );
}
