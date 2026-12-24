"use client";

import { useEffect, useRef } from "react";
import { NAME } from "@/lib/site";
import { calm, INK, RED, threshold, ticker } from "./grain";
import { drawSign } from "./sign";

// in heights of the mark
const TYPE = 0.84, TRACK = -0.045, GAP = 0.24, WIDTH = 2.94, FOOT = 0.81, MIDDLE = 0.51, HALF = 0.35;
const LAG = 0.075; // seconds from one part to the next

/** something that turns in quarters: it is pushed to a new goal, and the less its drag, the more it swings past it */
type Turn = { at: number; speed: number; goal: number; wait: number; due: number; drag: number };
const still = (drag: number): Turn => ({ at: 0, speed: 0, goal: 0, wait: 0, due: 0, drag });

/**
 * The slashed zero and the name, both thinning into grain. Under the pointer
 * the stroke whips round, overshoots and swings back, and the letters roll over
 * one after another as blocks do, with every other face red. A letter that the
 * pointer crosses rolls again. All of it comes to rest white.
 */
export function Wordmark() {
  const box = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current, link = el?.closest("a");
    if (!el || !link) return;
    const ctx = el.getContext("2d")!;
    const word = document.createElement("canvas"), k = word.getContext("2d")!;
    const layer = document.createElement("canvas"), c = layer.getContext("2d")!;
    const cut = document.createElement("canvas"), g = cut.getContext("2d")!;
    const rows: [number, number, number, number][] = []; // on the canvas, in the type, its width, its height
    const stroke = still(8.5), letters = [...NAME].map(() => ({ ...still(15.2), x: 0, w: 0 }));
    const parts: Turn[] = [stroke, ...letters];
    let cell = 2;

    const step = (dt: number) => {
      let busy = false;
      for (const t of parts) {
        if (t.due) {
          t.wait -= dt;
          if (t.wait <= 0) {
            t.goal += t.due;
            t.due = 0;
          }
        }
        t.speed += ((t.goal - t.at) * 62 - t.speed * t.drag) * dt;
        t.at += t.speed * dt;
        if (!t.due && Math.abs(t.goal - t.at) < 0.002 && Math.abs(t.speed) < 0.02) t.at = t.goal = t.speed = 0;
        else busy = true;
      }
      return busy;
    };

    /** the type, once: the rolling letters are cut from it row by row */
    const set = () => {
      const h = el.height, size = h * TYPE;
      word.width = layer.width = el.width;
      word.height = layer.height = h;
      k.font = `600 ${size}px Geist, system-ui, sans-serif`;
      let x = h * (1 + GAP);
      letters.forEach((l, i) => {
        l.x = x;
        l.w = k.measureText(NAME[i]).width;
        k.fillText(NAME[i], x, h * FOOT);
        x += l.w + size * TRACK;
      });
    };

    const draw = (dt: number) => {
      const w = el.width, h = el.height;
      if (!h || !word.height) return false;
      // short steps, so that the springs hold on a slow screen
      let busy = false;
      for (let left = dt; left > 0; left -= 1 / 120) busy = step(Math.min(left, 1 / 120));
      ctx.clearRect(0, 0, w, h);
      drawSign(ctx, 0, 0, h, (stroke.at * Math.PI) / 2, cell);

      const mid = h * MIDDLE, half = h * HALF, size = h * TYPE;
      for (const l of letters) {
        const q = Math.floor(l.at), a = ((l.at - q) * Math.PI) / 2, cos = Math.cos(a), sin = Math.sin(a);
        c.clearRect(0, 0, w, h);
        c.globalCompositeOperation = "source-over";
        // a block seen from the front: the face that leaves goes up, the next one follows from below
        for (let j = 0; j * cell < h; j++) {
          const y = (j * cell + cell / 2 - mid) / half, next = y > cos - sin;
          const v = next ? (y - cos) / Math.max(sin, 1e-4) : (y + sin) / Math.max(cos, 1e-4);
          if (sin && Math.abs(v) > 1) continue;
          const near = next ? sin - v * cos : v * sin + cos, lit = next ? sin : cos;
          const red = ((next ? q + 1 : q) & 1) !== 0;
          const rise = (h * FOOT - (mid + v * half)) / (size * 0.71); // up the letter, 0 at its foot
          const tone = 0.36 + 1.5 * rise - (1 - lit) * 0.9;
          c.fillStyle = red ? RED : INK;
          const from = Math.floor((l.x - size * 0.1) / cell), to = Math.ceil((l.x + l.w + size * 0.1) / cell);
          for (let i = from; i < to; i++) if (tone > threshold(i, j)) c.fillRect(i * cell, j * cell, cell, cell);
          rows.push([j * cell, mid + v * half, 1 / (1 + (1 - near) * 0.16), next ? sin : cos]);
        }
        // cut the grain to the letter, each row where the block has carried it
        g.clearRect(0, 0, w, h);
        for (const [y, src, wide, tall] of rows) {
          const cx = l.x + l.w / 2;
          for (let o = 0; o < cell; o++) {
            const s = sin ? src + (o - (cell - 1) / 2) / Math.max(tall, 0.05) : y + o;
            if (s < 0 || s >= h - 1) continue;
            g.drawImage(word, l.x, s, l.w, 1, cx - (l.w * wide) / 2, y + o, l.w * wide, 1);
          }
        }
        rows.length = 0;
        c.globalCompositeOperation = "destination-in";
        c.drawImage(cut, 0, 0);
        ctx.drawImage(layer, 0, 0);
      }
      return busy;
    };

    const run = ticker(draw);
    const fit = () => {
      const dpr = Math.min(3, devicePixelRatio || 1);
      el.width = cut.width = Math.round(el.clientWidth * dpr);
      el.height = cut.height = Math.round(el.clientHeight * dpr);
      cell = Math.max(1, Math.round(1.1 * dpr));
      set();
      draw(0);
    };
    /** asks a part for some more quarters, unless it is already on its way */
    const push = (t: Turn, quarters: number, wait = 0) => {
      if (t.due || Math.abs(t.goal - t.at) > 0.25) return;
      t.due = quarters;
      t.wait = wait;
    };
    const play = () => {
      if (calm()) return;
      parts.forEach((t, i) => push(t, 4, i * LAG));
      run.start();
    };
    let last = -1;
    const move = (e: PointerEvent) => {
      if (calm() || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * el.width;
      const on = x < el.height ? 0 : letters.findIndex((l) => x >= l.x && x < l.x + l.w) + 1 || -1;
      if (on !== last && on >= 0) {
        push(parts[on], on ? 2 : 4);
        run.start();
      }
      last = on;
    };
    const focus = () => link.matches(":focus-visible") && play();

    let gone = false;
    document.fonts.load("600 20px Geist").then(() => {
      if (gone) return;
      fit();
      play();
    }, () => {});
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    link.addEventListener("pointerenter", play);
    link.addEventListener("pointermove", move);
    link.addEventListener("focus", focus);
    return () => {
      gone = true;
      ro.disconnect();
      run.stop();
      link.removeEventListener("pointerenter", play);
      link.removeEventListener("pointermove", move);
      link.removeEventListener("focus", focus);
    };
  }, []);
  return (
    <>
      <span className="sr-only">{NAME}</span>
      <canvas ref={box} className="dg-mark" style={{ aspectRatio: WIDTH }} aria-hidden />
    </>
  );
}
