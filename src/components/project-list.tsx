import Link from "next/link";
import { Placeholder } from "@/components/placeholder";
import { PROJECTS } from "@/lib/site";

export function ProjectList() {
  return (
    <ul className="grid pairs">
      {PROJECTS.map((p) => (
        <li key={p.slug}>
          <Placeholder>Picture</Placeholder>
          <h2>
            <Link href={`/work/${p.slug}`}>{p.name}</Link>
          </h2>
          <p>{p.kind}</p>
          <p>{p.line}</p>
        </li>
      ))}
    </ul>
  );
}
