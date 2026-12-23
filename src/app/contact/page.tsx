import type { Metadata } from "next";
import { CopyButton } from "@/components/dg/copy-button";
import { Headline, Kicker } from "@/components/dg/blocks";
import { EMAIL, LINKS } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <section className="dg-wrap pt-10 md:pt-16">
        <Kicker left="Talk to me" right="Open to work" />
        <Headline text="Say hi." />
      </section>

      <section className="dg-wrap dg-section">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="dg-label mb-4">Email</p>
            <a href={`mailto:${EMAIL}`} className="dg-spec dg-link break-all">
              {EMAIL}
            </a>
            <div className="mt-8">
              <CopyButton value={EMAIL} />
            </div>
          </div>
          <div className="lg:col-span-5">
            <p className="dg-label mb-4">Elsewhere</p>
            <ul className="dg-rule">
              {LINKS.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dg-cell flex items-baseline justify-between border-b border-line px-0 py-5 text-[20px] md:px-4"
                  >
                    {label}
                    <span className="dg-label text-quiet">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
