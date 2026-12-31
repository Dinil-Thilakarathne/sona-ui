/**
 * Renders /studio/film to video, one exact frame at a time.
 *
 * The page's clock is replaced, so real components can run in slow motion, and
 * every frame averages several moments across a 180 degree shutter, which gives
 * true motion blur.
 *
 * Usage, with the site running:
 *   bun run film -- --url http://localhost:3000/studio/film
 *   bun run film -- --stills 1.5,4.4   # PNGs only
 *   bun run film -- --scale 2          # 4K master
 *   bun run film -- --film journey --url .../studio/film/journey
 *   bun run film -- --seconds 10 --url <page>   # one silent test scene
 *   bun run film -- --parts 3,7        # only these parts, left unjoined
 *   bun run film -- --workers 2        # fewer browsers at once
 */

import { spawn } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import { type Browser, chromium } from "playwright";
import {
  isFast,
  JOURNEY_DURATION,
  JOURNEY_SPLITS,
} from "../src/studio/film/path";
import {
  componentClock,
  FILM_DURATION,
  FILM_FPS,
  SPLITS,
} from "../src/studio/film/timeline";
import { renderSound } from "./film-sound";
import { renderJourneySound } from "./journey-sound";

interface FilmWindow {
  __sonaFilm?: { ready: boolean; seek(time: number): void };
  __filmClock: { freeze(): void; step(ms: number): void };
}

const value = (name: string) => {
  const index = process.argv.indexOf(`--${name}`);
  return index === -1 ? undefined : process.argv[index + 1];
};

const url = value("url") ?? "http://localhost:3000/studio/film";
const outDir = path.resolve(value("out") ?? "local/film");
const scale = Number(value("scale") ?? 1);
// The journey moves much faster, so its flights get three times the samples.
const FAST = 3;
const samples =
  Number(value("samples") ?? 4) * (value("film") === "journey" ? FAST : 1);
const workers = Number(value("workers") ?? 4);
const stills = value("stills")?.split(",").map(Number);
// Renders another scene of this length on its own: no sound, no slow motion.
const seconds = value("seconds") ? Number(value("seconds")) : undefined;
const journey = value("film") === "journey";
const only = value("parts")?.split(",").map(Number);
const SHUTTER = 0.5;
// At 4K a PNG takes twice as long, and the difference does not survive H.264.
const CAPTURE =
  scale > 1 && !stills
    ? ({ format: "jpeg", quality: 98 } as const)
    : ({ format: "png" } as const);

/** Runs in the page before any other script. Real time until `freeze`. */
function installClock() {
  const realNow = performance.now.bind(performance);
  const realFrame = window.requestAnimationFrame.bind(window);
  let queue = new Map<number, FrameRequestCallback>();
  let id = 0;
  let origin = 0;
  let now: number | undefined;

  const flush = (timestamp: number) => {
    const callbacks = queue;
    queue = new Map();
    for (const callback of callbacks.values()) callback(timestamp);
  };

  performance.now = () => now ?? realNow();
  window.requestAnimationFrame = (callback) => {
    id += 1;
    queue.set(id, callback);
    if (now === undefined && queue.size === 1) {
      realFrame((timestamp) => {
        if (now === undefined) flush(timestamp);
      });
    }
    return id;
  };
  window.cancelAnimationFrame = (handle) => {
    queue.delete(handle);
  };

  // Longer timers belong to components, so they follow the clock too. Short ones
  // stay real, which keeps React and Next working while the film is paused.
  const realTimeout = window.setTimeout.bind(window);
  const realClear = window.clearTimeout.bind(window);
  const timers = new Map<number, { due: number; run: () => void }>();
  let timerId = 1e9;
  window.setTimeout = ((
    handler: TimerHandler,
    delay = 0,
    ...args: unknown[]
  ) => {
    if (now === undefined || delay < 100 || typeof handler !== "function") {
      return realTimeout(handler, delay, ...args);
    }
    timerId += 1;
    timers.set(timerId, { due: now + delay, run: () => handler(...args) });
    return timerId;
  }) as typeof window.setTimeout;
  window.clearTimeout = (handle) => {
    if (!timers.delete(Number(handle))) realClear(handle);
  };
  const runTimers = (time: number) => {
    for (const [handle, { due, run }] of timers) {
      if (due > time) continue;
      timers.delete(handle);
      run();
    }
  };

  // CSS transitions and Web Animations run on the browser's own timeline, so
  // they are paused and moved by hand.
  const started = new WeakMap<Animation, number>();
  const moveAnimations = (time: number) => {
    for (const animation of document.getAnimations()) {
      let start = started.get(animation);
      if (start === undefined) {
        start = time;
        started.set(animation, start);
        animation.pause();
      }
      const end = Number(animation.effect?.getComputedTiming().endTime ?? 0);
      if (time - start >= end) animation.finish();
      else animation.currentTime = time - start;
    }
  };

  (window as unknown as FilmWindow).__filmClock = {
    freeze() {
      origin = realNow();
      now = origin;
    },
    step(ms) {
      now = origin + ms;
      runTimers(now);
      flush(now);
      moveAnimations(now);
    },
  };
}

async function openFilm(browser: Browser) {
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: scale,
    colorScheme: "dark",
    reducedMotion: "no-preference",
  });
  // Nothing leaves the machine: analytics and embeds are not needed here.
  const { origin } = new URL(url);
  await context.route(
    (target) => target.protocol.startsWith("http") && target.origin !== origin,
    (route) => route.abort(),
  );
  const page = await context.newPage();
  page.on("pageerror", (error) => console.warn(`page error: ${error.message}`));
  await page.addInitScript(installClock);
  await page.goto(url, { waitUntil: "load", timeout: 120_000 });
  await page.addStyleTag({
    content: `
      nextjs-portal { display: none !important; }
      html, body {
        overflow: hidden !important;
        scrollbar-gutter: auto !important;
        background: #000 !important;
      }
    `,
  });
  await page.waitForFunction(
    () => (window as unknown as FilmWindow).__sonaFilm?.ready,
    null,
    { timeout: 120_000 },
  );
  const cdp = await context.newCDPSession(page);
  await page.evaluate(() =>
    (window as unknown as FilmWindow).__filmClock.freeze(),
  );

  return {
    seek: (time: number) =>
      page.evaluate(
        ([film, component]) => {
          const target = window as unknown as FilmWindow;
          target.__sonaFilm?.seek(film);
          target.__filmClock.step(component);
        },
        [time, (seconds || journey ? time : componentClock(time)) * 1000],
      ),
    async capture() {
      const { data } = await cdp.send("Page.captureScreenshot", {
        ...CAPTURE,
        // Without a clip, the screenshot ignores the device scale.
        clip: { x: 0, y: 0, width: 1920, height: 1080, scale },
        optimizeForSpeed: true,
      });
      return Buffer.from(data, "base64");
    },
    close: () => context.close(),
  };
}

const LENGTH = seconds ?? (journey ? JOURNEY_DURATION : FILM_DURATION);
const CUTS = seconds
  ? [{ at: 0, warmup: 0 }]
  : journey
    ? JOURNEY_SPLITS
    : SPLITS;
const PARTS = CUTS.map(({ at, warmup }, index) => ({
  index,
  first: Math.round(at * FILM_FPS),
  end: Math.round((CUTS[index + 1]?.at ?? LENGTH) * FILM_FPS),
  warmup: Math.round(warmup * FILM_FPS),
}));
type Part = (typeof PARTS)[number];

async function renderStills(browser: Browser, part: Part, wanted: number[]) {
  const film = await openFilm(browser);
  for (let frame = part.warmup; frame <= Math.max(...wanted); frame += 1) {
    await film.seek(frame / FILM_FPS);
    if (!wanted.includes(frame)) continue;
    const name = (frame / FILM_FPS).toFixed(2).padStart(5, "0");
    await writeFile(
      path.join(outDir, `still-${name}.png`),
      await film.capture(),
    );
  }
  await film.close();
}

async function renderPart(browser: Browser, part: Part) {
  const file = path.join(outDir, `part-${part.index}.mp4`);
  const film = await openFilm(browser);
  const encoder = encode(file);
  for (let frame = part.warmup; frame < part.end; frame += 1) {
    // Calm frames are photographed less often, and each picture counts for more.
    const repeat = journey && !isFast(frame / FILM_FPS) ? FAST : 1;
    for (let sample = 0; sample < samples; sample += repeat) {
      await film.seek((frame + (sample / samples) * SHUTTER) / FILM_FPS);
      if (frame < part.first) break;
      const picture = await film.capture();
      for (let i = 0; i < repeat; i += 1) await encoder.write(picture);
    }
  }
  await encoder.finish();
  await film.close();
  console.log(`part ${part.index + 1}/${PARTS.length} done`);
  return file;
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch({
    args: [
      "--use-angle=metal",
      "--enable-gpu",
      "--ignore-gpu-blocklist",
      "--disable-lcd-text",
      "--hide-scrollbars",
      "--force-color-profile=srgb",
    ],
  });

  try {
    if (stills) {
      const frames = stills.map((time) => Math.round(time * FILM_FPS));
      await pool(PARTS, async (part) => {
        const wanted = frames.filter((f) => f >= part.first && f < part.end);
        if (wanted.length) await renderStills(browser, part, wanted);
      });
      return;
    }

    const files: string[] = [];
    // Longest first, so no long part is left running alone at the end.
    const queue = PARTS.filter(
      ({ index }) => only?.includes(index) ?? true,
    ).sort((a, b) => b.end - b.first - (a.end - a.first));
    await pool(queue, async (part) => {
      files[part.index] = await renderPart(browser, part);
    });

    if (only || seconds) return;

    const sound = path.join(outDir, "sound.wav");
    const list = path.join(outDir, "parts.txt");
    const output = path.join(
      outDir,
      `sona-${journey ? "journey" : "film"}${scale > 1 ? "-4k" : "-preview"}.mp4`,
    );
    await writeFile(sound, journey ? renderJourneySound() : renderSound());
    await writeFile(list, files.map((file) => `file '${file}'\n`).join(""));
    await ffmpeg([
      "-f",
      "concat",
      "-safe",
      "0",
      "-i",
      list,
      "-i",
      sound,
      "-c:v",
      "copy",
      "-c:a",
      "aac",
      "-b:a",
      "256k",
      "-movflags",
      "+faststart",
      output,
    ]).done;
    for (const file of [...files, list]) await rm(file);
    console.log(output);
  } finally {
    await browser.close();
  }
}

/** Runs `task` over `items`, a few at a time. */
async function pool<T>(items: readonly T[], task: (item: T) => Promise<void>) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: workers }, async () => {
      for (let item = queue.shift(); item; item = queue.shift()) {
        await task(item);
      }
    }),
  );
}

function ffmpeg(args: string[]) {
  const child = spawn("ffmpeg", ["-y", "-loglevel", "error", ...args], {
    stdio: ["pipe", "inherit", "inherit"],
  });
  const done = new Promise<void>((resolve, reject) => {
    child.on("error", reject);
    child.on("close", (code) =>
      code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`)),
    );
  });
  // Handled by whoever awaits it; this only avoids an unhandled rejection.
  done.catch(() => undefined);
  child.stdin.on("error", () => undefined);
  return { child, done };
}

function encode(output: string) {
  const { child, done } = ffmpeg([
    "-f",
    "image2pipe",
    "-c:v",
    CAPTURE.format === "png" ? "png" : "mjpeg",
    "-framerate",
    String(FILM_FPS * samples),
    "-i",
    "pipe:0",
    "-vf",
    [
      `tmix=frames=${samples}`,
      // Keep the last mix of each group: the one covering a whole shutter.
      `select='eq(mod(n,${samples}),${samples - 1})'`,
      `setpts=N/(${FILM_FPS}*TB)`,
      // Fine noise stops the dark gradients from banding.
      `noise=alls=${scale > 1 ? 3 : 4}:allf=t`,
      CAPTURE.format === "png"
        ? "scale=out_color_matrix=bt709:out_range=tv"
        : "scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv",
      "format=yuv420p",
    ].join(","),
    "-r",
    String(FILM_FPS),
    "-c:v",
    "libx264",
    "-preset",
    "medium",
    "-crf",
    scale > 1 ? "18" : "15",
    "-colorspace",
    "bt709",
    "-color_primaries",
    "bt709",
    "-color_trc",
    "bt709",
    output,
  ]);

  return {
    async write(frame: Buffer) {
      if (child.exitCode !== null) await done;
      if (child.stdin.write(frame)) return;
      await Promise.race([
        new Promise((resolve) => child.stdin.once("drain", resolve)),
        done,
      ]);
    },
    finish() {
      child.stdin.end();
      return done;
    },
  };
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
