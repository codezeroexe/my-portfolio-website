"use client";

import { usePathname } from "next/navigation";
import { CopyButton } from "@/components/dg/copy-button";
import { Socials } from "@/components/dg/socials";
import { EMAIL } from "@/lib/site";

/** small, on every page but the two that end in the same things, larger */
export function SiteFooter() {
  const path = usePathname();
  if (path === "/" || path === "/contact" || path.startsWith("/studio")) return null;
  return (
    <footer className="dg-wrap dg-footer">
      <Socials />
      <CopyButton value={EMAIL} tile />
    </footer>
  );
}
