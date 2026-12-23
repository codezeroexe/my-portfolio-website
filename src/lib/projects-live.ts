import { GH_USER, projects, type Project } from "@/lib/projects";

type GhRepo = { name: string; description: string | null; pushed_at: string };

/**
 * The shown projects with live descriptions and push dates from GitHub,
 * refreshed hourly. Merged per repo: a rate limit or a missing repo costs that
 * project its live date, never the page.
 */
export async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GH_USER}/repos?sort=pushed&per_page=100`,
      { headers: { Accept: "application/vnd.github+json" }, next: { revalidate: 3600 } },
    );
    if (!res.ok) return projects;
    const data: GhRepo[] = await res.json();
    const byRepo = new Map(data.map((r) => [r.name.toLowerCase(), r]));
    return projects.map((p) => {
      const found = byRepo.get(p.repo);
      return found
        ? {
            ...p,
            description: (!p.keepDescription && found.description) || p.description,
            pushed_at: found.pushed_at,
          }
        : p;
    });
  } catch {
    return projects;
  }
}

export const fmtDate = (iso: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })
    : "";
