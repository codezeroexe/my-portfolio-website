import Link from "next/link";
import { Placeholder } from "@/components/placeholder";
import { PROJECTS } from "@/lib/site";

export function ProjectList({ heading: H }: { heading: "h2" | "h3" }) {
  return (
    <ul className="grid pairs">
      {PROJECTS.map((p) => (
        <li key={p.slug}>
          <Placeholder>Picture</Placeholder>
          <H>
            <Link href={`/work/${p.slug}`}>{p.name}</Link>
          </H>
          <p>{p.kind}</p>
          <p>{p.line}</p>
        </li>
      ))}
    </ul>
  );
}
