/* The show reel, film 5. Ported from the snippet that came with it: four shapes of the same film, the lightest file the
   device plays smoothly, silent until asked, and the music as a file of its own that follows the picture.
   Added for this site: the music fades with scrolling, and `took` hands the running film to the fade below it. */

export const SHAPES = [
  ["ultra", "(min-aspect-ratio: 41/20)"],
  ["laptop", "(min-aspect-ratio: 7/5)"],
  ["tablet", "(min-aspect-ratio: 3/5)"],
  ["phone", "all"],
] as const;
type Shape = (typeof SHAPES)[number][0];

const PATH = "/reel/";
const LENGTH = 2016 / 60; // seconds of picture
const PAD = 1; // seconds of extra music before and after the loop in sound.m4a
const SIZE: Record<Shape, [number, number]> = { ultra: [2560, 1080], laptop: [2560, 1664], tablet: [1080, 1440], phone: [1080, 2340] };
const CODECS = [
  ["hevc", 'video/mp4; codecs="hvc1.2.4.L153.B0"'],
  ["h264", 'video/mp4; codecs="avc1.640034"'],
] as const;

type Tell = { playing: (on: boolean) => void; sound: (on: boolean) => void; took: (film: HTMLVideoElement) => void };

export function reel(root: HTMLElement, tell: Tell) {
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
  const ends = new AbortController();
  const until = { signal: ends.signal };
  let now: HTMLVideoElement | null = null;
  let next: HTMLVideoElement | null = null;
  let wanted = !(still.matches || saving);
  let seen = 0; // how much of the film is on screen, from 0 to 1
  let codec = "";

  const want = (on: boolean) => {
    wanted = on;
    tell.playing(on);
  };
  const shape = () => SHAPES.find(([, q]) => matchMedia(q).matches)![0];
  const grain = () => root.parentElement?.style.setProperty("--grain", `${512 / (devicePixelRatio || 1)}px`); // one grain is one pixel of the screen

  async function pick() {
    const [width, height] = SIZE[shape()];
    const probe = document.createElement("video");
    const ok: { name: string; smooth: boolean; cheap: boolean }[] = [];
    for (const [name, contentType] of CODECS) {
      if (!probe.canPlayType(contentType)) continue;
      const guess = name === "h264";
      let q = { supported: true, smooth: guess, powerEfficient: guess };
      try {
        q = await navigator.mediaCapabilities.decodingInfo({ type: "file", video: { contentType, width, height, bitrate: 5e6, framerate: 60 } });
      } catch {}
      if (q.supported) ok.push({ name, smooth: q.smooth, cheap: q.powerEfficient });
    }
    return (ok.find((o) => o.cheap && o.smooth) ?? ok.find((o) => o.smooth) ?? ok.at(-1))?.name ?? "h264";
  }

  const drop = (v: HTMLVideoElement) => {
    v.pause();
    v.removeAttribute("src");
    v.load();
    v.remove();
  };

  /* another shape is loaded beside the running one, at the same moment of the film, and takes over when it plays */
  async function load() {
    const name = shape();
    if ((next ?? now)?.dataset.shape === name) return;
    if (next) drop(next);
    next = null;
    if (now?.dataset.shape === name) return;
    codec ||= await pick();
    if (ends.signal.aborted || name !== shape() || (next ?? now)?.dataset.shape === name) return;
    const v = document.createElement("video");
    next = v;
    v.muted = v.defaultMuted = v.loop = v.playsInline = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("aria-hidden", "true");
    v.preload = "auto";
    v.tabIndex = -1;
    v.disablePictureInPicture = true;
    v.dataset.shape = name;
    const play = () =>
      v.play().catch((why) => {
        if (why.name === "NotAllowedError" && !now) want(false); // as in low power mode: the first picture stays, the button plays
      });
    const take = () => {
      if (v !== next) return;
      const old = now;
      now = v;
      next = null;
      v.classList.add("on");
      if (!wanted || !seen || document.hidden) v.pause();
      if (old) setTimeout(drop, 260, old);
      tell.took(v);
      sync();
    };
    v.addEventListener("error", () => {
      if (codec === "h264" || !v.isConnected) return;
      codec = "h264";
      v.src = `${PATH}one-${name}-h264.mp4`;
      play();
    }, until);
    v.addEventListener("loadedmetadata", () => {
      if (now) v.currentTime = (now.currentTime + (now.paused ? 0 : 0.15)) % LENGTH;
    }, { once: true, ...until });
    v.addEventListener("playing", () => {
      v.requestVideoFrameCallback?.(take);
      setTimeout(take, 120); // WebKit gives no frame callback to a picture that is still see-through
    }, { once: true, ...until });
    v.src = `${PATH}one-${name}-${codec}.mp4`;
    root.prepend(v);
    root.prepend(root.querySelector("picture")!);
    play();
  }

  /* the music is fetched on the first press, loops to the sample and follows the picture */
  let ctx: AudioContext | null = null;
  let level: GainNode | null = null; // follows the scrolling
  let music: AudioBuffer | null = null;
  let coming: Promise<AudioBuffer> | null = null; // fetched once, however often the button is pressed
  let source: AudioBufferSourceNode | null = null;
  let gain: GainNode | null = null;
  let from = 0;
  let sound = false;
  const lag = () => ctx!.outputLatency || ctx!.baseLatency || 0;
  const place = () => (((ctx!.currentTime - from) % LENGTH) + LENGTH) % LENGTH;
  function hush(fade: number) {
    if (!source || !ctx) return;
    gain!.gain.cancelScheduledValues(ctx.currentTime);
    gain!.gain.setTargetAtTime(0, ctx.currentTime, fade);
    source.stop(ctx.currentTime + fade * 6);
    source = null;
  }
  function begin(rise: number) {
    const at = (now!.currentTime + lag()) % LENGTH;
    source = ctx!.createBufferSource();
    source.buffer = music;
    source.loop = true;
    source.loopStart = PAD;
    source.loopEnd = PAD + LENGTH;
    gain = ctx!.createGain();
    gain.gain.setValueAtTime(0, ctx!.currentTime);
    gain.gain.setTargetAtTime(1, ctx!.currentTime, rise);
    source.connect(gain).connect(level!);
    source.start(0, PAD + at);
    from = ctx!.currentTime - at;
  }
  function sync() {
    if (!ctx || !music) return;
    level!.gain.setTargetAtTime(seen * seen, ctx.currentTime, 0.3);
    if (!sound || !now || now.paused || document.hidden) return hush(0.12);
    if (!source) return begin(0.4);
    let off = now.currentTime + lag() - place();
    off -= Math.round(off / LENGTH) * LENGTH;
    if (Math.abs(off) > 0.08) {
      hush(0.02);
      begin(0.03);
    }
  }

  function run() {
    if (wanted && seen > 0 && !document.hidden) {
      load();
      now?.play().catch(() => {});
    } else now?.pause();
    sync();
  }

  grain();
  tell.playing(wanted);
  const beat = setInterval(sync, 1000);
  addEventListener("resize", grain, until);
  document.addEventListener("visibilitychange", run, until);
  still.addEventListener("change", () => {
    want(!still.matches);
    run();
  }, until);
  for (const [, q] of SHAPES) if (q !== "all") matchMedia(q).addEventListener("change", () => void ((wanted || now) && load()), until);
  const eye = new IntersectionObserver((all) => {
    const was = seen;
    seen = all[all.length - 1].intersectionRatio;
    if (seen > 0 !== was > 0) run();
    else sync();
  }, { threshold: Array.from({ length: 41 }, (_, i) => i / 40) });
  eye.observe(root);

  return {
    play() {
      want(!wanted);
      run();
    },
    async sound() {
      sound = !sound;
      tell.sound(sound);
      if (sound) {
        if (!ctx) {
          ctx = new AudioContext();
          level = ctx.createGain();
          level.connect(ctx.destination);
        }
        ctx.resume();
        if (!wanted) {
          want(true);
          run();
        }
        try {
          const c = ctx;
          coming ??= fetch(`${PATH}sound.m4a`).then((r) => r.arrayBuffer()).then((b) => c.decodeAudioData(b));
          music = await coming;
        } catch {
          coming = null;
          sound = false;
          tell.sound(false);
        }
      }
      if (!ends.signal.aborted) sync();
    },
    stop() {
      ends.abort();
      clearInterval(beat);
      eye.disconnect();
      if (next) drop(next);
      if (now) drop(now);
      next = now = null;
      ctx?.close();
      ctx = null;
    },
  };
}
