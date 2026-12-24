import data from "@/data/projects.json";

export const GH_USER = "codezeroexe";

export const repoUrl = (repo: string) => `https://github.com/${GH_USER}/${repo}`;

export type Project = {
  /** printed on the panel */
  name: string;
  /** the GitHub slug — this is what the live fetch matches on */
  repo: string;
  description: string;
  /** true keeps the text here instead of the shorter GitHub About line */
  keepDescription?: boolean;
  topics: string[];
  /** short margin note on the panel */
  note?: string;
  /** optional extras for the redesigned pages */
  line?: string;
  /** what it is and how it works, in a few sentences, on its own page */
  about?: string;
  /** the visual drawn for it, if it has one: see OWN in components/field/client.ts */
  scene?: string;
  points?: [string, string][];
  image?: { src: string; alt: string };
  url?: string;
  /** empty when unknown: the stamp is left off until the live fetch fills it */
  pushed_at: string;
};

/** one entry of src/data/projects.json, which /studio edits */
export type StoredProject = Project & { shown: boolean };

/**
 * The projects the site shows, in page order. Edit them at /studio rather than
 * here: it writes src/data/projects.json. Live GitHub data only refreshes the
 * description and the push date.
 */
export const projects: Project[] = (data.projects as StoredProject[]).filter(
  (p) => p.shown,
);
