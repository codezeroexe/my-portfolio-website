"use client";

import { usePathname } from "next/navigation";
import { CopyButton } from "@/components/dg/copy-button";
import { EMAIL, LINKS } from "@/lib/site";

/** on every page: where else to find Hari */
export function SiteFooter() {
  if (usePathname().startsWith("/studio")) return null;
  return (
    <footer className="dg-footer dg-wrap">
      <ul className="flex flex-wrap">
        {LINKS.map(([label, href]) => (
          <li key={label}>
            <a href={href} target="_blank" rel="me noopener noreferrer" className="dg-nav">
              {label}
            </a>
          </li>
        ))}
      </ul>
      <CopyButton value={EMAIL} label={EMAIL} done="Copied to your clipboard" className="dg-nav" />
    </footer>
  );
}
