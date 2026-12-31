import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL, INTRO, LINE, LINKS, NAME, PAGES, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${NAME}. ${LINE}`, template: `%s | ${NAME}` },
  description: INTRO,
};

const pages = PAGES.map((p) => (
  <li key={p.href}>
    <Link href={p.href}>{p.name}</Link>
  </li>
));

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <ul className="links">
            <li>
              <Link href="/">{NAME}</Link>
            </li>
          </ul>
          <nav aria-label="Main">
            <ul className="links">{pages}</ul>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <p>{LINE}</p>
          <nav aria-label="Footer">
            <ul className="links">{pages}</ul>
          </nav>
          <ul className="links">
            {[EMAIL, ...LINKS].map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </footer>
      </body>
    </html>
  );
}
