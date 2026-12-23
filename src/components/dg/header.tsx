"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV: [string, string][] = [
  ["Work", "/work"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function SiteHeader() {
  const path = usePathname();
  return (
    <header className="dg-header">
      <div className="dg-wrap flex items-center justify-between">
        <Link href="/" className="text-[16px] font-medium tracking-[-0.02em]">
          Hari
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
      </div>
    </header>
  );
}
