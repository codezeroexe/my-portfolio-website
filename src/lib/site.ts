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

/** The Approach page, version one: a small timer is made while you scroll. */
export const MADE = [
  { name: "The question", line: "What is it for? We ask until the answer fits in one sentence. It takes longer than people expect, and it saves the rest of the project." },
  { name: "The sketch", line: "Drawn badly, on purpose. A bad drawing costs a minute. A bad product costs a year, and then someone has to maintain it." },
  { name: "The structure", line: "What it has to know, what it has to do, and what happens when somebody looks away halfway. Nobody sees this part. Everybody notices when it is missing." },
  { name: "The surface", line: "Then colour, type and movement. This is also when the suggestions arrive. They always do." },
  { name: "The removal", line: "Streaks, weather, a mascot. Each one was asked what it had to do with the sentence at the top. It was a short conversation." },
  { name: "The thing", line: "It works. Turn the dial and press start. It counts down to nothing, which is where it came from." },
] as const;

/** Version two: the same timer, taken apart. */
export const CUTAWAY = [
  { name: "It looks simple", line: "A dial, a number and a button. People ask what took so long. This is what took so long." },
  { name: "The screen", line: "The part you see, and the part we make last. Everything on it is there because something underneath needed a way out." },
  { name: "The logic", line: "What happens when you turn it, press it, or change your mind halfway. Most of the work is in the things that people do by accident." },
  { name: "The memory", line: "It knows one number. It could have known forty. We asked each of the others what it was for." },
  { name: "The sentence", line: "At the bottom is the reason. If a layer above does not serve it, the layer goes. If the sentence is wrong, the rest is only well made." },
  { name: "Closed again", line: "None of that is your problem. Turn the dial, press start, and it counts down to nothing." },
] as const;

/** What each side brings. Draft: the promises in here are Zero's to confirm. */
export const DEAL = [
  { name: "The question", you: "One sentence about what is missing. A long one is fine. We will shorten it.", us: "A straight answer: yes, no, or what we did not understand." },
  { name: "The sketch", you: "An honest opinion. Politeness slows this part down.", us: "Drawings you can disagree with while it is still cheap." },
  { name: "The build", you: "An answer now and then.", us: "A link that works early and improves while you watch." },
  { name: "The handover", you: "Somewhere to put it.", us: "The finished thing, and an explanation you can follow without us." },
] as const;

export const NEVER = [
  "Templates",
  "Pop-ups that ask whether you are sure you want to leave",
  "Meetings about meetings",
  "Features nobody can explain",
  "Launching on a Friday",
] as const;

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
