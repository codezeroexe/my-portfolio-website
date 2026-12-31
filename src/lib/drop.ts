/* The contact page: every letter that is typed gets weight. It falls from above and lands on the ones before it, which shrink
   to make room. The pointer pushes them, a hand can throw them, hurry makes the floor jump. Sending opens the floor. */

import type { Body as Thing, Constraint as Hold, Engine as World } from "matter-js";
import { curve, dice, DONE, INK, RED, WHITE } from "./drawing-kit";

const MOST = 420; // letters at a time
const FULL = 150; // the largest letter, in pixels
const WALL = 200;

export type Colours = { ink: string; second: string };
type Sheet = { c: HTMLCanvasElement; w: number; h: number }; // a drawn letter, w and h at FULL size
type Letter = { char: string; body: Thing; size: number; second: boolean; ghost: boolean };

export async function drop(canvas: HTMLCanvasElement, beside: HTMLElement, ghost: string) {
  const g = canvas.getContext("2d");
  if (!g) return null;
  const { Bodies, Body, Composite, Constraint, Engine, Query, Sleeping } = (await import("matter-js")).default;
  await document.fonts.load(`400 ${FULL}px Nihilum`).catch(() => {});
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const world: World = Engine.create({ enableSleeping: true, positionIterations: 6, velocityIterations: 4 });
  const roll = dice(4);
  const sheets = new Map<string, Sheet>();
  let look: Colours = { ink: INK, second: RED };
  let typed: string[] = []; // what is written, without spaces
  let letters: Letter[] = []; // one for each of `typed`, or the ghosts
  let leaving: Letter[] = []; // on their way out, no longer part of the text
  let queue: { char: string; at: number; ghost: boolean; into: number }[] = [];
  let logo: Thing | null = null;
  let [w, h, left, right, floor, sharp] = [0, 0, 0, 0, 0, 1];
  let [frame, last, rest, t, jolt] = [0, 0, 0, 0, 0];
  let [hurry, door, doorTo, shown, dead] = [0.25, 0, 0, false, false];
  let fixed: Thing[] = [];
  let ground: Thing | null = null;
  const finger = Bodies.circle(-999, -999, 30, { isStatic: true, friction: 0 });
  let grab: Hold | null = null;
  const hand = { x: 0, y: 0, in: false };

  /** Each letter is drawn once for each colour and then only moved about. */
  const sheet = (char: string, colour: string, line: boolean): Sheet => {
    const key = char + colour + line;
    const old = sheets.get(key);
    if (old) return old;
    const c = document.createElement("canvas");
    const q = c.getContext("2d")!;
    const font = `400 ${FULL}px Nihilum, Geist, sans-serif`;
    q.font = font;
    const m = q.measureText(char);
    const [l, r, a, b] = [m.actualBoundingBoxLeft, m.actualBoundingBoxRight, m.actualBoundingBoxAscent, m.actualBoundingBoxDescent];
    const [wide, high] = [Math.max(14, l + r), Math.max(14, a + b)];
    const s = Math.min(1.5, sharp);
    c.width = Math.ceil((wide + 8) * s);
    c.height = Math.ceil((high + 8) * s);
    q.scale(s, s);
    q.font = font;
    if (line) {
      q.strokeStyle = colour;
      q.lineWidth = 2.5;
      q.strokeText(char, l + 4, a + 4);
    } else {
      q.fillStyle = colour;
      q.fillText(char, l + 4, a + 4);
      // a little heavier than in print
      q.strokeStyle = colour;
      q.lineWidth = 5;
      q.strokeText(char, l + 4, a + 4);
    }
    const made = { c, w: wide, h: high };
    sheets.set(key, made);
    return made;
  };

  /** How large letters are when there are `n` of them: together they fill about half of the room. */
  const fit = (n: number) => Math.max(20, Math.min(FULL * 0.92, (right - left) * 0.24, Math.sqrt(((right - left) * floor * 0.66) / Math.max(1, n) / 0.62)));

  const put = (char: string, isGhost: boolean, size: number): Letter => {
    const s = sheet(char, look.ink, isGhost);
    const k = size / FULL;
    const [a, b] = [s.w * k, s.h * k];
    const x = left + a / 2 + 10 + roll() * Math.max(1, right - left - a - 20);
    const body = Bodies.rectangle(x, -b - roll() * 60, a, b, { friction: 0.5, frictionStatic: 0.8, restitution: 0.18, density: 0.001, slop: 0.4, sleepThreshold: 40, angle: (roll() - 0.5) * 1.1 });
    Body.setAngularVelocity(body, (roll() - 0.5) * 0.12);
    Body.setVelocity(body, { x: 0, y: 5 });
    Composite.add(world.world, body);
    return { char, body, size, second: roll() < 0.17, ghost: isGhost };
  };
  const remove = (l: Letter) => {
    // it falls through everything, out of the page
    l.body.collisionFilter = { ...l.body.collisionFilter, mask: 0 };
    Sleeping.set(l.body, false);
    leaving.push(l);
  };
  const wakeAll = () => {
    for (const l of letters) Sleeping.set(l.body, false);
    if (logo) Sleeping.set(logo, false);
  };
  const resize = () => {
    const goal = fit(letters.length + queue.length);
    for (const l of letters) {
      const k = goal / l.size;
      if (Math.abs(k - 1) < 0.02) continue;
      Body.scale(l.body, k, k);
      l.size = goal;
    }
    return goal;
  };

  const room = () => {
    Composite.remove(world.world, fixed);
    if (ground) Composite.remove(world.world, ground);
    const still = { isStatic: true, friction: 0.6 };
    fixed = [Bodies.rectangle(left - WALL / 2, floor / 2, WALL, floor * 6, still), Bodies.rectangle(right + WALL / 2, floor / 2, WALL, floor * 6, still)];
    ground = Bodies.rectangle((left + right) / 2, floor + WALL / 2, right - left + WALL * 2, WALL, still);
    Composite.add(world.world, fixed);
    if (!doorTo) Composite.add(world.world, ground);
  };
  const measure = () => {
    const [a, b] = [canvas.clientWidth, canvas.clientHeight];
    if (!a || !b || (a === w && b === h)) return;
    const before = { left, right, floor };
    [w, h] = [a, b];
    sharp = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(w * sharp);
    canvas.height = Math.round(h * sharp);
    const box = canvas.getBoundingClientRect();
    const words = beside.getBoundingClientRect();
    const wide = words.right - box.left < w * 0.8; // the form stands to the left; on phones it stands below
    left = wide ? words.right - box.left + w * 0.045 : 0;
    right = wide ? w - 48 : w;
    floor = (wide ? Math.min(h, innerHeight) : h) - (wide ? 36 : 4); // always on the first screen, also when the form is longer
    room();
    // everything keeps its place in the room
    if (before.floor)
      for (const { body } of letters) {
        Body.setPosition(body, { x: left + ((body.position.x - before.left) / (before.right - before.left)) * (right - left), y: body.position.y + floor - before.floor });
        Sleeping.set(body, false);
      }
    resize();
    wake();
  };

  const draw = () => {
    g.setTransform(sharp, 0, 0, sharp, 0, 0);
    g.clearRect(0, 0, w, h);
    for (const l of [...leaving, ...letters]) {
      const s = sheet(l.char, l.second && !l.ghost ? look.second : look.ink, l.ghost);
      const k = l.size / FULL;
      const [c, n] = [Math.cos(l.body.angle) * sharp, Math.sin(l.body.angle) * sharp];
      g.setTransform(c, n, -n, c, l.body.position.x * sharp, l.body.position.y * sharp);
      g.globalAlpha = l.ghost ? 0.55 : 1;
      g.drawImage(s.c, (-s.w / 2 - 4) * k, (-s.h / 2 - 4) * k, (s.w + 8) * k, (s.h + 8) * k);
    }
    g.globalAlpha = 1;
    if (logo) {
      const k = logo.plugin.size as number;
      g.setTransform(sharp, 0, 0, sharp, 0, 0);
      g.translate(logo.position.x, logo.position.y);
      g.rotate(logo.angle);
      g.scale(k, k);
      g.translate(-102, -102);
      g.fillStyle = look.second;
      g.fill(curve(DONE));
    }
    // the floor: two halves that open downwards
    g.setTransform(sharp, 0, 0, sharp, 0, 0);
    g.strokeStyle = look.ink;
    g.lineWidth = 3;
    const half = (right - left) / 2;
    const open = door * 1.45;
    g.beginPath();
    g.moveTo(left, floor + 1.5);
    g.lineTo(left + half * Math.cos(open), floor + 1.5 + half * Math.sin(open));
    g.moveTo(right, floor + 1.5);
    g.lineTo(right - half * Math.cos(open), floor + 1.5 + half * Math.sin(open));
    g.stroke();
  };

  const step = () => {
    t += 1 / 60;
    if (queue.length && queue[0].at <= t) {
      const size = resize();
      for (let n = 0; n < 3 && queue.length && queue[0].at <= t; n++) {
        const q = queue.shift()!;
        const l = put(q.char, q.ghost, size);
        letters.splice(Math.min(q.into, letters.length), 0, l);
      }
    }
    world.gravity.y = 0.75 + hurry * 0.9;
    // in a hurry the floor cannot keep still
    if (hurry > 0.6 && !doorTo && t > jolt) {
      jolt = t + (hurry > 0.9 ? 0.5 : 1.5);
      for (const { body } of letters) {
        if (body.position.y < floor * 0.25 || roll() < 0.35) continue;
        Sleeping.set(body, false);
        Body.setVelocity(body, { x: body.velocity.x + (roll() - 0.5) * 3, y: body.velocity.y - (hurry > 0.9 ? 7 : 4) * (0.5 + roll()) });
      }
    }
    door += (doorTo - door) * 0.16;
    if (Math.abs(doorTo - door) < 0.002) door = doorTo;
    if (hand.in && !grab) {
      const [dx, dy] = [hand.x - finger.position.x, hand.y - finger.position.y];
      if (Math.abs(dx) + Math.abs(dy) > 0.5) {
        for (const l of Query.region(letters.map((l) => l.body), { min: { x: hand.x - 80, y: hand.y - 80 }, max: { x: hand.x + 80, y: hand.y + 80 } })) Sleeping.set(l, false);
        const far = Math.hypot(dx, dy) > 260;
        Body.setVelocity(finger, far ? { x: 0, y: 0 } : { x: Math.max(-14, Math.min(14, dx)), y: Math.max(-14, Math.min(14, dy)) });
        Body.setPosition(finger, { x: hand.x, y: hand.y });
      }
    }
    Engine.update(world, 1000 / 60);
    leaving = leaving.filter((l) => l.body.position.y < h + 200 || (Composite.remove(world.world, l.body), false));
    if (doorTo) letters = letters.filter((l) => l.body.position.y < h + 200 || (Composite.remove(world.world, l.body), false));
    // one that was squeezed out of the room comes back in from above
    else for (const { body } of letters) if (body.position.y > floor + 60 || body.position.x < left - 60 || body.position.x > right + 60) Body.setPosition(body, { x: (left + right) / 2, y: -80 });
  };
  const busy = () => queue.length > 0 || leaving.length > 0 || door !== doorTo || (doorTo > 0 && letters.length > 0) || (hurry > 0.6 && letters.length > 0) || !!grab || letters.some((l) => !l.body.isSleeping) || (!!logo && !logo.isSleeping);

  const run = (now: number) => {
    rest = Math.min(rest + (now - last) / 1000, 0.05);
    last = now;
    for (; rest >= 1 / 60; rest -= 1 / 60) step();
    draw();
    frame = shown && !dead && busy() ? requestAnimationFrame(run) : 0;
  };
  const wake = () => {
    if (frame || dead || !w) return;
    if (calm.matches) {
      // no movement: only how it ends up
      const k = hurry;
      hurry = Math.min(hurry, 0.5);
      for (let i = 0; i < 400 && busy(); i++) step();
      hurry = k;
      return draw();
    }
    if (!shown) return;
    last = performance.now();
    frame = requestAnimationFrame(run);
  };

  const add = (chars: string[], into: number, isGhost: boolean) => {
    const every = Math.min(0.05, 1.4 / chars.length); // pasted text rains, typed text drops
    const from = Math.max(t, queue.at(-1)?.at ?? 0);
    chars.forEach((char, i) => queue.push({ char, at: from + i * every, ghost: isGhost, into: into + i }));
  };
  const haunt = () => add([...ghost.replace(/\s/g, "")], 0, true);
  const clear = () => {
    letters.forEach(remove);
    letters = [];
    queue = [];
  };

  const ends = new AbortController();
  const until = { signal: ends.signal };
  const host = canvas.parentElement!;
  const spot = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    [hand.x, hand.y] = [e.clientX - box.left, e.clientY - box.top];
    hand.in = hand.x > left && hand.x < right && hand.y < floor;
  };
  host.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    spot(e);
    if (grab) grab.pointA = { x: hand.x, y: Math.min(hand.y, floor - 10) };
    if (!hand.in && !grab) Body.setPosition(finger, { x: -999, y: -999 });
    host.style.cursor = grab ? "grabbing" : hand.in && Query.point(letters.map((l) => l.body), hand).length ? "grab" : "";
    if (hand.in || grab) wake();
  }, until);
  host.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") return;
    spot(e);
    const all = letters.map((l) => l.body);
    const hit = hand.in ? Query.point(logo ? [...all, logo] : all, hand)[0] : undefined;
    if (!hit) return;
    e.preventDefault();
    Sleeping.set(hit, false);
    Body.setPosition(finger, { x: -999, y: -999 });
    grab = Constraint.create({ pointA: { x: hand.x, y: hand.y }, bodyB: hit, pointB: { x: hand.x - hit.position.x, y: hand.y - hit.position.y }, length: 0.01, stiffness: 0.12, damping: 0.1 });
    Composite.add(world.world, grab);
    wake();
  }, until);
  const let_go = () => {
    if (grab) Composite.remove(world.world, grab);
    grab = null;
  };
  addEventListener("pointerup", let_go, until);
  addEventListener("pointercancel", let_go, until);
  host.addEventListener("pointerleave", () => {
    hand.in = false;
    Body.setPosition(finger, { x: -999, y: -999 });
  }, until);
  calm.addEventListener("change", wake, until);
  Composite.add(world.world, finger);

  const size = new ResizeObserver(measure);
  size.observe(canvas);
  const seen = new IntersectionObserver(([e]) => {
    shown = e.isIntersecting;
    if (shown) wake();
  });
  measure();
  seen.observe(canvas);
  haunt();

  return {
    say(text: string) {
      const next = [...text.replace(/\s/g, "")].slice(0, MOST);
      if (!next.length && !typed.length) return;
      if (!typed.length) clear(); // the ghosts make way
      if (queue.length && typed.length) {
        // what has not fallen yet falls now, so that both lists match again
        const s = resize();
        for (const q of queue) letters.splice(Math.min(q.into, letters.length), 0, put(q.char, q.ghost, s));
        queue = [];
      }
      let a = 0;
      while (a < next.length && next[a] === typed[a]) a++;
      let b = 0;
      while (b < next.length - a && b < typed.length - a && next[next.length - 1 - b] === typed[typed.length - 1 - b]) b++;
      letters.splice(a, typed.length - a - b).forEach(remove);
      if (next.length - a - b > 0) add(next.slice(a, next.length - b), a, false);
      typed = next;
      wakeAll();
      if (!next.length) haunt();
      wake();
    },
    look(next: Colours) {
      look = next;
      if (w) draw();
    },
    /** 0 for no hurry, 1 for yesterday */
    hurry(k: number) {
      hurry = k;
      wakeAll();
      wake();
    },
    /** Opens the floor under everything, or closes it again. */
    open(to: boolean) {
      if (to === !!doorTo) return;
      doorTo = to ? 1 : 0;
      if (ground) (to ? Composite.remove : Composite.add)(world.world, ground);
      wakeAll();
      if (to) queue = [];
      wake();
    },
    /** Something went wrong: the words come back. */
    back() {
      clear();
      if (typed.length) add(typed, 0, false);
      else haunt();
      wake();
    },
    /** It was sent: only the mark is left. `false` takes it away and starts again. */
    done(yes: boolean) {
      if (logo) Composite.remove(world.world, logo);
      logo = null;
      if (yes) {
        clear();
        typed = [];
        const k = ((right - left) * 0.42) / 220;
        logo = Bodies.rectangle((left + right) / 2, -160, 205 * k, 116 * k, { friction: 0.6, restitution: 0.3, angle: 0.35, sleepThreshold: 40, plugin: { size: k } });
        Composite.add(world.world, logo);
      } else haunt();
      wake();
    },
    stop() {
      dead = true;
      ends.abort();
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      Composite.clear(world.world, false);
      Engine.clear(world);
      host.style.cursor = "";
    },
  };
}

export const LOOKS: Record<string, Colours> = {
  website: { ink: INK, second: WHITE },
  app: { ink: WHITE, second: RED },
  ai: { ink: WHITE, second: INK },
  other: { ink: INK, second: RED },
};
