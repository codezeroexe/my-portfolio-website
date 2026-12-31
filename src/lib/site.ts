/** The words and lists used on more than one page. Anything in [brackets] is a placeholder. */

export const NAME = "Nihilum";
export const LINE = "Made from nothing.";
export const INTRO =
  "Nihilum designs and builds digital products. One mind, from first idea to final code. Always from a blank page. Nothing unnecessary.";

/** The address the site is served from. Set SITE_URL when the domain changes; nothing else needs editing. */
export const SITE_URL = process.env.SITE_URL || "http://localhost:3000";

export const PAGES = [
  { href: "/work", name: "Work" },
  { href: "/approach", name: "Process" },
  { href: "/about", name: "About" },
  { href: "/contact", name: "Say something" },
];

/** What Nihilum makes, each with a drawing of the same id. `ask` is the choice on the contact form, `proof` lists the projects
    that show it, by slug. Draft sentences. */
export const MAKES = [
  {
    id: "website",
    name: "Websites",
    title: "An address worth typing",
    line: "Most websites are an apology for not having a better one. Yours will have nothing to be sorry about. We draw it, write it, build it and put it online, and it behaves on a phone.",
    such: "Company sites, shops, portfolios, launch pages",
    ask: "A website",
    proof: [],
  },
  {
    id: "app",
    name: "Apps",
    title: "A tool that takes your side",
    line: "You have been working around other people’s software for years. This app works around you, on a phone, a computer or in the browser, with everything behind the screen included.",
    such: "Phone apps, desktop apps, dashboards, internal tools",
    ask: "An app",
    proof: ["ultron", "dithergrain", "interlude", "ostra"],
  },
  {
    id: "ai",
    name: "AI",
    title: "Work that does itself",
    line: "AI that reads, sorts, answers and writes things down. It does not get bored, lose the file or reply to all. You check the result and go home on time.",
    such: "Assistants, automation, search in your own documents",
    ask: "AI",
    proof: ["ultron"],
  },
] as const;

/** Where the visitor's first line waits on its way to the contact form. */
export const FIRST_LINE = "nihilum-first-line";

/** What the first line could be. They type themselves until someone starts writing. */
export const FIRST_LINES = [
  "A shop for things I make by hand",
  "An app that replaces four spreadsheets",
  "Something that reads my email so I do not have to",
  "A website that does not look like the others",
];

/** The Approach page: a small timer is made while you scroll. `you` and `us` are what each side brings; the promises are a draft. */
export const MADE = [
  {
    id: "question",
    word: "question",
    line: "What is it for? We ask until the answer fits in one sentence. It takes longer than people expect, and it saves the rest of the project.",
    you: "One sentence about what is missing. A long one is fine. We will shorten it.",
    us: "A straight answer: yes, no, or what we did not understand.",
  },
  {
    id: "sketch",
    word: "sketch",
    line: "Drawn badly, on purpose. A bad drawing costs a minute. A bad product costs a year, and then someone has to maintain it.",
    you: "An honest opinion. Politeness slows this part down.",
    us: "Drawings you can disagree with while it is still cheap.",
  },
  {
    id: "structure",
    word: "structure",
    line: "What it has to know, what it has to do, and what happens when somebody looks away halfway. Nobody sees this part. Everybody notices when it is missing.",
    you: "The awkward details. Every business has one nobody mentions.",
    us: "A plan that has already met them.",
  },
  {
    id: "surface",
    word: "surface",
    line: "Then colour, type and movement. This is also when the suggestions arrive. They always do.",
    you: "Suggestions, apparently.",
    us: "A link that works early and improves while you watch.",
  },
  {
    id: "removal",
    word: "removal",
    gone: ["Streaks.", "Weather.", "A mascot."],
    line: "Each one was asked what it had to do with the sentence at the top. It was a short conversation.",
    you: "The nerve to lose a favourite.",
    us: "The reason, every time.",
  },
  {
    id: "thing",
    word: "thing",
    line: "It works. Turn the dial and press start. It counts down to nothing, which is where it came from.",
    you: "Somewhere to put it.",
    us: "The finished thing, and an explanation you can follow without us.",
  },
];

export const NEVER = ["Templates", "Pop-ups", "Meetings about meetings", "Features nobody can explain", "Launching on a Friday"];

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

/** The company half of the About page. Draft sentences. */
export const COMPANY = {
  words: [
    "Nihilum is Latin for nothing. It is also where every project starts. We design and build digital products for startups, agencies, small businesses and individuals.",
    "The whole company fits on one chair. Whoever answers your first message also draws the first line and writes the last one.",
  ],
  numbers: [
    ["1", "Mind"],
    ["0", "Handovers"],
    ["0", "Templates"],
  ],
};

/** The person behind the brand. Carried over from the portfolio; the only place that says "I". */
export const MAKER = {
  words: [
    "I am Hari. I care about what people see, and about everything they don’t. A screen can look finished while the thing behind it is fragile, so I start with the structure: the model, the data, and the parts that have to keep working.",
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

export const EMAIL = "srhxri06@gmail.com";

/** The links at the foot of every page. The icons are drawn for Nihilum on a square of 48, like the rest of its icons:
    one solid block with the lines cut out of it. */
export const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/codezeroexe",
    icon: "M4 3L15 10H33L44 3V38H33V46H28.6V38H19.4V46H15V42.6H8.5V38H4ZM13 19V28H17.4V19ZM30.6 19V28H35V19Z",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/srhari06/",
    icon: "M4 4H44V44H4ZM11 19V37H16.4V19ZM11 10.6V16H16.4V10.6ZM20.6 19V37H26V27.5Q26 23.8 28.8 23.8Q31.6 23.8 31.6 27.5V37H37V26.4Q37 18.6 30.6 18.6Q27.6 18.6 26 20.8V19Z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/code.zxro/",
    icon: "M4 4H44V44H4ZM12.4 24C12.4 30.41 17.59 35.6 24 35.6C30.41 35.6 35.6 30.41 35.6 24C35.6 17.59 30.41 12.4 24 12.4C17.59 12.4 12.4 17.59 12.4 24ZM16.8 24C16.8 20.02 20.02 16.8 24 16.8C27.98 16.8 31.2 20.02 31.2 24C31.2 27.98 27.98 31.2 24 31.2C20.02 31.2 16.8 27.98 16.8 24ZM35.4 8.2V12.6H39.8V8.2Z",
  },
  {
    label: "Email",
    href: `mailto:${EMAIL}`,
    icon: "M44 14.43V40H4V14.43L24 28.98L44 14.43ZM4 8H44V10.48L24 25.02L4 10.48Z",
  },
];
