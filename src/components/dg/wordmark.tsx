"use client";

import { useEffect, useRef } from "react";
import { NAME } from "@/lib/site";
import { calm, INK, pool, RED, threshold, ticker } from "./grain";
import { drawSign } from "./sign";

// in heights of the mark
const TYPE = 0.84, TRACK = -0.045, GAP = 0.24, WIDTH = 2.94;
const FULL = Math.PI * 2, HOP = 4.4; // how hard a letter is thrown, in heights a second

/**
 * The slashed zero and the name, both thinning into grain. The pointer whips
 * the stroke round, which overshoots and swings back. The gust from it runs
 * through the name: each letter is thrown up, blown to red grain and lands
 * again. While the pointer stays, red follows it over the letters, the grain
 * at their foot laps like water, and a quick move throws them once more. The
 * sign itself stays white.
 */
export function Wordmark() {
  const box = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current, link = el?.closest("a");
    if (!el || !link) return;
    const ctx = el.getContext("2d")!;
    const layer = document.createElement("canvas"), c = layer.getContext("2d")!;
    const word = document.createElement("canvas"), k = word.getContext("2d")!;
    const spot = pool();
    const letters = [...NAME].map(() => ({ x: 0, w: 0, y: 0, v: 0 }));
    let cell = 2, time = 0, over = false;
    let turn = 0, spin = 0, goal = 0; // of the stroke
    let gust = 9, way = 1, swell = 0; // where the gust is (0 to 1 is the name), its direction, how much the grain laps

    const throwLetter = (l: (typeof letters)[number], by: number) => {
      if (l.y > -0.05) l.v = Math.min(l.v, -by);
    };
    const step = (dt: number) => {
      time += dt;
      spin += ((goal - turn) * 62 - spin * 8.5) * dt;
      turn += spin * dt;
      const before = gust;
      gust = Math.min(9, gust + dt * 1.9);
      let busy = Math.abs(goal - turn) > 0.004 || Math.abs(spin) > 0.02 || gust < 1.6;
      letters.forEach((l, i) => {
        const at = (i + 0.5) / letters.length, meets = way > 0 ? at : 1 - at;
        if (before < meets && gust >= meets) throwLetter(l, HOP);
        l.v += (-l.y * 420 - l.v * 15) * dt;
        l.y += l.v * dt;
        busy ||= Math.abs(l.y) > 0.004 || Math.abs(l.v) > 0.05;
      });
      swell += ((over ? 1 : 0) - swell) * (1 - Math.exp(-dt * 5));
      const moved = spot.step(dt);
      return busy || moved || over || swell > 0.01;
    };

    const draw = (dt: number) => {
      const w = el.width, h = el.height;
      if (!h) return false;
      // short steps, so that the springs hold on a slow screen
      let busy = false;
      for (let left = dt; left > 0; left -= 1 / 120) busy = step(Math.min(left, 1 / 120));
      if (!busy) {
        turn = goal = spin = swell = 0;
        letters.forEach((l) => (l.y = l.v = 0));
      }
      ctx.clearRect(0, 0, w, h);
      drawSign(ctx, 0, 0, h, turn, cell);

      const size = h * TYPE, foot = h * 0.81, left = h * (1 + GAP);
      layer.width = word.width = w;
      layer.height = word.height = h;
      k.font = `600 ${size}px Geist, system-ui, sans-serif`;
      let x0 = left;
      letters.forEach((l, i) => {
        l.x = x0;
        l.w = k.measureText(NAME[i]).width;
        k.fillText(NAME[i], x0, foot + l.y * h);
        x0 += l.w + size * TRACK;
      });

      const cols = Math.ceil(w / cell), rows = Math.ceil(h / cell), from = Math.floor(left / cell) - 2;
      const wide = w - left;
      for (let x = from; x < cols; x++) {
        const u = (x * cell - left) / wide, s = way > 0 ? u : 1 - u;
        // behind its front the gust leaves red, then nothing much, then the letter again
        const d = gust - s, blown = d > 0 && d < 0.75 ? Math.sin((d / 0.75) * Math.PI) : 0;
        const lap = swell * (0.2 * Math.sin(u * 7 - time * 4.6) + 0.12 * Math.sin(u * 15 + time * 3.1));
        for (let y = 0; y < rows; y++) {
          const t = threshold(x, y), v = (foot - y * cell) / (size * 0.71);
          if (0.36 + 1.5 * v + lap - blown * 1.05 * (1.15 - 0.5 * v) < t) continue;
          c.fillStyle = blown * 1.5 > t || spot.light(x, y) > t ? RED : INK;
          c.fillRect(x * cell, y * cell, cell, cell);
        }
      }
      // cut to the letters
      c.globalCompositeOperation = "destination-in";
      c.drawImage(word, 0, 0);
      c.globalCompositeOperation = "source-over";
      ctx.drawImage(layer, 0, 0);
      return busy;
    };

    const run = ticker(draw);
    const fit = () => {
      const dpr = Math.min(3, devicePixelRatio || 1);
      el.width = Math.round(el.clientWidth * dpr);
      el.height = Math.round(el.clientHeight * dpr);
      cell = Math.max(1, Math.round(1.1 * dpr));
      spot.soft((el.height / cell) * 0.35);
      draw(0);
    };
    const play = (dir = 1) => {
      if (calm()) return;
      if (gust > 1) {
        way = dir;
        gust = -0.12;
        goal += FULL * dir;
      }
      run.start();
    };

    let lastX = 0, lastAt = 0;
    const cellOf = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * (el.width / cell), ((e.clientY - r.top) / r.height) * (el.height / cell)] as const;
    };
    const enter = (e: PointerEvent) => {
      if (calm()) return;
      const r = el.getBoundingClientRect();
      over = e.pointerType === "mouse";
      lastX = e.clientX;
      lastAt = e.timeStamp;
      play(e.clientX > r.left + r.width / 2 ? -1 : 1);
    };
    const move = (e: PointerEvent) => {
      if (calm() || e.pointerType !== "mouse") return;
      const [x, y] = cellOf(e);
      spot.aim(x, y, (el.height / cell) * 0.62);
      const speed = (e.clientX - lastX) / Math.max(8, e.timeStamp - lastAt); // css px a millisecond
      lastX = e.clientX;
      lastAt = e.timeStamp;
      spin += Math.max(-3, Math.min(3, speed * 2.4));
      if (gust > 1 && Math.abs(speed) > 0.35)
        for (const l of letters) if (x * cell > l.x && x * cell < l.x + l.w) throwLetter(l, Math.min(HOP, Math.abs(speed) * 2.6));
      run.start();
    };
    const leave = () => {
      over = false;
      spot.close();
    };
    const press = () => {
      if (calm()) return;
      spin += 14 * way;
      letters.forEach((l) => throwLetter(l, HOP * 0.8));
      run.start();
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
    link.addEventListener("pointerenter", enter);
    link.addEventListener("pointermove", move);
    link.addEventListener("pointerleave", leave);
    link.addEventListener("pointerdown", press);
    link.addEventListener("focus", focus);
    return () => {
      gone = true;
      ro.disconnect();
      run.stop();
      link.removeEventListener("pointerenter", enter);
      link.removeEventListener("pointermove", move);
      link.removeEventListener("pointerleave", leave);
      link.removeEventListener("pointerdown", press);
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
