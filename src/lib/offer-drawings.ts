/* The three things Nihilum makes. */

import { at, BLUE, clamp, DEEP, dice, type Drawing, ease, H, INK, mix, pointer, RED, ripple, WHITE } from "./drawing-kit";

const MID = H * 0.5;

/* ---- Website: a page fills itself, then changes from a desktop to a phone and back. The visitor's pointer sets its width. ---- */

type Box = [x: number, y: number, w: number, h: number];
// each part twice: on a page 780 wide, and on a page 290 wide; `side` is where it comes in from
const PAGE: { kind: "ink" | "line" | "red" | "picture"; wide: Box; slim: Box; side: number }[] = [
  { kind: "ink", wide: [32, 26, 74, 16], slim: [22, 22, 60, 14], side: -1 },
  { kind: "line", wide: [560, 31, 48, 6], slim: [236, 20, 32, 4], side: 1 },
  { kind: "line", wide: [630, 31, 48, 6], slim: [236, 28, 32, 4], side: 1 },
  { kind: "line", wide: [700, 31, 48, 6], slim: [236, 36, 32, 4], side: 1 },
  { kind: "ink", wide: [32, 92, 330, 38], slim: [22, 74, 232, 26], side: -1 },
  { kind: "ink", wide: [32, 142, 240, 38], slim: [22, 108, 164, 26], side: -1 },
  { kind: "picture", wide: [400, 92, 348, 352], slim: [22, 158, 246, 214], side: 1 },
  { kind: "line", wide: [32, 214, 300, 8], slim: [22, 394, 246, 7], side: -1 },
  { kind: "line", wide: [32, 236, 316, 8], slim: [22, 412, 232, 7], side: -1 },
  { kind: "line", wide: [32, 258, 210, 8], slim: [22, 430, 150, 7], side: -1 },
  { kind: "ink", wide: [32, 396, 164, 48], slim: [22, 462, 246, 48], side: -1 },
];

const website: Drawing = {
  still: 3,
  make(w) {
    let pull = 0;
    return ({ g, px }, t, p, dt) => {
      const c = t % 13;
      const phone = at(c, 3.6, 1.5) - at(c, 8, 1.5);
      const wish = clamp(1 - (Math.abs(p.x - w / 2) - 130) / 260);
      pull += (wish - pull) * (1 - Math.exp(-dt * 10));
      const k = mix(phone, pull, p.on);
      const [a, b] = [mix(780, 290, k), mix(500, 580, k)];
      const [x, y] = [w / 2 - a / 2, MID - b / 2];
      g.fillStyle = BLUE;
      g.fillRect(0, 0, w, H);
      g.fillStyle = WHITE;
      g.fillRect(x, y, a, b);
      g.save();
      g.beginPath();
      g.rect(x, y, a, b);
      g.clip();
      PAGE.forEach((q, i) => {
        const here = Math.max(at(c, 0.3 + i * 0.13, 0.7) - at(c, 12 + i * 0.03, 0.6), p.on);
        if (here <= 0) return;
        const [l, m, n, o] = q.wide.map((v, j) => mix(v, q.slim[j], k));
        const s = x + l + (1 - here) * q.side * a;
        if (q.kind === "picture") {
          g.save();
          g.beginPath();
          g.rect(s, y + m, n, o);
          g.clip();
          g.fillStyle = WHITE;
          g.fillRect(s, y + m, n, o);
          ripple(g, s + n / 2, y + m + o / 2, mix(1.15, 0.8, k), 13, t * 0.35, DEEP, WHITE, INK);
          g.restore();
        } else {
          g.fillStyle = INK;
          g.fillRect(s, y + m, n, o);
        }
      });
      g.restore();
      // the edge being pulled, with its measure
      g.strokeStyle = g.fillStyle = INK;
      g.lineWidth = 1.5 * px;
      const under = y + b + 34;
      g.beginPath();
      for (const v of [x, x + a]) {
        g.moveTo(v, under - 10);
        g.lineTo(v, under + 10);
      }
      g.moveTo(x, under);
      g.lineTo(x + a, under);
      g.stroke();
      const words = String(Math.round(mix(1440, 390, k)));
      g.font = `500 ${Math.max(20, 14 * px)}px Geist, sans-serif`;
      const wide = g.measureText(words).width + 24;
      g.fillStyle = BLUE;
      g.fillRect(w / 2 - wide / 2, under - 14, wide, 28);
      g.fillStyle = INK;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(words, w / 2, under + 1);
      pointer(g, x + a - 4, y + b * 0.62, 1.5, INK, WHITE);
    };
  },
};

/* ---- App: a list is tapped, one row opens to fill the phone, and a fader is moved. The visitor's pointer moves it too. ---- */

const app: Drawing = {
  still: 5,
  make(w) {
    let own = 0;
    return ({ g }, t, p, dt) => {
      const c = t % 11;
      const [a, b] = [330, 640];
      const [x, y] = [w / 2 - a / 2, MID - b / 2];
      own += (clamp((p.x - x - 30) / (a - 60)) - own) * (1 - Math.exp(-dt * 12));
      const open = Math.max(at(c, 2, 0.8) - at(c, 8.4, 0.8), p.on);
      const level = mix(0.18 + 0.64 * at(c, 3.4, 1.3) - 0.36 * at(c, 5.6, 1.1), own, p.on);
      g.fillStyle = INK;
      g.fillRect(0, 0, w, H);

      // the lines around the phone follow the level
      g.lineWidth = 3;
      g.strokeStyle = RED;
      for (let i = 1; i <= 12; i++) {
        const r = i * 26 + ((t * 9) % 26);
        g.globalAlpha = clamp((level * 15 - i + 1) * open) * (1 - i / 14);
        g.strokeRect(x - r, y - r, a + r * 2, b + r * 2);
      }
      g.globalAlpha = 1;
      g.fillStyle = INK;
      g.fillRect(x, y, a, b);
      g.save();
      g.beginPath();
      g.rect(x, y, a, b);
      g.clip();
      g.fillStyle = WHITE;
      g.fillRect(x + 24, y + 30, 120, 18);
      const flip = at(c, 9.6, 0.5) - at(c, 0.6, 0.5) + 0; // the switch in the fourth row
      for (let i = 0; i < 6; i++) {
        const top = y + 78 + i * 94;
        const away = open * (i < 2 ? -1 : 1) * 700;
        if (i === 2) continue;
        g.fillStyle = WHITE;
        g.fillRect(x + 24, top + away, 62, 62);
        g.fillRect(x + 104, top + 12 + away, [120, 92, 0, 104, 128, 84][i], 12);
        g.globalAlpha = 0.5;
        g.fillRect(x + 104, top + 38 + away, [70, 88, 0, 60, 74, 96][i], 8);
        g.globalAlpha = 1;
        const on = i === 4 ? clamp(1 + flip) : i === 0 ? 1 : 0;
        g.fillStyle = on > 0.5 ? RED : WHITE;
        g.globalAlpha = on > 0.5 ? 1 : 0.35;
        g.fillRect(x + a - 70, top + 20 + away, 46, 24);
        g.globalAlpha = 1;
        g.fillStyle = on > 0.5 ? WHITE : INK;
        g.fillRect(x + a - 66 + 22 * on, top + 24 + away, 16, 16);
      }
      // the third row, from a line in the list to the whole screen
      const top = y + 78 + 188;
      const q = [mix(x + 24, x, open), mix(top, y, open), mix(a - 48, a, open), mix(62, b, open)];
      g.fillStyle = WHITE;
      g.fillRect(q[0], q[1], q[2], q[3]);
      g.beginPath();
      g.rect(q[0], q[1], q[2], q[3]);
      g.clip();
      g.fillStyle = INK;
      g.fillRect(q[0] + 20, q[1] + mix(18, 34, open), mix(110, 150, open), mix(12, 18, open));
      if (open > 0.02) {
        g.globalAlpha = clamp(open * 2 - 1);
        const [mx, my] = [x + a / 2, y + 250];
        g.strokeStyle = INK;
        g.lineWidth = 4;
        for (let i = 0; i <= 48; i++) {
          const f = i / 48;
          const v = Math.PI * (0.75 + 1.5 * f);
          const hot = f <= level;
          g.strokeStyle = hot ? RED : INK;
          const r = hot ? 78 : 96;
          g.beginPath();
          g.moveTo(mx + Math.cos(v) * r, my + Math.sin(v) * r);
          g.lineTo(mx + Math.cos(v) * 122, my + Math.sin(v) * 122);
          g.stroke();
        }
        g.fillStyle = INK;
        g.font = "400 54px Nihilum, sans-serif";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(String(Math.round(level * 100)), mx, my + 4);
        g.fillRect(x + 30, y + 470, a - 60, 4);
        g.fillStyle = RED;
        g.fillRect(x + 30, y + 466, (a - 60) * level, 12);
        g.fillStyle = INK;
        g.fillRect(x + 30 + (a - 60) * level - 9, y + 448, 18, 48);
        g.fillRect(x + 30, y + 546, a - 60, 52);
        g.globalAlpha = 1;
      }
      g.restore();
      g.strokeStyle = WHITE;
      g.lineWidth = 5;
      g.strokeRect(x, y, a, b);

      // the hand
      const knob = [x + 30 + (a - 60) * level, y + 476];
      const spots: [number, number, number][] = [
        [0.5, x + a - 44, y + 78 + 4 * 94 + 34],
        [1.7, x + 200, top + 34],
        [3.1, knob[0], knob[1]],
        [7, knob[0], knob[1]],
        [8, x + a / 2, y + 574],
        [9.5, x + a - 44, y + 78 + 4 * 94 + 34],
      ];
      let [hx, hy] = [spots[5][1], spots[5][2]];
      for (let i = 1; i < spots.length; i++)
        if (c < spots[i][0]) {
          const f = ease((c - spots[i][0] + 0.9) / 0.9);
          hx = mix(spots[i - 1][1], spots[i][1], f);
          hy = mix(spots[i - 1][2], spots[i][2], f);
          break;
        }
      hx = mix(hx, knob[0], p.on);
      hy = mix(hy, knob[1], p.on);
      for (const tap of [0.6, 1.95, 8.35, 9.6]) {
        const f = (c - tap) / 0.5;
        if (f <= 0 || f >= 1 || p.on > 0.5) continue;
        g.strokeStyle = RED;
        g.lineWidth = 6 * (1 - f);
        const r = 12 + 46 * f;
        g.strokeRect(hx - r, hy - r, r * 2, r * 2);
      }
      pointer(g, hx, hy, 1.4, INK, WHITE);
    };
  },
};

/* ---- AI: loose pieces go into the mark and come out in order. The visitor's pointer stirs them. ---- */

const ROWS = 6;
const SETS = 22;

const ai: Drawing = {
  still: 4,
  make(w) {
    const roll = dice(5);
    const bits = Array.from({ length: ROWS * SETS }, (_, i) => ({
      set: Math.floor(i / ROWS),
      row: i % ROWS,
      late: (roll() - 0.5) * 0.06,
      y: (roll() - 0.5) * 760,
      turn: (roll() - 0.5) * 9,
      size: 14 + roll() ** 2 * 62,
      kind: Math.floor(roll() * 5),
      dark: roll() < 0.3,
    }));
    return ({ g }, t, p) => {
      g.fillStyle = RED;
      g.fillRect(0, 0, w, H);
      const reach = w / 2 + 80;
      for (const b of bits) {
        const u = (t * 0.045 + b.set / SETS) % 1;
        const f = u * 2 - 1;
        let [x, y, turn, size, kind] = [w / 2, MID, 0, 34, 0];
        if (f < 0) {
          const v = clamp(1 + f + b.late); // 0 at the edge, 1 at the mark
          x += (f + b.late) * reach;
          y += b.y * (1 - ease(v) ** 1.6) + Math.sin(t * 0.8 + b.turn) * 16 * (1 - v);
          turn = b.turn * (1 - v) + t * 0.25 * Math.sign(b.turn) * (1 - v);
          size = b.size;
          kind = b.kind;
          if (x > w / 2 + 10) continue;
        } else {
          x += f * reach;
          y += (b.row - (ROWS - 1) / 2) * 76 * ease(f * 3.4);
        }
        if (p.on > 0.01) {
          const [dx, dy] = [x - p.x, y - p.y];
          const push = 90 * p.on * Math.exp(-(dx * dx + dy * dy) / 22000);
          const n = Math.hypot(dx, dy) || 1;
          x += (dx / n) * push;
          y += (dy / n) * push;
          turn += push * 0.02;
        }
        g.save();
        g.translate(x, y);
        g.rotate(turn);
        g.fillStyle = g.strokeStyle = f < 0 && b.dark ? INK : WHITE;
        g.lineWidth = 4;
        const r = size / 2;
        g.beginPath();
        if (kind === 0) g.fillRect(-r, -r, size, size);
        else if (kind === 1) g.strokeRect(-r, -r, size, size);
        else if (kind === 2) {
          g.arc(0, 0, r, 0, 7);
          g.fill();
        } else if (kind === 3) {
          g.moveTo(-r, r);
          g.lineTo(0, -r);
          g.lineTo(r, r);
          g.closePath();
          g.stroke();
        } else for (let i = 0; i < 3; i++) g.fillRect(-r, -r + (i * size) / 2.6, size * [1, 0.7, 0.86][i], size / 6);
        g.restore();
      }
      ripple(g, w / 2, MID, 1.35, 3, t * 0.6, INK, RED, WHITE);
    };
  },
};

export const OFFER_DRAWINGS = { website, app, ai };
