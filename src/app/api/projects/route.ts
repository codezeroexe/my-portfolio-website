import { createHash, timingSafeEqual } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import type { StoredProject } from "@/lib/projects";

/**
 * Load and save for the project picker at /studio.
 *
 * Development reads and writes src/data/projects.json on disk. Production goes
 * through the GitHub Contents API and commits to main, which makes Vercel
 * redeploy. It needs the same EDIT_KEY and GITHUB_TOKEN as the sticker editor.
 */

const FILE = "src/data/projects.json";
const API = `https://api.github.com/repos/codezeroexe/my-portfolio-website/contents/${FILE}`;

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

const hash = (s: string) => createHash("sha256").update(s).digest();

const isText = (v: unknown, max: number): v is string =>
  typeof v === "string" && v.length <= max;

/** the optional fields: kept when valid, left out when empty */
function extras(p: Record<string, unknown>): Partial<StoredProject> | string {
  const out: Partial<StoredProject> = {};
  for (const [key, max] of [["line", 200], ["about", 700], ["scene", 40], ["url", 300]] as const) {
    const v = p[key];
    if (v === undefined || v === "") continue;
    if (!isText(v, max)) return `${key} is too long`;
    out[key] = v.trim();
  }
  if (out.url && !/^https:\/\//.test(out.url)) return "link must start with https://";
  if (p.points !== undefined) {
    const list = p.points;
    if (
      !Array.isArray(list) ||
      list.length > 4 ||
      !list.every(
        (x) => Array.isArray(x) && x.length === 2 && isText(x[0], 80) && isText(x[1], 300),
      )
    )
      return "at most 4 points, each a short title and text";
    if (list.length) out.points = list as [string, string][];
  }
  if (p.image !== undefined) {
    const img = p.image as { src?: unknown; alt?: unknown } | null;
    if (!img || !isText(img.src, 300) || !isText(img.alt, 200)) return "bad image";
    if (img.src) out.image = { src: img.src, alt: img.alt };
  }
  return out;
}

const str = (v: unknown, max: number) =>
  typeof v === "string" && v.length <= max ? v.trim() : null;

/** the body is untrusted: every field is checked and unknown ones are dropped */
function clean(input: unknown): StoredProject[] | string {
  if (!Array.isArray(input) || input.length > 100) return "bad project list";
  const out: StoredProject[] = [];
  const seen = new Set<string>();
  for (const [i, raw] of input.entries()) {
    const p = (raw ?? {}) as Record<string, unknown>;
    const name = str(p.name, 60);
    const repo = str(p.repo, 100)?.toLowerCase();
    const description = str(p.description, 600);
    const note = str(p.note ?? "", 80);
    const pushed_at = str(p.pushed_at ?? "", 40);
    const topics = Array.isArray(p.topics) ? p.topics.map((t) => str(t, 40)) : null;
    const at = `project ${i + 1}`;
    if (!name) return `${at}: name is missing or too long`;
    if (!repo || !/^[a-z0-9._-]+$/.test(repo) || repo === "." || repo === "..")
      return `${at}: repo must be a GitHub repo name`;
    if (seen.has(repo)) return `${at}: ${repo} is listed twice`;
    if (description === null || note === null || pushed_at === null)
      return `${at}: a text field is too long`;
    if (!topics || topics.length > 8 || topics.some((t) => t === null))
      return `${at}: at most 8 tags of 40 characters`;
    const more = extras(p);
    if (typeof more === "string") return `${at}: ${more}`;
    seen.add(repo);
    out.push({
      ...more,
      name,
      repo,
      description,
      keepDescription: p.keepDescription === true,
      topics: [...new Set(topics.filter((t): t is string => !!t))],
      note,
      pushed_at,
      shown: p.shown === true,
    });
  }
  if (!out.some((p) => p.shown)) return "show at least one project";
  return out;
}

export async function POST(req: Request) {
  let body: { action?: unknown; key?: unknown; projects?: unknown; version?: unknown };
  try {
    body = await req.json();
  } catch {
    return fail("invalid json", 400);
  }
  if (!body || (body.action !== "load" && body.action !== "save"))
    return fail("bad action", 400);

  const isProd = process.env.NODE_ENV === "production";
  const token = process.env.GITHUB_TOKEN;
  if (isProd) {
    const want = process.env.EDIT_KEY;
    if (!want) return fail("server missing EDIT_KEY", 500);
    const got = typeof body.key === "string" ? body.key : "";
    if (!timingSafeEqual(hash(got), hash(want))) return fail("wrong key", 401);
    if (!token) return fail("server missing GITHUB_TOKEN", 500);
  }

  const headers = {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const file = path.join(process.cwd(), "src/data/projects.json");

  try {
    // what is committed now, and its version
    let text: string;
    let version: string;
    if (isProd) {
      const cur = await fetch(`${API}?ref=main`, { headers, cache: "no-store" });
      if (!cur.ok) return fail(`github read failed: HTTP ${cur.status}`, 502);
      const json = (await cur.json()) as { sha: string; content: string };
      version = json.sha;
      text = Buffer.from(json.content, "base64").toString("utf8");
    } else {
      text = await readFile(file, "utf8");
      version = hash(text).toString("hex");
    }

    if (body.action === "load")
      return NextResponse.json({ projects: JSON.parse(text).projects, version });

    if (body.version !== version)
      return fail("the list changed since you loaded it. Reload, then save", 409);
    const projects = clean(body.projects);
    if (typeof projects === "string") return fail(projects, 400);
    const next = `${JSON.stringify({ projects }, null, 2)}\n`;

    if (!isProd) {
      await writeFile(file, next, "utf8");
      return NextResponse.json({
        projects,
        version: hash(next).toString("hex"),
        note: "Saved to src/data/projects.json.",
      });
    }

    const put = await fetch(API, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        message: "projects: save from the studio",
        content: Buffer.from(next).toString("base64"),
        sha: version,
        branch: "main",
      }),
    });
    if (!put.ok) return fail(`github write failed: HTTP ${put.status}`, 502);
    const saved = (await put.json()) as { content: { sha: string } };
    return NextResponse.json({
      projects,
      version: saved.content.sha,
      note: "Saved. The site updates after Vercel redeploys.",
    });
  } catch (e) {
    return fail((e as Error).message, 502);
  }
}
