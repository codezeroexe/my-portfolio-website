import data from "@/data/projects.json";
import type { WORK_DRAWINGS } from "@/lib/work-drawings";

/** The projects in page order. Their words live in src/data/projects.json. */
export const PROJECTS = data.map((p) => ({ ...p, slug: p.slug as keyof typeof WORK_DRAWINGS }));

/** The smaller ones, which have no page of their own. */
export const MORE_PROJECTS = [
  {
    slug: "rabbithole",
    name: "Rabbithole",
    kind: "Research tool, AI",
    line: "Type a topic and it suggests where to go next. Then it does it again. You will be late for something.",
    code: "https://github.com/codezeroexe/rabbithole",
  },
  {
    slug: "zetavote",
    name: "ZetaVote",
    kind: "Security, cryptography",
    line: "Sealed ballots, and a receipt that proves yours was counted. It began as coursework, so please do not run a country on it.",
    code: "https://github.com/codezeroexe/zetavote",
  },
  {
    slug: "timeauction",
    name: "TimeAuction",
    kind: "Live game, many screens",
    line: "Players bid on two centuries of inventions, then get five minutes to keep people alive on Mars with whatever they won.",
    code: "https://github.com/codezeroexe/TimeAuction",
  },
  {
    slug: "reviewlens",
    name: "ReviewLens",
    kind: "Data, machine learning",
    line: "It read 100,000 product reviews and found five ways people write them. It will not say which ones are true. It knows its limits.",
    code: "https://github.com/codezeroexe/reviewlens",
  },
] as const;
