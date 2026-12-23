import { createRunner } from "./runner.js";

// the characters are drawn with the page's own typefaces, which a worker has to load itself
const FONTS = [
  ["Geist Mono", "/fonts/GeistMono-Variable.woff2", "100 900"],
  ["Geist Serif", "/fonts/GeistSerif-Regular.woff2", "400"],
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
    runner = createRunner(m.canvas);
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
