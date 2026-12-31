/** The words and lists used on more than one page. Anything in [brackets] is a placeholder. */

export const NAME = "Nihilum";
export const LINE = "Made from nothing.";
export const INTRO =
  "Nihilum designs and builds digital products. One mind, from first idea to final code. Always from a blank page. Nothing unnecessary.";

/** The address the site is served from. Set SITE_URL when the domain changes; nothing else needs editing. */
export const SITE_URL = process.env.SITE_URL || "http://localhost:3000";

/** The show reel: a path in public/ or a full address. Empty shows the placeholder. */
export const REEL = "";

export const PAGES = [
  { href: "/work", name: "Work" },
  { href: "/services", name: "Services" },
  { href: "/about", name: "About" },
  { href: "/contact", name: "Contact" },
];

export const SERVICES = [
  { id: "websites", name: "Websites", line: "[One sentence on websites]" },
  { id: "apps", name: "Apps", line: "[One sentence on apps]" },
  { id: "ai", name: "AI", line: "[One sentence on AI]" },
];

export const PROJECTS = [
  { slug: "project-one", name: "[Project one]", kind: "[Website, app or AI]", line: "[What it is, in one sentence]" },
  { slug: "project-two", name: "[Project two]", kind: "[Website, app or AI]", line: "[What it is, in one sentence]" },
  { slug: "project-three", name: "[Project three]", kind: "[Website, app or AI]", line: "[What it is, in one sentence]" },
  { slug: "project-four", name: "[Project four]", kind: "[Website, app or AI]", line: "[What it is, in one sentence]" },
];

export const STEPS = [
  { name: "[First step]", line: "[What happens]" },
  { name: "[Second step]", line: "[What happens]" },
  { name: "[Third step]", line: "[What happens]" },
  { name: "[Fourth step]", line: "[What happens]" },
];

/** The ethos: the three values, each with its own part of the front page. Draft sentences. */
export const VALUES = [
  { name: "Restraint", line: "If something is not needed, it is not there." },
  { name: "Precision", line: "Every size, word and line of code has a reason." },
  { name: "Independence", line: "One mind does all of it. Nothing is handed over, so nothing gets lost." },
];

export const SKILLS = [
  { name: "Design", items: ["[Skill]", "[Skill]", "[Skill]"] },
  { name: "Code", items: ["[Skill]", "[Skill]", "[Skill]"] },
  { name: "AI", items: ["[Skill]", "[Skill]", "[Skill]"] },
];

export const QUESTIONS = [
  { q: "[Question one]", a: "[Answer]" },
  { q: "[Question two]", a: "[Answer]" },
  { q: "[Question three]", a: "[Answer]" },
];

export const EMAIL = "[Email address]";
export const LINKS = ["[Instagram]", "[GitHub]"];
