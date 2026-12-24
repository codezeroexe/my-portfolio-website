// `npm i --no-save esbuild && node studies/impossible/build.mjs` writes study.html
import { build } from "esbuild";
import { writeFileSync } from "node:fs";
const out = await build({ entryPoints: [new URL("main.js", import.meta.url).pathname], bundle: true, write: false, format: "iife" });
writeFileSync(new URL("study.html", import.meta.url), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Impossible shapes study</title>
<meta name="claude:search" content="Full-screen website hero visuals in white, red and black dots, built from science: a hydrogen orbital, bent spacetime, a Mobius strip, a Penrose triangle and a tesseract. Move, drag and click to change them.">
<style>
html,body{margin:0;height:100%;background:#000;overflow:hidden;color:#ededed;font:14px system-ui,sans-serif;user-select:none}
canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}canvas:active{cursor:grabbing}
header{position:fixed;left:6vw;top:50%;transform:translateY(-50%);max-width:30vw;pointer-events:none}
h1{font:400 clamp(72px,11vw,170px)/1 Georgia,serif;margin:0 0 16px}header p{margin:0;font-size:clamp(16px,1.6vw,22px);line-height:1.4}
#note{position:fixed;left:16px;right:16px;bottom:62px;text-align:center;color:#999;margin:0;pointer-events:none}
nav{position:fixed;left:0;right:0;bottom:16px;display:flex;gap:6px;justify-content:center;flex-wrap:wrap;padding:0 8px}
button{font:12px ui-monospace,monospace;color:#999;background:#000;border:1px solid #2a2a2a;padding:8px 12px;cursor:pointer}
button[aria-pressed=true]{color:#fff;border-color:#f5141d}
@media(max-aspect-ratio:9/10){header{top:24px;transform:none;max-width:none;right:6vw}#note{bottom:100px}}
</style></head><body><canvas aria-label="Visual"></canvas>
<header><h1>Hari</h1><p>Intelligent software, from the model to the last pixel.</p></header><p id="note"></p><nav></nav>
<script>${out.outputFiles[0].text.replace(/<\/script/g, "<\\/script")}</script></body></html>`);
