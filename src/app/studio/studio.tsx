"use client";

import { useEffect, useRef, useState } from "react";
import { GH_USER, type StoredProject } from "@/lib/projects";
import css from "./studio.module.css";

type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  pushed_at: string;
  fork: boolean;
};

type Item = StoredProject & { id: number; tags: string; pointLines: string };

const KEY = "studio-key";

// backgrounds the redesigned pages can draw; empty lets the page choose
const SCENES = [
  "hole", "legion", "burrow", "terraces", "horizon", "orbit",
  "tide", "aurora", "koi", "drift", "rain",
];

const title = (slug: string) =>
  slug.replace(/[-_]+/g, " ").replace(/^./, (c) => c.toUpperCase());

export function Studio({ needsKey }: { needsKey: boolean }) {
  const [key, setKey] = useState("");
  const [items, setItems] = useState<Item[] | null>(null);
  const [version, setVersion] = useState("");
  const [repos, setRepos] = useState<Repo[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [slug, setSlug] = useState("");
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const nextId = useRef(0);

  const toItem = (p: StoredProject): Item => ({
    ...p,
    id: nextId.current++,
    tags: p.topics.join(", "),
    pointLines: (p.points ?? []).map(([t, d]) => `${t}: ${d}`).join("\n"),
  });

  async function send(payload: object, withKey: string) {
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, key: withKey }),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error ?? `HTTP ${res.status}`);
    return json as { projects: StoredProject[]; version: string; note?: string };
  }

  async function load(withKey: string) {
    setBusy(true);
    setMessage("");
    try {
      const got = await send({ action: "load" }, withKey);
      setItems(got.projects.map(toItem));
      setVersion(got.version);
      setDirty(false);
      localStorage.setItem(KEY, withKey);
    } catch (e) {
      setMessage((e as Error).message);
    }
    setBusy(false);
  }

  async function save() {
    if (!items) return;
    setBusy(true);
    setMessage("Saving");
    try {
      const projects = items.map(({ id: _id, tags, pointLines, ...p }) => ({
        ...p,
        points: pointLines
          .split("\n")
          .filter((l) => l.trim())
          .map((l) => {
            const [t, ...rest] = l.split(":");
            return [t.trim(), rest.join(":").trim()];
          }),
        topics: tags.split(",").map((t) => t.trim()).filter(Boolean),
      }));
      const got = await send({ action: "save", projects, version }, key);
      setVersion(got.version);
      setDirty(false);
      setMessage(got.note ?? "Saved.");
    } catch (e) {
      setMessage((e as Error).message);
    }
    setBusy(false);
  }

  useEffect(() => {
    const stored = localStorage.getItem(KEY) ?? "";
    setKey(stored);
    if (!needsKey || stored) load(stored);
    fetch(`https://api.github.com/users/${GH_USER}/repos?sort=pushed&per_page=100`)
      .then((r) => (r.ok ? r.json() : []))
      .then(setRepos)
      .catch(() => {});
    // once, on arrival
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const change = (next: Item[]) => {
    setItems(next);
    setDirty(true);
    setMessage("");
  };

  const patch = (id: number, p: Partial<Item>) =>
    change(items!.map((x) => (x.id === id ? { ...x, ...p } : x)));

  const move = (i: number, by: number) => {
    const next = [...items!];
    [next[i], next[i + by]] = [next[i + by], next[i]];
    change(next);
  };

  const add = (repo: string) => {
    const name = repo.trim().toLowerCase();
    if (!name || !items) return;
    if (items.some((p) => p.repo === name)) {
      setMessage(`${name} is already in the list`);
      return;
    }
    const r = repos.find((x) => x.name.toLowerCase() === name);
    const item = toItem({
      name: title(r?.name ?? name),
      repo: name,
      description: r?.description ?? "",
      topics: r?.topics?.length ? r.topics.slice(0, 8) : r?.language ? [r.language] : [],
      note: "",
      pushed_at: r?.pushed_at.slice(0, 10) ?? "",
      shown: true,
    });
    change([...items, item]);
    setOpen(item.id);
    setSlug("");
  };

  if (!items) {
    return (
      <main id="main-content" className={css.root}>
        <h1>Project studio</h1>
        {needsKey && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              load(key);
            }}
          >
            <label>
              Edit key
              <input
                type="password"
                value={key}
                onChange={(e) => setKey(e.target.value)}
              />
            </label>
            <p>
              <button type="submit" disabled={busy || !key}>Open</button>
            </p>
          </form>
        )}
        <p role="status">{busy ? "Loading" : message}</p>
      </main>
    );
  }

  const shown = items.filter((p) => p.shown).length;
  const unused = repos.filter(
    (r) => !r.fork && !items.some((p) => p.repo === r.name.toLowerCase()),
  );

  return (
    <main id="main-content" className={css.root}>
      <h1>Project studio</h1>
      <p>
        {shown} of {items.length} shown. The site uses this order.
      </p>

      <h2>Projects</h2>
      <ul className={css.list}>
        {items.map((p, i) => (
          <li key={p.id} className={`${css.card} ${p.shown ? "" : css.hidden}`}>
            <div className={css.row}>
              <label className={css.check}>
                <input
                  type="checkbox"
                  checked={p.shown}
                  onChange={(e) => patch(p.id, { shown: e.target.checked })}
                />
                Show
              </label>
              <span className={css.name}>{p.name || p.repo}</span>
              <button type="button" aria-label={`Move ${p.name} up`} disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
              <button type="button" aria-label={`Move ${p.name} down`} disabled={i === items.length - 1} onClick={() => move(i, 1)}>↓</button>
              <button type="button" aria-expanded={open === p.id} onClick={() => setOpen(open === p.id ? null : p.id)}>
                {open === p.id ? "Done" : "Edit"}
              </button>
            </div>
            {open === p.id && (
              <>
                <label>
                  Name
                  <input value={p.name} maxLength={60} onChange={(e) => patch(p.id, { name: e.target.value })} />
                </label>
                <label>
                  Description
                  <textarea rows={4} maxLength={600} value={p.description} onChange={(e) => patch(p.id, { description: e.target.value })} />
                </label>
                <label className={css.check}>
                  <input type="checkbox" checked={!!p.keepDescription} onChange={(e) => patch(p.id, { keepDescription: e.target.checked })} />
                  Keep this text instead of the GitHub About line
                </label>
                <label>
                  Tags, separated by commas
                  <input value={p.tags} onChange={(e) => patch(p.id, { tags: e.target.value })} />
                </label>
                <label>
                  Short note
                  <input value={p.note ?? ""} maxLength={80} onChange={(e) => patch(p.id, { note: e.target.value })} />
                </label>
                <label>
                  One-line summary
                  <input value={p.line ?? ""} maxLength={200} onChange={(e) => patch(p.id, { line: e.target.value })} />
                </label>
                <label>
                  Points, one per line as Title: text (up to 4)
                  <textarea rows={4} value={p.pointLines} onChange={(e) => patch(p.id, { pointLines: e.target.value })} />
                </label>
                <label>
                  Source link, if not the GitHub repo
                  <input type="url" value={p.url ?? ""} maxLength={300} onChange={(e) => patch(p.id, { url: e.target.value })} />
                </label>
                <label>
                  Background scene
                  <select value={p.scene ?? ""} onChange={(e) => patch(p.id, { scene: e.target.value })}>
                    <option value="">Automatic</option>
                    {SCENES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <p>The summary, points, link and scene show on the redesigned pages only.</p>
                <p>GitHub repo: {GH_USER}/{p.repo}</p>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm(`Remove ${p.name} and its text from the list?`))
                      change(items.filter((x) => x.id !== p.id));
                  }}
                >
                  Remove
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      <h2>Add a project</h2>
      {unused.length > 0 && (
        <label>
          From your public repos
          <select value="" onChange={(e) => add(e.target.value)}>
            <option value="">Choose a repo</option>
            {unused.map((r) => (
              <option key={r.name} value={r.name}>{r.name}</option>
            ))}
          </select>
        </label>
      )}
      <form
        className={css.row}
        onSubmit={(e) => {
          e.preventDefault();
          add(slug);
        }}
      >
        <label className={css.name}>
          Or type a repo name
          <input value={slug} onChange={(e) => setSlug(e.target.value)} />
        </label>
        <button type="submit" disabled={!slug.trim()}>Add</button>
      </form>

      <div className={css.bar}>
        <span role="status">{message || (dirty ? "Unsaved changes" : "")}</span>
        <button type="button" disabled={busy} onClick={() => { if (!dirty || confirm("Discard unsaved changes?")) load(key); }}>
          Reload
        </button>
        <button type="button" className={css.primary} disabled={busy || !dirty || shown === 0} onClick={save}>
          Save
        </button>
      </div>
    </main>
  );
}
