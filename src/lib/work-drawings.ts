/* The projects: four large drawings and four small ones. Each shows what its project does. */

import { at, BLUE, clamp, DEEP, dice, type Drawing, ease, H, INK, mix, type P, pointer, RED, WHITE } from "./drawing-kit";

const TAU = Math.PI * 2;

/* ---- Ultron: an orb that listens and sends out units. One of them has to stop and ask. ---- */

const ultron: Drawing = {
  still: 5.6,
  make(w) {
    const [x, y] = [w * 0.42, H / 2];
    const R = Math.min(250, w * 0.25);
    const N = 420;
    const dots = Array.from({ length: N }, (_, i) => {
      const v = 1 - (2 * (i + 0.5)) / N;
      const a = i * 2.399963;
      return [Math.sqrt(1 - v * v) * Math.cos(a), v, Math.sqrt(1 - v * v) * Math.sin(a)];
    });
    const gate = Math.min(w - 150, x + R + 210);
    const lanes = [-270, -90, 90, 270];
    let [lx, ly] = [0, 0];

    return ({ g, px }, t, p, dt) => {
      const c = t % 12;
      g.fillStyle = RED;
      g.fillRect(0, 0, w, H);

      // the voice: it speaks, then the rings leave
      const talk = clamp(Math.sin(c * 9) * 0.3 + Math.sin(c * 23) * 0.3 + 0.5) * (at(c, 0.2, 0.4) - at(c, 2.4, 0.5) + at(c, 9.6, 0.4) - at(c, 11.2, 0.5));
      g.strokeStyle = INK;
      for (let i = 0; i < 9; i++) {
        const f = ((i + t * 0.7) % 9) / 9;
        g.globalAlpha = (1 - f) * clamp(f * 8);
        g.lineWidth = 3 + talk * 12 * (1 - f);
        g.beginPath();
        g.arc(x, y, R + 14 + f * 420, 0, TAU);
        g.stroke();
      }
      g.globalAlpha = 1;

      // the gate every unit has to pass
      g.fillStyle = INK;
      const ask = at(c, 5, 0.35) - at(c, 7.4, 0.35);
      g.fillRect(gate - 5, 0, 10, H);

      // units on their way out and back
      lanes.forEach((v, i) => {
        const asks = i === 2;
        const go = 2.6 + i * 0.5;
        const out = asks ? at(c, go, 1.2) * 0.5 + at(c, 7.3, 0.8) * 0.5 : at(c, go, 1.8);
        const back = at(c, asks ? 9 : 6.6 + i * 0.5, 1.6);
        const k = out - back;
        if (k <= 0.002) return;
        const a = (v / 270) * 0.9;
        const from: P = [x + Math.cos(a) * R * 0.9, y + Math.sin(a) * R * 0.9];
        const stop = gate - 46;
        const to = k < 0.5 ? mix(from[0], stop, k * 2) : mix(stop, w + 60, k * 2 - 1);
        const up = mix(from[1], y + v * 1.15, clamp(k * 2));
        g.strokeStyle = WHITE;
        g.lineWidth = Math.max(3, 1.5 * px);
        g.beginPath();
        g.moveTo(...from);
        g.lineTo(Math.min(to, stop), up);
        g.lineTo(to, up);
        g.stroke();
        const s = 21;
        // the opening in the gate
        const wide = asks ? 40 * at(c, 7, 0.4) * (1 - at(c, 10.4, 0.4)) : 40 * at(k, 0.3, 0.15);
        g.fillStyle = RED;
        g.fillRect(gate - 6, up - wide, 12, wide * 2);
        g.fillStyle = WHITE;
        g.fillRect(to - s, up - s, s * 2, s * 2);
        g.fillStyle = INK;
        if (asks && ask > 0.01) {
          g.font = "400 34px Nihilum, sans-serif";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText("?", to, up + 2);
          // the question
          const [a1, b1] = [236, 112];
          const [qx, qy] = [Math.min(w - a1 - 20, to - a1 / 2), up + 50];
          g.save();
          g.beginPath();
          g.rect(qx, qy, a1, b1 * ask);
          g.clip();
          g.fillStyle = WHITE;
          g.fillRect(qx, qy, a1, b1);
          g.fillStyle = INK;
          g.fillRect(qx + 18, qy + 18, 150, 10);
          g.fillRect(qx + 18, qy + 60, 94, 36);
          const yes = c > 6.7;
          g.fillStyle = yes ? RED : WHITE;
          g.strokeStyle = yes ? RED : INK;
          g.lineWidth = 3;
          g.fillRect(qx + 124, qy + 60, 94, 36);
          g.strokeRect(qx + 125.5, qy + 61.5, 91, 33);
          g.font = "600 20px Geist, sans-serif";
          g.fillStyle = WHITE;
          g.fillText("No", qx + 65, qy + 79);
          g.fillStyle = yes ? WHITE : INK;
          g.fillText("Yes", qx + 171, qy + 79);
          const h = at(c, 5.7, 0.8);
          pointer(g, mix(qx + 330, qx + 178, h), mix(qy + 190, qy + 82, h), 1.1 - 0.15 * (at(c, 6.6, 0.1) - at(c, 6.8, 0.1)), INK, WHITE);
          g.restore();
        }
      });

      // the orb turns towards the visitor
      const ease1 = 1 - Math.exp(-dt * 5);
      lx += (clamp((p.x / w - 0.1) / 0.8) * 1.6 * p.on - 0.8 * p.on - lx) * ease1;
      ly += ((p.y / H - 0.5) * 1.4 * p.on - ly) * ease1;
      g.fillStyle = INK;
      g.beginPath();
      g.arc(x, y, R * (1 + talk * 0.03), 0, TAU);
      g.fill();
      const [ca, sa, cb, sb] = [Math.cos(t * 0.35 + lx), Math.sin(t * 0.35 + lx), Math.cos(0.35 + ly), Math.sin(0.35 + ly)];
      const turn = ([a, b, d]: number[]) => {
        const q = a * ca + d * sa;
        const z = d * ca - a * sa;
        return [q, b * cb - z * sb, z * cb + b * sb];
      };
      g.fillStyle = WHITE;
      const grow = R * (0.93 + talk * 0.06);
      for (const d of dots) {
        const [a, b, z] = turn(d);
        const s = (z + 1.5) * 2.1;
        g.globalAlpha = 0.28 + 0.36 * (z + 1);
        g.fillRect(x + a * grow - s / 2, y + b * grow - s / 2, s, s);
      }
      g.globalAlpha = 1;
      // the core: a cube
      const half = R * (0.24 + talk * 0.07);
      const corner = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => turn([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]));
      g.strokeStyle = RED;
      g.lineWidth = 7;
      g.lineJoin = "round";
      g.beginPath();
      for (let i = 0; i < 8; i++)
        for (const bit of [1, 2, 4])
          if (!(i & bit)) {
            g.moveTo(x + corner[i][0] * half, y + corner[i][1] * half);
            g.lineTo(x + corner[i | bit][0] * half, y + corner[i | bit][1] * half);
          }
      g.stroke();
      g.fillStyle = WHITE;
      const s = half * 0.42;
      g.fillRect(x - s, y - s, s * 2, s * 2);
    };
  },
};

/* ---- Dithergrain: three of its backgrounds, drawn in characters, one dithering into the next ---- */

const GLYPHS = ".:-=+*o#%@";

const dithergrain: Drawing = {
  still: 4,
  make(w, px) {
    const cell = Math.max(15, 7.5 * px);
    const cols = Math.ceil(w / cell);
    const rows = Math.ceil(H / cell);
    // every character once, in both colours, to be stamped
    const side = Math.max(4, Math.ceil((cell / px) * Math.min(2, devicePixelRatio || 1)));
    const sheet = document.createElement("canvas");
    sheet.width = side * GLYPHS.length;
    sheet.height = side * 2;
    const s = sheet.getContext("2d");
    if (s) {
      s.font = `700 ${side * 1.15}px "Geist Mono", ui-monospace, monospace`;
      s.textAlign = "center";
      s.textBaseline = "middle";
      [BLUE, WHITE].forEach((c, j) => {
        s.fillStyle = c;
        [...GLYPHS].forEach((ch, i) => s.fillText(ch, (i + 0.5) * side, (j + 0.54) * side));
      });
    }
    const roll = dice(5);
    const grain = Array.from({ length: cols * rows }, roll);
    const [cx, cy] = [w * 0.52, H * 0.48];
    const noise = (x: number, y: number) => Math.sin(x * 1.7 + Math.sin(y * 2.3)) * Math.cos(y * 1.3 - x * 0.6);

    const hole = (x: number, y: number, t: number) => {
      const [a, b] = [(x - cx) / 300, (y - cy) / 300];
      const tilt = b + a * 0.16;
      const r = Math.hypot(a, b);
      if (r < 0.62) {
        // the near side of the disk passes in front
        const front = 0.17 * Math.sqrt(1 - (a / 0.62) ** 2);
        return Math.exp(-(((tilt - front) / 0.07) ** 2)) * 1.1;
      }
      const ring = Math.exp(-(((r - 0.72) / 0.07) ** 2));
      const halo = Math.exp(-(r - 0.72) * 3.4) * 0.55;
      const disk = Math.exp(-((tilt / (0.05 + 0.07 * r)) ** 2)) * clamp((2.5 - Math.abs(a)) / 1.4) * (0.75 + 0.25 * Math.sin(r * 14 - t * 5));
      return ring + halo * (0.8 + 0.2 * Math.sin(Math.atan2(b, a) * 5 + r * 8 - t * 2)) + disk;
    };
    const sea = (x: number, y: number, t: number) => {
      const line = H * 0.5;
      const m = Math.hypot(x - cx, y - H * 0.26);
      if (y < line) return m < 120 ? 1.05 - m / 420 : Math.exp(-(m - 120) / 120) * 0.45;
      const d = (y - line) / (H - line);
      const wave = Math.sin(x * 0.02 * (1.3 - d) + t * 1.1 + Math.sin(y * 0.05 + t) * 1.4) * Math.sin(y * 0.11 * (1.4 - d) - t * 1.8);
      const path = Math.exp(-(((x - cx) / (110 + d * 260)) ** 2));
      return clamp(wave) * (0.32 + path * 1.1) + path * 0.18;
    };
    const planet = (x: number, y: number, t: number) => {
      const [a, b] = [(x - cx) / 230, (y - cy) / 230];
      const r = Math.hypot(a, b);
      const [u, v] = [a * 0.94 - b * 0.34, (a * 0.34 + b * 0.94) * 3.6];
      const o = Math.hypot(u, v);
      const band = o > 1.35 && o < 2.15 && Math.abs(o - 1.72) > 0.05 ? 0.55 + 0.4 * Math.sin(o * 26) : 0;
      if (r < 1 && !(band && v > 0)) {
        const light = clamp(0.25 + (-a * 0.7 - b * 0.55 + Math.sqrt(1 - r * r) * 0.5) * 0.9);
        return light * (0.8 + 0.3 * noise(u * 1.2 + t * 0.25, v * 1.7)) + 0.06;
      }
      return band * (0.7 + 0.3 * Math.sin(Math.atan2(v, u) * 3 - t));
    };
    const scenes = [hole, sea, planet];

    return ({ g }, t, p) => {
      const EACH = 6;
      const n = Math.floor(t / EACH) % 3;
      const k = clamp(((t % EACH) - EACH + 1.6) / 1.6);
      g.fillStyle = INK;
      g.fillRect(0, 0, w, H);
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++) {
          const q = grain[j * cols + i];
          let [x, y] = [(i + 0.5) * cell, (j + 0.5) * cell];
          if (p.on > 0.01) {
            // the pointer bends what is behind it
            const [a, b] = [x - p.x, y - p.y];
            const pull = p.on * 0.9 * Math.exp(-(a * a + b * b) / 14000);
            x -= a * pull;
            y -= b * pull;
          }
          let v = scenes[k > q ? (n + 1) % 3 : n](x, y, t);
          if (v < 0.09 && q > 0.985) v = 0.3 + 0.3 * Math.sin(t * 2 + q * 9000); // stars
          v += (q - 0.5) * 0.16;
          if (v < 0.1) continue;
          const c = Math.min(GLYPHS.length - 1, Math.floor(v * GLYPHS.length));
          g.drawImage(sheet, c * side, v > 0.72 ? side : 0, side, side, i * cell, j * cell, cell, cell);
        }
    };
  },
};

/* ---- Interlude: the pointer rests, the windows leave, the view and its widgets come. Move, and they are gone. ---- */

const interlude: Drawing = {
  still: 7,
  make(w, px) {
    const hills = [
      [470, 90, 0.0042, WHITE],
      [560, 80, 0.0056, DEEP],
      [680, 90, 0.0038, INK],
    ] as const;
    const shape = hills.map(([base, high, f], i) => (x: number) => base - high * (Math.sin(x * f + i * 2) + 0.45 * Math.sin(x * f * 2.7 + i) + 0.18 * Math.sin(x * f * 7.3 + i * 4)));
    let away = 0;

    return ({ g }, t, p, dt) => {
      const c = t % 13;
      away += ((p.on > 0.5 ? 1 : 0) - away) * (1 - Math.exp(-dt * 6));
      const idle = at(c, 1.8, 1.1) - at(c, 11.2, 0.6);
      const [x, y, a, b] = [0, 0, w, H];
      // the view, seen from the air
      g.fillStyle = BLUE;
      g.fillRect(x, y, a, b);
      g.fillStyle = WHITE;
      g.beginPath();
      g.arc(w * 0.3, 250 - away * 20, 84, 0, TAU);
      g.fill();
      hills.forEach(([, , , fill], i) => {
        const f = shape[i];
        const drift = t * (10 + i * 18) + away * (p.x - w / 2) * 0.05 * (i + 1);
        g.fillStyle = fill;
        g.beginPath();
        g.moveTo(0, H);
        for (let v = 0; v <= w + 12; v += 12) g.lineTo(v, f(v + drift));
        g.lineTo(w + 12, H);
        g.fill();
        // lines along the slope
        g.strokeStyle = i === 0 ? BLUE : i === 1 ? BLUE : DEEP;
        g.lineWidth = Math.max(2, px);
        g.beginPath();
        for (let n = 1; n < 12; n++)
          for (let v = 0; v <= w + 24; v += 24) {
            const h = f(v + drift + n * 9) + n * (20 + i * 4);
            if (v) g.lineTo(v, h);
            else g.moveTo(v, h);
          }
        g.stroke();
      });

      // the widgets
      const u = Math.min(190, (w - 150) / 4.6);
      const gap = 18;
      const left = w - (u * 3 + gap * 2) - 70;
      const top = (H - u * 3 - gap * 2) / 2;
      const now = new Date();
      const two = (n: number) => String(n).padStart(2, "0");
      const card = (i: number, cx: number, cy: number, cw: number, ch: number, fill: string, draw: (a: number, b: number) => void) => {
        const k = at(c, 2.5 + i * 0.16, 0.8) * (1 - at(c, 11.1 + i * 0.04, 0.35));
        if (k <= 0.002) return;
        const [X, Y, A, B] = [left + cx * (u + gap), top + cy * (u + gap), cw * u + (cw - 1) * gap, ch * u + (ch - 1) * gap];
        const drift = away * ((p.y - H / 2) * 0.02 * (1 + (i % 3)));
        g.save();
        g.translate(X, Y + drift);
        g.beginPath();
        g.rect(0, B * (1 - k), A, B * k);
        g.clip();
        g.fillStyle = fill;
        g.fillRect(0, 0, A, B);
        draw(A, B);
        g.restore();
      };
      g.textBaseline = "middle";
      card(0, 0, 0, 3, 1, INK, (A, B) => {
        g.fillStyle = WHITE;
        g.textAlign = "left";
        g.font = `400 ${u * 0.66}px Nihilum, sans-serif`;
        g.fillText(`${two(now.getHours())}:${two(now.getMinutes())}`, u * 0.14, B * 0.54, A - u * 0.28);
      });
      card(1, 0, 1, 1, 1, WHITE, (A, B) => {
        // the battery, filling
        g.lineWidth = u * 0.13;
        g.strokeStyle = BLUE;
        g.beginPath();
        g.arc(A / 2, B / 2, u * 0.3, 0, TAU);
        g.stroke();
        g.strokeStyle = DEEP;
        g.beginPath();
        g.arc(A / 2, B / 2, u * 0.3, -TAU / 4, -TAU / 4 + TAU * 0.68 * at(c, 3.2, 1.6));
        g.stroke();
      });
      card(2, 1, 1, 2, 1, DEEP, (A, B) => {
        // the music
        const n = 22;
        const s = (A - u * 0.3) / n;
        g.fillStyle = WHITE;
        for (let i = 0; i < n; i++) {
          const h = B * (0.12 + 0.56 * Math.abs(Math.sin(t * 2.6 + i * 0.7) * Math.sin(t * 1.3 + i * 1.9)));
          g.fillRect(u * 0.15 + i * s, B / 2 - h / 2, s * 0.5, h);
        }
      });
      card(3, 0, 2, 2, 1, WHITE, (A, B) => {
        // the month, with today
        const today = now.getDate();
        const s = (A - u * 0.3) / 11;
        for (let i = 0; i < 31; i++) {
          const on = i + 1 === today;
          g.fillStyle = on ? DEEP : INK;
          const r = on ? s * 0.42 : s * 0.17;
          g.fillRect(u * 0.15 + ((i % 11) + 0.5) * s - r, B * (0.26 + Math.floor(i / 11) * 0.24) - r, r * 2, r * 2);
        }
      });
      card(4, 2, 2, 1, 1, INK, (A, B) => {
        // the time in another city
        g.strokeStyle = WHITE;
        g.lineWidth = u * 0.035;
        g.beginPath();
        for (let i = 0; i < 12; i++) {
          const v = (i / 12) * TAU;
          const r = i % 3 ? 0.35 : 0.29;
          g.moveTo(A / 2 + Math.cos(v) * u * r, B / 2 + Math.sin(v) * u * r);
          g.lineTo(A / 2 + Math.cos(v) * u * 0.39, B / 2 + Math.sin(v) * u * 0.39);
        }
        const m = now.getUTCMinutes() / 60;
        for (const [v, r] of [
          [m, 0.27],
          [(now.getUTCHours() + m) / 12, 0.17],
        ]) {
          g.moveTo(A / 2, B / 2);
          g.lineTo(A / 2 + Math.sin(v * TAU) * u * r, B / 2 - Math.cos(v * TAU) * u * r);
        }
        g.stroke();
      });

      // the work that was open
      const work = [
        [0.07, 0.12, 0.52, 0.56],
        [0.36, 0.3, 0.56, 0.56],
      ];
      work.forEach(([wx, wy, ww, wh], i) => {
        const k = 1 - idle;
        const [X, Y, A, B] = [w * wx, H * wy, w * ww, H * wh * k];
        if (B < 3) return;
        g.fillStyle = WHITE;
        g.fillRect(X, Y, A, B);
        g.save();
        g.beginPath();
        g.rect(X, Y, A, B);
        g.clip();
        g.fillStyle = INK;
        g.fillRect(X, Y, A, 44);
        for (let n = 0; n < 9; n++) g.fillRect(X + 30 + (i ? [0, 34, 34, 68, 68, 34, 0, 0, 34][n] : 0), Y + 84 + n * 42, (A - 140) * [0.7, 0.5, 0.8, 0.4, 0.6, 0.35, 0.75, 0.5, 0.62][(n + i * 3) % 9], 12);
        g.restore();
        g.strokeStyle = INK;
        g.lineWidth = 4;
        g.strokeRect(X, Y, A, B);
      });
      const h = c < 6 ? at(c, 0.2, 1) : 1 - at(c, 11, 0.7);
      const show = 1 - at(c, 2.6, 0.4) + at(c, 10.9, 0.15);
      if (show > 0.01) {
        g.globalAlpha = show;
        pointer(g, mix(w * 0.72, w * 0.5, h), mix(H * 0.78, H * 0.52, h), 1.6, INK, WHITE);
        g.globalAlpha = 1;
      }
    };
  },
};

/* ---- Ostra: what goes in on one side has to come out on the other. The beam says when. ---- */

const PAIRS = [
  [[300], [300]],
  [[120, 90], [210]],
  [[260], [140, 120]],
  [[170], [170]],
  [[90, 60, 110], [260]],
];

const ostra: Drawing = {
  still: 7.9,
  make(w, px) {
    const BEAT = 1.55;
    const END = 0.6 + PAIRS.length * BEAT;
    const mid = w / 2;
    const unit = Math.min(1, (w - 170) / 760);
    const high = 62;
    const floor = 650;
    let [tilt, speed, push] = [0, 0, 0];
    return ({ g }, t, p, dt) => {
      const c = t % (END + 4.4);
      const lock = at(c, END + 0.5, 0.6);
      const clear = at(c, END + 3.3, 0.9);
      g.fillStyle = WHITE;
      g.fillRect(0, 0, w, H);
      // ledger paper
      g.fillStyle = BLUE;
      for (let y = floor - high * 10; y < H; y += high) g.fillRect(0, y, w, Math.max(1.5, px));
      g.fillRect(mid - 24, 0, Math.max(1.5, px), H);
      g.fillRect(mid + 24, 0, Math.max(1.5, px), H);

      // how far each side has come
      let [left, right] = [0, 0];
      const bars: { side: number; x: number; y: number; long: number; k: number; off: boolean; n: number }[] = [];
      const rows = [0, 0];
      PAIRS.forEach((pair, n) =>
        pair.forEach((side, s) =>
          side.forEach((v, i) => {
            const k = at(c, 0.4 + n * BEAT + s * 0.55 + i * 0.14, 0.5);
            const sum = v * k;
            if (s) right += sum;
            else left += sum;
            bars.push({ side: s, x: 0, y: rows[s]++, long: v * unit, k, off: n === 3, n });
          }),
        ),
      );
      push += (p.on * clamp(Math.abs(p.x - mid) / mid) * Math.sign(p.x - mid) * 0.09 - push) * (1 - Math.exp(-dt * 6));
      const want = clamp(Math.abs(right - left) / 300) * Math.sign(right - left) * 0.11 * (1 - lock) + push * (1 - lock);
      speed += ((want - tilt) * 70 - speed * 7) * dt;
      tilt += speed * dt;
      const lean = dt ? tilt : want;

      const tall = Math.max(...rows);
      g.save();
      g.translate(mid, floor);
      g.rotate(lean);
      for (const b of bars) {
        if (b.k <= 0) continue;
        const dir = b.side ? 1 : -1;
        const y = -(b.y + 1) * high;
        const x = 48 * dir + dir * ((1 - b.k) * w * 0.6 + clear * w * 0.8);
        g.fillStyle = b.side ? DEEP : INK;
        const strike = b.off ? at(c, 0.4 + 4.3 * BEAT, 0.5) : 0;
        if (b.off && strike > 0.5) {
          g.strokeStyle = g.fillStyle;
          g.lineWidth = 3;
          g.strokeRect(dir > 0 ? x + 1.5 : x - b.long + 1.5, y + 9.5, b.long - 3, high - 19);
        } else g.fillRect(dir > 0 ? x : x - b.long, y + 8, b.long, high - 16);
        if (strike > 0) {
          // cancelled, and kept
          g.fillStyle = RED;
          g.fillRect(dir > 0 ? x - 14 : x - b.long - 14, y + high / 2 - 4, (b.long + 28) * strike, 8);
        }
      }
      // the beam
      g.fillStyle = INK;
      const reach = Math.min(mid - 40, 410);
      g.fillRect(-reach, 0, reach * 2, 14);
      g.restore();
      g.beginPath();
      g.moveTo(mid, floor + 16);
      g.lineTo(mid + 66, floor + 130);
      g.lineTo(mid - 66, floor + 130);
      g.closePath();
      g.fillStyle = RED;
      g.fill();

      // the totals
      g.font = `400 ${44 * Math.max(0.7, unit)}px Nihilum, sans-serif`;
      g.textBaseline = "middle";
      g.fillStyle = INK;
      const say = (n: number) => Math.round(n * 12.4 * (1 - clear)).toLocaleString("en-IN");
      g.textAlign = "right";
      g.fillText(say(left), mid - 96, floor + 86);
      g.textAlign = "left";
      g.fillText(say(right), mid + 96, floor + 86);

      // the year is closed: a frame around the books
      const shut = lock * (1 - clear);
      if (shut > 0.002) {
        const [a, b] = [reach + 16, tall * high + 34];
        g.strokeStyle = RED;
        g.lineWidth = 12;
        g.save();
        g.translate(mid, floor - b + 6);
        for (const m of [-1, 1]) {
          g.beginPath();
          g.moveTo(0, 0);
          g.lineTo(m * a * clamp(shut * 1.6), 0);
          if (shut > 0.625) g.lineTo(m * a, (b - 6) * ((shut - 0.625) / 0.375));
          g.stroke();
        }
        g.restore();
      }
    };
  },
};

/* ---- Rabbithole: every card opens more cards, and it does not end ---- */

const rabbithole: Drawing = {
  still: 6.4,
  make(w) {
    const EACH = 2.2;
    const [a, b, gapX] = [210, 118, 120];
    const pitch = a + gapX;
    const pick = (n: number) => [1, 2, 0, 3, 1, 3, 2, 0][((n % 8) + 8) % 8];
    const rowY = (n: number, i: number) => H / 2 + (i - 1.5) * 176 + (n % 2 ? 24 : -24);
    return ({ g }, t, p) => {
      const at0 = t / EACH + 3;
      const n0 = Math.floor(at0);
      const f = at0 - n0;
      const cam = (n0 + ease(clamp((f - 0.45) / 0.55))) * pitch - w * 0.42;
      g.fillStyle = DEEP;
      g.fillRect(0, 0, w, H);
      for (let n = n0 - 4; n <= n0 + 2; n++) {
        const x = n * pitch - cam;
        if (x > w || x < -pitch * 1.2) continue;
        const from: P = [x - gapX, rowY(n - 1, pick(n - 1)) + b / 2 - 40];
        const born = n <= n0 ? 1 : n === n0 + 1 ? clamp((f - 0.4) / 0.6) : 0;
        if (!born) continue;
        for (let i = 0; i < 4; i++) {
          const k = ease(clamp(born * 1.6 - i * 0.15));
          if (!k) continue;
          const y = rowY(n, i) - 40;
          const on = i === pick(n) ? (n < n0 ? 1 : n === n0 ? clamp(f / 0.2) : 0) : 0;
          const near = p.on > 0.5 && Math.abs(p.x - x - a / 2) < a / 2 && Math.abs(p.y - y - b / 2) < b / 2;
          g.strokeStyle = on > 0.5 ? WHITE : BLUE;
          g.lineWidth = on > 0.5 ? 7 : 3;
          g.beginPath();
          g.moveTo(...from);
          const to: P = [mix(from[0], x, k), mix(from[1], y + b / 2, k)];
          g.bezierCurveTo(from[0] + gapX * 0.6 * k, from[1], to[0] - gapX * 0.6 * k, to[1], ...to);
          g.stroke();
          if (k < 0.5) continue;
          const open = (k - 0.5) * 2;
          g.save();
          g.beginPath();
          g.rect(x - 3, y - 3, (a + 6) * open, b + 6);
          g.clip();
          if (on > 0 || near) {
            g.fillStyle = WHITE;
            g.fillRect(x, y, near ? a : a * on, b);
          }
          g.setLineDash(on > 0.5 ? [] : [12, 9]);
          g.strokeStyle = on > 0.5 || near ? WHITE : BLUE;
          g.lineWidth = 4;
          g.strokeRect(x, y, a, b);
          g.setLineDash([]);
          g.fillStyle = on > 0.5 || near ? INK : BLUE;
          g.fillRect(x + 20, y + 24, [130, 96, 148, 110][(i + n * 3) & 3], 16);
          g.fillRect(x + 20, y + 58, [150, 164, 120, 140][(i + n) & 3], 8);
          g.fillRect(x + 20, y + 78, [90, 120, 70, 104][(i * 3 + n) & 3], 8);
          g.restore();
        }
      }
      const y = (n: number) => rowY(n, pick(n)) + b / 2 - 20;
      const go = ease(clamp((f - 0.55) / 0.45));
      pointer(g, mix(n0, n0 + 1, go) * pitch - cam + 150, mix(y(n0), y(n0 + 1), go), 1.5, INK, WHITE);
    };
  },
};

/* ---- ZetaVote: a mark is made, sealed, and linked to all before it. Change one and the rest stop matching. ---- */

const zetavote: Drawing = {
  still: 3,
  make(w) {
    const [s, gap] = [170, 56];
    const pitch = s + gap;
    const EACH = 1.9;
    const seal = (g: CanvasRenderingContext2D, x: number, y: number, n: number, k: number, bad: number) => {
      const roll = dice(n * 97 + 3 + Math.floor(bad * 6) * 1000);
      const c = s / 6;
      for (let j = 0; j < 6; j++)
        for (let i = 0; i < 6; i++) {
          const [on, turn] = [roll() > 0.45, roll()];
          if (turn > k) continue;
          g.fillStyle = on ? (bad > 0 ? RED : WHITE) : INK;
          g.fillRect(x + i * c, y + j * c, c + 0.5, c + 0.5);
        }
    };
    return ({ g }, t, p) => {
      const n0 = Math.floor(t / EACH);
      const f = t / EACH - n0;
      const slide = ease(clamp((f - 0.62) / 0.38));
      const X = (n: number) => w / 2 - s / 2 + (n - n0 - slide) * pitch;
      const y = H / 2 - s / 2;
      g.fillStyle = INK;
      g.fillRect(0, 0, w, H);
      // three rows: the record in the middle, and copies that agree with it
      for (const row of [-1, 0, 1])
        for (let n = n0 - 4; n <= n0 + 3; n++) {
          const x = X(n);
          if (x > w || x < -pitch) continue;
          const Y = y + row * (s + 74);
          const done = n < n0 ? 1 : n === n0 ? clamp((f - 0.28) / 0.3) : 0;
          // the visitor changes one: it and all after it turn red
          const hit = row === 0 && p.on > 0.5 && p.y > y - 60 && p.y < y + s + 60 && x + s > p.x && n <= n0;
          const bad = hit ? 0.2 + 0.8 * ((t * 1.5 + n * 0.37) % 1) : 0;
          if (n <= n0) {
            g.fillStyle = bad ? RED : WHITE;
            const link = n < n0 ? 1 : done;
            if (bad) {
              g.fillRect(x - gap, Y + s / 2 - 4, gap * 0.34, 8);
              g.fillRect(x - gap * 0.34, Y + s / 2 - 4, gap * 0.34, 8);
            } else g.fillRect(x - gap, Y + s / 2 - 4, gap * link, 8);
          }
          g.fillStyle = WHITE;
          if (n === n0 && done < 1) {
            // the paper with a cross on it
            const drop = ease(clamp(f / 0.2));
            g.fillRect(x, Y, s, s);
            g.strokeStyle = RED;
            g.lineWidth = 16;
            g.beginPath();
            const [l, r] = [s * 0.28, s * 0.44];
            const k1 = clamp(drop * 2);
            const k2 = clamp(drop * 2 - 1);
            g.moveTo(x + l, Y + l);
            g.lineTo(x + l + r * k1, Y + l + r * k1);
            if (k2) {
              g.moveTo(x + l + r, Y + l);
              g.lineTo(x + l + r - r * k2, Y + l + r * k2);
            }
            g.stroke();
          }
          if (done > 0) seal(g, x, Y, n, done, bad);
          g.strokeStyle = bad ? RED : WHITE;
          g.lineWidth = 5;
          if (n > n0) {
            g.globalAlpha = 0.4;
            g.setLineDash([12, 10]);
          }
          g.strokeRect(x, Y, s, s);
          g.setLineDash([]);
          g.globalAlpha = 1;
        }
    };
  },
};

/* ---- TimeAuction: a year comes up, the bids climb, the clock runs out, the next year ---- */

const YEARS = [1880, 1947, 1969, 1995, 2026, 2080];

const timeauction: Drawing = {
  still: 3.1,
  make(w) {
    const EACH = 4.2;
    const [x, y, R] = [w / 2, H * 0.44, 235];
    return ({ g }, t, p) => {
      const n = Math.floor(t / EACH);
      const c = t - n * EACH;
      const roll = dice(n * 31 + 7);
      const left = 1 - clamp((c - 0.4) / 2.7);
      const sold = at(c, 3.1, 0.18) * (1 - at(c, 3.9, 0.3));
      g.fillStyle = RED;
      g.fillRect(0, 0, w, H);
      // the clock
      for (let i = 0; i < 72; i++) {
        const v = (i / 72) * TAU - TAU / 4;
        const on = i / 72 <= left || c > 3.8;
        const long = on ? 46 : 14;
        g.strokeStyle = on ? WHITE : INK;
        g.lineWidth = 7;
        g.beginPath();
        g.moveTo(x + Math.cos(v) * R, y + Math.sin(v) * R);
        g.lineTo(x + Math.cos(v) * (R + long), y + Math.sin(v) * (R + long));
        g.stroke();
      }
      // the year rolls to the next one
      const now = YEARS[n % YEARS.length];
      const before = YEARS[(n + YEARS.length - 1) % YEARS.length];
      g.fillStyle = INK;
      g.beginPath();
      g.arc(x, y, R - 24 + sold * 14, 0, TAU);
      g.fill();
      g.fillStyle = WHITE;
      g.font = "400 94px Nihilum, sans-serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(String(Math.round(mix(n ? before : now, now, at(c, 0, 0.7)))), x, y + 6);
      // five bidders, each trying to be the highest
      const foot = H - 40;
      const wide = 104;
      const bid = [0, 0, 0, 0, 0];
      let top = 0;
      let who = 0;
      for (let i = 0; i < 9; i++) {
        const next = (who + 1 + Math.floor(roll() * 4)) % 5;
        const v = top + 9 + roll() * 9;
        const k = at(c, 0.5 + i * 0.29, 0.22);
        if (k <= 0) break;
        bid[next] = mix(bid[next], v, k);
        top = v;
        who = next;
      }
      bid.forEach((v, i) => {
        const bx = x + (i - 2) * (wide + 14) - wide / 2;
        const near = p.on > 0.5 && p.x > bx && p.x < bx + wide ? 26 : 0;
        const h = 16 + (v * 1.15 + near) * (1 - at(c, 3.8, 0.35));
        g.fillStyle = i === who && c < 3.9 && c > 0.5 ? WHITE : INK;
        g.fillRect(bx, foot - h, wide, h);
      });
    };
  },
};

/* ---- ReviewLens: many written lines, sorted by how they were written ---- */

const reviewlens: Drawing = {
  still: 5.4,
  make(w) {
    const roll = dice(23);
    const kinds = 5;
    const wide = 660;
    const col = wide / kinds;
    const seats = [0, 0, 0, 0, 0];
    const lines = Array.from({ length: 120 }, () => {
      const kind = Math.floor(roll() ** 0.85 * kinds);
      return { kind, seat: seats[kind]++, x: w / 2 + (roll() - 0.5) * (w * 1.05), y: 40 + roll() * (H - 80), long: 40 + roll() * 130, wait: roll(), sway: roll() * TAU };
    });
    return ({ g }, t, p) => {
      const c = t % 10;
      g.fillStyle = BLUE;
      g.fillRect(0, 0, w, H);
      const scan = at(c, 1.2, 3);
      const back = at(c, 8.4, 1.2);
      const edge = w / 2 - 460 + scan * 920;
      for (const l of lines) {
        const read = clamp((c - 1.2 - 3 * clamp((l.x - w / 2 + 460) / 920)) / 0.4 + 0.5);
        const k = ease(clamp((c - 3.4 - l.wait * 1.6) / 0.9)) * (1 - back);
        let [x, y] = [l.x - l.long / 2, l.y + Math.sin(t * 0.8 + l.sway) * 10];
        if (p.on > 0.01) {
          const [a, b] = [l.x - p.x, l.y - p.y];
          const push = (90 * p.on * Math.exp(-(a * a + b * b) / 20000)) / (Math.hypot(a, b) || 1);
          x += a * push;
          y += b * push;
        }
        x = mix(x, w / 2 - wide / 2 + l.kind * col + 8, k);
        y = mix(y, H - 90 - l.seat * 18, k);
        const long = mix(l.long, col - 16, k);
        g.fillStyle = read * (1 - back) > 0.5 ? [INK, DEEP, WHITE, DEEP, INK][l.kind] : INK;
        g.fillRect(x, y, long, 11);
        if (k < 0.5) g.fillRect(x, y + 18, l.long * 0.6 * (1 - k * 2), 6);
      }
      // the lens
      const show = clamp((c - 0.9) / 0.3) * (1 - at(c, 4.2, 0.4));
      if (show > 0.01) {
        g.globalAlpha = show;
        g.fillStyle = WHITE;
        g.fillRect(edge - 5, 0, 10, H);
        g.globalAlpha = 1;
      }
    };
  },
};

export const WORK_DRAWINGS = { ultron, dithergrain, interlude, ostra };
export const MORE_DRAWINGS = { rabbithole, zetavote, timeauction, reviewlens };
