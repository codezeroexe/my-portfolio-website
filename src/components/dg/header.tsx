"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GrainStrip } from "@/components/dg/grain-strip";
import { Rise } from "@/components/dg/rise";
import { Wordmark } from "@/components/dg/wordmark";

const NAV: [string, string][] = [
  ["Work", "/work"],
  ["Skills", "/skills"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

/** one bar of square cells on frosted glass; grain runs up to the page names, and the page you are on is filled */
export function SiteHeader() {
  const path = usePathname();
  if (path.startsWith("/studio")) return null;
  return (
    <header className="dg-header dg-pane">
      <Link href="/" className="dg-wordmark" aria-current={path === "/" ? "page" : undefined}>
        <Wordmark />
      </Link>
      <GrainStrip />
      <nav aria-label="Main">
        <ul className="dg-tabs">
          {NAV.map(([label, href]) => {
            const here = path === href || path.startsWith(href + "/");
            return (
              <li key={href}>
                <Link href={href} aria-current={here ? "page" : undefined}>
                  <Rise on={here} />
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
