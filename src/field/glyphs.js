// The characters the field is drawn with, rasterised once per size.
export var GLYPHS = " .:-=+*#%@|/\\_~'`,;!<>()oO0123456789ABCDEFHKLMNPRSTXZ^v\"GIJQUVWYabcdefghijklmnpqrstuwxyz&?";
export var G = {};
for (let i = 0; i < GLYPHS.length; i++) G[GLYPHS[i]] = i;
var SQ = G[""];
var DOT = G[""];
var SQS = G[""];
var FULL = G[""];
var BODY = [..."@%#0@%O8"].map((c) => G[c]);
export var MX = [..."0123456789ABCDEFHKLMNPRSTXZ<>:=+*"].map((c) => G[c]);
function makeCanvas(w, h) {
  if (typeof OffscreenCanvas !== "undefined") return new OffscreenCanvas(w, h);
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  return cv;
}
var atlases = /* @__PURE__ */ new Map();
export function atlas(size) {
  size = Math.max(3, Math.round(size));
  const known = atlases.get(size);
  if (known) return known;
  const n = GLYPHS.length;
  const cv = makeCanvas(size * n, size);
  const g = cv.getContext("2d");
  g.fillStyle = "#fff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  const weight = size < 10 ? 700 : size < 16 ? 600 : 500;
  g.font = `${weight} ${Math.round(size * 0.94)}px "Geist Mono", ui-monospace, monospace`;
  const square = (x, k) => {
    const s = Math.max(1, Math.round(size * k));
    const o = Math.floor((size - s) / 2);
    g.fillRect(x + o, o, s, s);
  };
  for (let i = 1; i < n; i++) {
    const x = i * size;
    if (i === SQ) square(x, 0.78);
    else if (i === SQS) square(x, 0.46);
    else if (i === FULL) g.fillRect(x, 0, size, size);
    else if (i === DOT) {
      g.beginPath();
      g.arc(x + size / 2, size / 2, size * 0.3, 0, 7);
      g.fill();
    } else g.fillText(GLYPHS[i], x + size / 2, size / 2 + size * 0.04);
  }
  atlases.set(size, cv);
  return cv;
}
