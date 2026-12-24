/**
 * Everything the site says about Hari, in one place. Nothing here is
 * invented: it is the same copy, facts, tools and links the zine site carried.
 */
export const NAME = "Hari";
/** AI and back end at one end, front ends and apps at the other */
export const TAGLINE = "Intelligent software, from the model to the last pixel.";
export const EMAIL = "srhxri06@gmail.com";

/** opens a new message in the browser, for computers with no mail app */
export const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;

export const PHILOSOPHY = [
  "I care about what people see, and about everything they don’t. A screen can look finished while the thing behind it is fragile, so I start with the structure: the model, the data, and the parts that have to keep working.",
  "From there I work outward, to the last pixel. Good software is quick, quiet and clear, and nobody using it should have to think about how it was made.",
];

/** the work Hari takes on */
export const ROLES = ["Web design", "Full stack development", "AI development"];
export const HIRE = "Freelance web designer, full stack developer and AI developer. Open to leadership roles too.";

export const FACTS: [string, string][] = [
  ["From", "Kerala"],
  ["Based in", "Pune"],
  ["Studying", "AI and cybersecurity at Symbiosis"],
  ["Builds", "AI, web and apps"],
  ["Open to", "Freelance and leadership roles"],
];

export const SKILLS: { name: string; line: string; tools: string[] }[] = [
  {
    name: "AI",
    line: "Voice assistants, agents, language analysis and machine learning.",
    tools: ["Python", "TensorFlow", "scikit-learn", "MLX", "Claude Code"],
  },
  {
    name: "Front end",
    line: "Quality design, down to the details.",
    tools: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind", "Three.js", "WebGL"],
  },
  {
    name: "Apps",
    line: "Beautiful apps for desktop and mobile.",
    tools: ["Swift", "SwiftUI", "Kotlin", "Flutter", "Dart", "Electron", "Tauri"],
  },
  {
    name: "Back end",
    line: "Fast, solid and built to last.",
    tools: ["Rust", "Python", "Java", "C#", "Node.js", "Express", "FastAPI", "Flask", "SQLite"],
  },
];

/** every tool once, in page order: each is one node of the web behind that page */
export const TOOLS = [...new Set(SKILLS.flatMap((s) => s.tools))];

export const LINKS: [string, string][] = [
  ["GitHub", "https://github.com/codezeroexe"],
  ["LinkedIn", "https://linkedin.com/in/srhari06/"],
  ["Instagram", "https://www.instagram.com/code.zxro/"],
];
