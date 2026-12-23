import Link from "next/link";
import { Decode } from "@/components/dg/decode";
import type { Project } from "@/lib/projects";

/** small, grey, exact: the label row above a headline */
export function Kicker({ left, right }: { left: string; right?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className="dg-label">{left}</span>
      {right && <span className="dg-label">{right}</span>}
    </div>
  );
}

export function Headline({ text }: { text: string }) {
  return (
    <div className="dg-headline mt-6">
      <Decode as="h1" text={text} duration={1100} />
    </div>
  );
}

/** section title in the left column, content in the right */
export function Section({
  title,
  label,
  children,
}: {
  title: string;
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="dg-section dg-wrap">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          {label && <p className="dg-label mb-4">{label}</p>}
          <Decode as="h2" className="dg-section-title" text={title} />
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

/** fact rows: label and value at the same size */
export function Specs({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="dg-rule">
      {rows.map(([k, v]) => (
        <div key={k} className="dg-spec flex items-baseline justify-between gap-6 border-b border-line py-5">
          <dt className="text-quiet">{k}</dt>
          <dd className="text-right">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProjectCell({ p, i }: { p: Project; i: number }) {
  return (
    <Link href={`/work/${p.repo}`} className="dg-cell flex min-h-[280px] flex-col justify-between gap-10">
      <div className="flex items-baseline justify-between">
        <span className="dg-label text-quiet">{String(i + 1).padStart(2, "0")}</span>
        <span className="dg-label text-quiet">{p.topics[0]}</span>
      </div>
      <div>
        <h3 className="text-[40px] leading-none font-[550] tracking-[-0.05em] sm:text-[56px]">{p.name}</h3>
        <p className="text-quiet mt-4 line-clamp-2 max-w-md text-[14px] leading-5">{p.description}</p>
      </div>
    </Link>
  );
}
