/** The words and lists used on more than one page. Anything in [brackets] is a placeholder. */

export const NAME = "Nihilum";
export const LINE = "Made from nothing.";
export const INTRO =
  "Nihilum designs and builds digital products. One mind, from first idea to final code. Always from a blank page. Nothing unnecessary.";

/** The address the site is served from. Set SITE_URL when the domain changes; nothing else needs editing. */
export const SITE_URL = process.env.SITE_URL || "http://localhost:3000";

/** The show reel, temporary for now. The browser takes the first file it can use. */
export const REEL = {
  poster: "/reel/first.jpg",
  /** the second to stand still on for people who turned motion off */
  still: 19,
  files: [
    { src: "/reel/small.mp4", type: "video/mp4", media: "(max-width: 700px)" },
    { src: "/reel/large.mp4", type: 'video/mp4; codecs="hvc1.2.4.L150.B0"' },
    { src: "/reel/medium.mp4", type: "video/mp4" },
  ],
};

export const PAGES = [
  { href: "/work", name: "Work" },
  { href: "/approach", name: "Approach" },
  { href: "/about", name: "About" },
  { href: "/contact", name: "Contact" },
];

/** What Nihilum makes. `proof` lists the projects that show it, by slug. */
export const MAKES = [
  {
    id: "websites",
    name: "Websites",
    line: "How a site looks, reads and moves, on a phone as much as on a desktop.",
    proof: [],
  },
  {
    id: "apps",
    name: "Apps",
    line: "The whole product, from the interface to the data behind it.",
    proof: ["ultron", "dithergrain", "interlude", "ostra"],
  },
  {
    id: "ai",
    name: "AI",
    line: "Software that listens, reads, decides and does the work.",
    proof: ["ultron"],
  },
];

/** How things are done. Draft sentences. */
export const PRINCIPLES = [
  {
    name: "The structure comes first",
    line: "The model, the data and the parts that have to keep working.",
  },
  {
    name: "Then outward, to the last pixel",
    line: "The surface is drawn on top of something that already works.",
  },
  {
    name: "Quick, quiet and clear",
    line: "Nobody using it should have to think about how it was made.",
  },
  {
    name: "Finished means nothing left to remove",
    line: "What does not earn its place goes, even when it took a week to make.",
  },
];

/** The ethos: the three values, each with its own part of the front page and a drawing of the same name. Draft sentences. */
export const VALUES = [
  {
    id: "restraint",
    name: "Restraint",
    line: "If something is not needed, it is not there.",
    more: "Most of the work is taking things away. Every part gets asked what it is for. The ones without an answer leave, including the ones that took a week to make. What stays has room to be seen.",
  },
  {
    id: "precision",
    name: "Precision",
    line: "Every size, word and line of code has a reason.",
    more: "Close is a kind of wrong. Edges share lines, curves share circles, and the code behind them is held to the same measure. Nobody will point it out. They will only notice that nothing feels off.",
  },
  {
    id: "independence",
    name: "Independence",
    line: "One mind does all of it.",
    more: "The mind that has the idea also draws it, writes it and builds it. There is no handover, and no meeting about the handover. Nothing gets lost on the way, because nothing changes hands.",
  },
] as const;

/** The person behind the brand. Carried over from the portfolio; the only place that says "I". */
export const MAKER = {
  name: "Hari",
  words: [
    "I care about what people see, and about everything they don’t. A screen can look finished while the thing behind it is fragile, so I start with the structure: the model, the data, and the parts that have to keep working.",
    "From there I work outward, to the last pixel. Good software is quick, quiet and clear, and nobody using it should have to think about how it was made.",
  ],
  facts: [
    ["From", "Kerala"],
    ["Based in", "Pune"],
    ["Studying", "AI and cybersecurity at Symbiosis"],
    ["Open to", "Freelance work and roles"],
  ],
};

export const SKILLS = [
  { name: "AI", tools: ["Python", "TensorFlow", "scikit-learn", "MLX", "Claude Code"] },
  { name: "Front end", tools: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind", "Three.js", "WebGL"] },
  { name: "Apps", tools: ["Swift", "SwiftUI", "Kotlin", "Flutter", "Dart", "Electron", "Tauri"] },
  {
    name: "Back end",
    tools: ["Rust", "Python", "Java", "C#", "Node.js", "Express", "FastAPI", "Flask", "SQLite"],
  },
];

export const EMAIL = "[Email address]";
export const LINKS = ["[Instagram]", "[GitHub]"];
