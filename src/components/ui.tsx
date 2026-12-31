"use client";

import { usePathname, useRouter } from "next/navigation";
import * as N from "@/nihilum/nihilum";
import { LINE, NAME, PAGES } from "@/lib/site";

/* The parts of the Nihilum library this site uses, joined to the site's own page changes. */

export { Accordion, ChoiceBar, Field, Ripple, Switch } from "@/nihilum/nihilum";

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
  return <N.SiteNav className="site-nav n-light" name={NAME} links={links} current={current} onNavigate={useGo()} />;
}

export function SiteFooter() {
  return <N.SiteFooter name={NAME} line={LINE} groups={[links]} onNavigate={useGo()} />;
}
