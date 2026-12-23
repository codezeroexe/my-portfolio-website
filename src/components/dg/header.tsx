"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAME } from "@/lib/site";

const NAV: [string, string][] = [
  ["Work", "/work"],
  ["Skills", "/skills"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function SiteHeader() {
  const path = usePathname();
  if (path.startsWith("/studio")) return null;
  return (
    <header className="dg-header dg-wrap">
      <Link href="/" className="dg-wordmark" aria-current={path === "/" ? "page" : undefined}>
        {NAME}
      </Link>
      <nav aria-label="Main">
        <ul className="flex">
          {NAV.map(([label, href]) => {
            const on = path === href || path.startsWith(href + "/");
            return (
              <li key={href}>
                <Link href={href} aria-current={on ? "page" : undefined} className="dg-nav">
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
