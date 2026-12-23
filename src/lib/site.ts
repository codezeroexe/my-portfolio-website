/**
 * Everything the site says about Hari, in one place. Nothing here is
 * invented: it is the same copy, facts, tools and links the zine site carried.
 */
export const NAME = "Hari";
export const ROLE = "AI developer and web designer";
/** the words that go by behind the black hole */
export const BEHIND = "AI developer / Web designer / Digital artist";
export const EMAIL = "srhxri06@gmail.com";

export const FACTS: [string, string][] = [
  ["Based", "Kerala → Pune"],
  ["Studying", "AI, Symbiosis"],
  ["Builds", "Python, React"],
  ["Ships", "Next.js, WebGL"],
  ["Also", "Digital art"],
];

/**
 * What he works with, by kind. Each tool names the public repos that use it,
 * by their GitHub names; one that is on the work page links there instead.
 */
export const SKILLS: { name: string; line: string; tools: [tool: string, repos: string[]][] }[] = [
  {
    name: "AI",
    line: "Voice assistants, agents, language analysis and fraud models.",
    tools: [
      ["Python", ["ultron", "zetavote", "reviewlens", "neural-fraud-detector"]],
      ["TensorFlow", ["neural-fraud-detector"]],
      ["scikit-learn", ["reviewlens", "neural-fraud-detector"]],
      ["MLX", ["ultron"]],
      ["Claude Code", ["levels", "ultron"]],
    ],
  },
  {
    name: "Web",
    line: "Front ends where the experience is the point.",
    tools: [
      ["TypeScript", ["rabbithole", "zetavote", "TimeAuction", "symbiPath"]],
      ["React", ["rabbithole", "zetavote", "reviewlens", "TimeAuction"]],
      ["Next.js", ["symbiPath", "my-portfolio-website"]],
      ["Tailwind", ["TimeAuction", "symbiPath", "my-portfolio-website"]],
    ],
  },
  {
    name: "Apps",
    line: "Menu bar tools, quiet screens and desktop explorers.",
    tools: [
      ["Swift", ["interlude", "ultron"]],
      ["SwiftUI", ["interlude"]],
      ["Electron", ["rabbithole"]],
      ["Kotlin", []],
    ],
  },
  {
    name: "Graphics",
    line: "Shaders, 3D spaces, motion and digital art.",
    tools: [
      ["WebGL", ["my-portfolio-website"]],
      ["Three.js", ["virtual-art-museum"]],
    ],
  },
  {
    name: "Back end",
    line: "Local-first services and the data under them.",
    tools: [
      ["FastAPI", ["zetavote", "ultron"]],
      ["SQLite", ["zetavote"]],
      ["Java", ["java-practice"]],
    ],
  },
];

/** every tool once, in page order: also what falls in the rain behind that page */
export const TOOLS = SKILLS.flatMap((s) => s.tools.map(([t]) => t));

export const BIO =
  "Big on music, F1, tech, Marvel, and travelling to places I’ve never been. Most of my free time goes into discovering something new or getting unnecessarily invested in something I like.";

export const METHOD = [
  "I’m less interested in building things just to prove they can be built. I like figuring out why something should exist, what makes it useful, and how to make the experience feel right.",
  "The polished surface is only part of it. The structure underneath, the tiny decisions, the failed attempts, and the things nobody notices are usually what make the final result work.",
];

export const LINKS: [string, string][] = [
  ["GitHub", "https://github.com/codezeroexe"],
  ["LinkedIn", "https://linkedin.com/in/srhari06/"],
  ["Instagram", "https://www.instagram.com/code.zxro/"],
  ["X", "https://x.com/codezeroexe"],
];
