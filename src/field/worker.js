import { createRunner } from "./runner.js";

// the letters made of cells are the page's own typeface, which a worker has to load itself
const FONTS = [
  ["Geist", "/fonts/Geist.woff2", "100 900"],
];
let runner = null;
let queue = [];

async function start(m) {
  await Promise.all(
    FONTS.map(([name, url, weight]) => {
      const f = new FontFace(name, `url(${m.origin}${url})`, { weight });
      self.fonts.add(f);
      return f.load();
    }),
  ).catch(() => {});
  try {
    runner = createRunner(m.canvas, () => self.postMessage("on"), () => self.postMessage("shown"));
  } catch {
    queue = null;
    return self.postMessage("no-webgl");
  }
  for (const q of queue) runner[q.type](q);
  queue = null;
}
self.onmessage = ({ data }) => {
  if (data.type === "start") start(data);
  else if (runner) runner[data.type](data);
  else queue?.push(data);
};
