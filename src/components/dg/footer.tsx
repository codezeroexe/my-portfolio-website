"use client";

import { usePathname } from "next/navigation";
import { CopyButton } from "@/components/dg/copy-button";
import { Socials } from "@/components/dg/socials";
import { EMAIL } from "@/lib/site";

/** small, on every page but the main one, which ends in its own */
export function SiteFooter() {
  const path = usePathname();
  if (path === "/" || path.startsWith("/studio")) return null;
  return (
    <footer className="dg-footer dg-wrap">
      <Socials />
      {path !== "/contact" && <CopyButton value={EMAIL} label={EMAIL} className="dg-nav" />}
    </footer>
  );
}
