// npx -p esbuild node build.mjs is not enough: run `npm i --no-save esbuild`, then `node studies/impossible/build.mjs`
import { build } from "esbuild";
import { writeFileSync } from "node:fs";
const out = await build({ entryPoints: [new URL("main.js", import.meta.url).pathname], bundle: true, write: false, format: "iife", minify: true });
const cards = [
  ["triangle", "Penrose triangle", "Each corner is a right angle. Click to turn it and see the gap."],
  ["stairs", "Penrose stairs", "The red step only ever climbs. Click to see where it breaks."],
  ["cube", "Impossible cube", "Two far edges pass in front. Click to turn it."],
  ["trident", "Blivet", "Three prongs, two arms. Click to cover one end."],
  ["mobius", "Möbius strip", "One side, one edge. Click to cut it down the middle."],
  ["klein", "Klein bottle", "No inside. Click to split it into two Möbius halves."],
  ["tesseract", "Tesseract", "A cube in four dimensions. Click for a second rotation."],
  ["lorenz", "Lorenz attractor", "Two starts 0.001 apart drift away. Click to jump ahead."],
  ["trefoil", "Trefoil knot", "A loop that cannot be untied. Click to thin it."],
  ["hopf", "Hopf fibration", "Every circle links every other once. Click to make them breathe."],
  ["menger", "Menger sponge", "Endless surface, no volume. Click to carve deeper."],
  ["gyroid", "Gyroid", "A surface splitting space into two mazes. Click to thicken it."],
  ["horn", "Gabriel’s horn", "Finite volume, infinite surface. Click to narrow it."],
  ["tiling", "Penrose tiling", "Two tiles that never repeat. Click to swap the red."],
  ["pendulum", "Double pendulum", "Two near-identical starts part ways. Click to restart."],
];
writeFileSync(new URL("study.html", import.meta.url), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Impossible shapes study</title><meta name="claude:search" content="Fifteen animated impossible shapes and scientific objects drawn in white, red and black ordered dots. Click a shape to change it. Includes the Penrose triangle, Mobius strip, Klein bottle and tesseract."><style>
body{margin:0;background:#000;color:#ededed;font:15px/1.5 system-ui,sans-serif;padding:24px}
h1{font-size:20px;font-weight:600;margin:0 0 20px}
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(380px,100%),1fr));gap:24px}
figure{margin:0}canvas{display:block;width:100%;aspect-ratio:1;background:#000;border:1px solid #222;cursor:pointer}
h2{font-size:15px;margin:10px 0 0;font-weight:600}p{margin:0;color:#999}
</style></head><body><h1>Impossible shapes study</h1><main>
${cards.map(([k, n, d]) => `<figure data-scene="${k}"><canvas aria-label="${n}"></canvas><h2>${n}</h2><p>${d}</p></figure>`).join("\n")}
</main><script>${out.outputFiles[0].text}</script></body></html>`);
