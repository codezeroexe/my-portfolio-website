"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import * as N from "@/nihilum/nihilum";
import { LINE, NAME, PAGES, SOCIALS } from "@/lib/site";

/* The parts of the Nihilum library this site uses, joined to the site's own page changes. */

export { Accordion, ChoiceBar, Field, Ripple } from "@/nihilum/nihilum";

const useGo = () => {
  const router = useRouter();
  return (href: string) => router.push(href);
};

const links = PAGES.map((p) => ({ label: p.name, href: p.href }));

export function Button(props: N.ButtonProps) {
  return <N.Button onNavigate={useGo()} {...props} />;
}

export function Card(props: N.CardProps) {
  return <N.Card onNavigate={useGo()} {...props} />;
}

export function SiteNav() {
  const path = usePathname();
  const current = PAGES.find((p) => path.startsWith(p.href))?.href ?? "/";
  const [onFilm, setOnFilm] = useState(true);

  // dark glass until the fade below the film has reached the bar
  useEffect(() => {
    const film = document.querySelector(".opening");
    if (!film) return;
    const seen = new IntersectionObserver(([e]) => setOnFilm(e.isIntersecting), { rootMargin: "8% 0px 0px" });
    seen.observe(film);
    return () => seen.disconnect();
  }, [path]);

  const glass = path === "/" && onFilm ? "site-nav" : "site-nav n-light";
  return <N.SiteNav className={glass} name={NAME} links={links} current={current} onNavigate={useGo()} />;
}

export function SiteFooter() {
  return <N.SiteFooter name={NAME} line={LINE} groups={[links, SOCIALS]} onNavigate={useGo()} />;
}
