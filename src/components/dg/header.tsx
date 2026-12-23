"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { NAME } from "@/lib/site";

const NAV: [string, string][] = [
  ["Work", "/work"],
  ["Skills", "/skills"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

/** one bar of frosted glass; its highlight slides to what is pointed at, and home again */
export function SiteHeader() {
  const path = usePathname();
  const list = useRef<HTMLUListElement>(null);
  const studio = path.startsWith("/studio");

  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const home = () => ul.querySelector<HTMLElement>("[aria-current]");
    const to = (el: HTMLElement | null) => {
      ul.toggleAttribute("data-lit", !!el);
      for (const a of ul.querySelectorAll("a")) a.toggleAttribute("data-under", a === el);
      if (!el) return;
      ul.style.setProperty("--x", `${el.offsetLeft}px`);
      ul.style.setProperty("--w", `${el.offsetWidth}px`);
    };
    const over = (e: Event) => {
      const a = (e.target as Element).closest<HTMLElement>("a");
      if (a) to(a);
    };
    const back = () => to(home());
    back();
    // measured again once the typeface is in
    document.fonts.ready.then(back);
    ul.addEventListener("pointerover", over);
    ul.addEventListener("focusin", over);
    ul.addEventListener("pointerleave", back);
    ul.addEventListener("focusout", back);
    addEventListener("resize", back);
    return () => {
      ul.removeEventListener("pointerover", over);
      ul.removeEventListener("focusin", over);
      ul.removeEventListener("pointerleave", back);
      ul.removeEventListener("focusout", back);
      removeEventListener("resize", back);
    };
  }, [path]);

  if (studio) return null;
  return (
    <header className="dg-header dg-glass">
      <Link href="/" className="dg-wordmark" aria-current={path === "/" ? "page" : undefined}>
        {NAME}
      </Link>
      <nav aria-label="Main">
        <ul ref={list} className="dg-tabs">
          {NAV.map(([label, href]) => (
            <li key={href}>
              <Link href={href} aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
