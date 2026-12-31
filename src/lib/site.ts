/** The words and lists used on more than one page. Anything in [brackets] is a placeholder. */

export const NAME = "Nihilum";
export const LINE = "Made from nothing.";
export const INTRO =
  "Nihilum designs and builds digital products. One mind, from first idea to final code. Always from a blank page. Nothing unnecessary.";

/** The address the site is served from. Set SITE_URL when the domain changes; nothing else needs editing. */
const HOST = process.env.VERCEL_PROJECT_PRODUCTION_URL; // while the site is on Vercel, it names its own address
export const SITE_URL = process.env.SITE_URL || (HOST ? `https://${HOST}` : "http://localhost:3000");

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

/** How soon, from calm to not calm. The ripple on the contact page turns faster with it. */
export const WHEN = ["whenever it is right", "this year", "in a few months", "this month", "yesterday"];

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
  say: { name: "Nihilum", sound: "ˈni.hi.lum", spelled: "NI-hi-lum" },
  line: "Nihilum is Latin for nothing, which is also what you get on the first day. After that it is digital products, for startups, agencies, small businesses and people with one good idea. Whoever reads your first message also writes the last line of code. There is nobody else to blame.",
  numbers: [
    ["1", "Mind"],
    ["0", "Handovers"],
    ["0", "Templates"],
  ],
};

/** The person behind the brand. The only place that says "I". Draft sentences. */
export const MAKER = {
  line: "I am Hari. I am also the entire org chart. I start with the part nobody will ever see, and keep going until the part everybody does. If you never have to wonder how it was made, it was made properly.",
};

/** Three facts about the maker, each with a drawing of the same id. */
export const FACTS = [
  {
    id: "route",
    kind: "From, and based in",
    title: "Kerala, then Pune",
    line: "The route can be argued with. The two ends cannot.",
  },
  {
    id: "study",
    kind: "Studying",
    title: "AI and cybersecurity",
    line: "At Symbiosis. One half teaches machines to think. The other half assumes the worst.",
  },
  {
    id: "open",
    kind: "Open to",
    title: "Freelance work and roles",
    line: "The door has not been closed yet. Come in and say something.",
    href: "/contact",
  },
] as const;

/** Tools by field, each with the projects on this site that use it, checked against their code. */
export const SKILLS: { name: string; tools: [tool: string, used?: string][] }[] = [
  {
    name: "AI",
    tools: [["Python", "Ultron, ZetaVote, ReviewLens"], ["TensorFlow"], ["scikit-learn", "ReviewLens"], ["MLX", "Ultron"], ["Claude Code", "Ultron"]],
  },
  {
    name: "Front end",
    tools: [
      ["TypeScript", "Rabbithole, ZetaVote, TimeAuction"],
      ["JavaScript", "Dithergrain"],
      ["React", "Rabbithole, ZetaVote, TimeAuction, ReviewLens"],
      ["Next.js", "Ultron, the page you are on"],
      ["Tailwind", "Ultron, TimeAuction"],
      ["Three.js"],
      ["WebGL", "Dithergrain, the portrait above"],
    ],
  },
  {
    name: "Apps",
    tools: [["Swift", "Ultron, Interlude"], ["SwiftUI", "Interlude"], ["Kotlin"], ["Flutter"], ["Dart"], ["Electron", "Rabbithole"], ["Tauri"]],
  },
  {
    name: "Back end",
    tools: [["Rust"], ["Java"], ["C#", "Ostra"], ["Node.js", "Rabbithole"], ["Express"], ["FastAPI", "Ultron, ZetaVote"], ["Flask"], ["SQLite", "Ostra, ZetaVote"]],
  },
];

export const EMAIL = "srhxri06@gmail.com";

/** The key from web3forms.com that lets the contact form send to that address by itself. It is meant to be public.
    Without one, the form hands the finished message to the visitor's email app. */
export const FORM_KEY: string = "5fe4481c-5e61-4caf-8677-82c1d183d528";

/** The links at the foot of every page, with each company's own logo as an outline (from Simple Icons, CC0). `box` is the part of the plane it fills. */
export const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/codezeroexe",
    box: "0 0 24 24",
    icon: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/srhari06/",
    box: "2.6 2.6 18.6 18.6",
    icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/code.zxro/",
    box: "0 0 24 24",
    icon: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  },
  {
    label: "Gmail",
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`,
    box: "0 0 24 24",
    icon: "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z",
  },
];
