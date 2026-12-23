import type { Metadata } from "next";
import Link from "next/link";
import { Headline, Kicker } from "@/components/dg/blocks";
import { fmtDate, getProjects } from "@/lib/projects-live";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Work" };

export default async function Work() {
  const projects = await getProjects();
  return (
    <>
      <section className="dg-wrap pt-10 md:pt-16">
        <Kicker left="Selected projects" right={`${projects.length} of them`} />
        <Headline text="Work." />
      </section>
      <section className="dg-wrap dg-section">
        <ol className="dg-rule">
          {projects.map((p, i) => (
            <li key={p.repo}>
              <Link
                href={`/work/${p.repo}`}
                className="dg-cell grid gap-4 border-b border-line px-0 py-8 md:grid-cols-12 md:gap-8 md:px-4"
              >
                <span className="dg-label text-quiet md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[40px] leading-none font-[550] tracking-[-0.05em] md:col-span-4 md:text-[56px]">
                  {p.name}
                </span>
                <span className="text-quiet text-[14px] leading-5 md:col-span-5">{p.description}</span>
                <span className="dg-label text-quiet md:col-span-2 md:text-right">
                  {p.topics.join(" · ")}
                  {p.pushed_at && (
                    <>
                      <br />
                      {fmtDate(p.pushed_at)}
                    </>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
