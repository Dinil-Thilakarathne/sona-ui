/**
 * Frame-accurate renderer for the Sona UI hero reel.
 *
 * This is not a screen recording. The page's clock is replaced with Chrome's
 * virtual time, which freezes `requestAnimationFrame`, `performance.now`,
 * timers *and* the document timeline that CSS transitions and Web Animations
 * run on. The renderer then advances that clock in exact 1/60s steps and
 * photographs each one.
 *
 * The consequences are the whole reason the output looks the way it does:
 *   - every frame is perfect regardless of how slowly it rendered, so a 4K
 *     WebGL shader and a Matter.js simulation can share a shot;
 *   - the same command produces the same bytes twice, so the cut can be
 *     reviewed and retimed rather than re-performed;
 *   - frame pacing is mathematically exact, which is what separates footage
 *     that reads as liquid from footage that reads as a laggy demo.
 *
 * Usage:
 *   bun run reel                  # 4K master
 *   bun run reel -- --preview     # fast 1080p pass for timing review
 *   bun run reel -- --frames 120  # smoke test the first 2 seconds
 *   bun run reel -- --audio bed.wav
 */

import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";

import { type CDPSession, chromium } from "playwright";

import { pointerAt } from "../src/studio/reel/shot-list";
import {
  REEL_FPS,
  REEL_FRAME_COUNT,
  REEL_HEIGHT,
  REEL_SCALE,
  REEL_WIDTH,
  frameToSeconds,
} from "../src/studio/reel/timing";

interface Options {
  url: string;
  outDir: string;
  frames: number;
  scale: number;
  preview: boolean;
  headed: boolean;
  audio?: string;
  social: boolean;
}

function parseArgs(argv: string[]): Options {
  const flag = (name: string) => argv.includes(`--${name}`);
  const value = (name: string) => {
    const index = argv.indexOf(`--${name}`);
    return index === -1 ? undefined : argv[index + 1];
  };

  const preview = flag("preview");

  return {
    // localhost, not 127.0.0.1: Next's dev server treats the two as different
    // origins and answers 403 for every static chunk on the mismatched one,
    // which leaves a server-rendered page with no client JS and a clock that
    // never starts.
    url: value("url") ?? "http://localhost:3000/studio/reel",
    outDir: value("out") ?? path.resolve("local/reel"),
    frames: Number(value("frames") ?? REEL_FRAME_COUNT),
    // Preview renders at 1x: timing review does not need the pixels, and the
    // pass finishes in a fraction of the time.
    scale: Number(value("scale") ?? (preview ? 1 : REEL_SCALE)),
    preview,
    headed: flag("headed"),
    audio: value("audio"),
    social: !flag("no-social"),
  };
}

/** Advances Chrome's virtual clock by `ms` and resolves once it has elapsed. */
function makeClock(cdp: CDPSession) {
  return async function advance(ms: number) {
    const expired = new Promise<void>((resolve) => {
      cdp.once("Emulation.virtualTimeBudgetExpired", () => {
        resolve();
      });
    });
    await cdp.send("Emulation.setVirtualTimePolicy", {
      policy: "advance",
      budget: ms,
    });
    await expired;
  };
}

/**
 * The handle the reel page exposes. Declared locally because the renderer runs
 * in Node and cannot pull in the client module's global augmentation.
 */
interface ReelWindow {
  __sonaReel?: { ready: boolean; seek(frame: number): void };
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  await mkdir(options.outDir, { recursive: true });

  const width = REEL_WIDTH;
  const height = REEL_HEIGHT;

  const browser = await chromium.launch({
    headless: !options.headed,
    args: [
      // Grayscale text antialiasing. Subpixel (LCD) antialiasing carries
      // colour fringes that survive into the encode and look like artefacts.
      "--disable-lcd-text",
      "--font-render-hinting=none",
      "--hide-scrollbars",
      "--force-color-profile=srgb",
      // Lets the WebGL shader components render in headless without a GPU.
      "--enable-unsafe-swiftshader",
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
    ],
  });

  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: options.scale,
    colorScheme: "dark",
    reducedMotion: "no-preference",
  });

  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);

  const failures: string[] = [];
  page.on("pageerror", (error) => failures.push(error.message));
  page.on("requestfailed", (request) =>
    failures.push(`request failed: ${request.url()}`),
  );

  console.log(`→ loading ${options.url}`);
  await page.goto(options.url, { waitUntil: "networkidle", timeout: 120_000 });

  // The reel reports when its fonts and photos have decoded. Capturing before
  // that is the classic way to get a first frame with fallback type in it.
  await page.waitForFunction(
    () => (window as unknown as ReelWindow).__sonaReel?.ready === true,
    null,
    { timeout: 120_000 },
  );
  console.log("→ assets ready, freezing clock");

  await cdp.send("Emulation.setVirtualTimePolicy", { policy: "pause" });
  const advance = makeClock(cdp);

  const frameCount = Math.min(options.frames, REEL_FRAME_COUNT);
  const masterPath = path.join(
    options.outDir,
    options.preview ? "sona-reel-preview.mp4" : "sona-reel-master.mp4",
  );

  const ffmpeg = spawnEncoder({
    output: masterPath,
    width: width * options.scale,
    height: height * options.scale,
    preview: options.preview,
    audio: options.audio,
  });

  const started = Date.now();

  for (let frame = 0; frame < frameCount; frame += 1) {
    const seconds = frameToSeconds(frame);

    // Pointer first: the move is queued while the clock is paused, so the
    // page only sees it when time advances. Order matters here — moving after
    // the advance would put the pointer one frame ahead of everything else.
    const pointer = pointerAt(seconds);
    if (pointer.active) {
      await page.mouse.move(pointer.x, pointer.y);
    }

    // Keep the reel's own choreography clock locked to the frame index rather
    // than letting it integrate rAF deltas, so it cannot accumulate drift
    // over 2700 frames.
    await page.evaluate(
      (f) => (window as unknown as ReelWindow).__sonaReel?.seek(f),
      frame,
    );

    await advance(1000 / REEL_FPS);

    const shot = await capture(cdp);

    if (!ffmpeg.stdin.write(shot)) {
      await new Promise((resolve) => ffmpeg.stdin.once("drain", resolve));
    }

    if (frame % 60 === 0 || frame === frameCount - 1) {
      const elapsed = (Date.now() - started) / 1000;
      const rate = (frame + 1) / Math.max(elapsed, 0.001);
      const remaining = (frameCount - frame - 1) / Math.max(rate, 0.001);
      console.log(
        `  frame ${String(frame + 1).padStart(4)}/${frameCount}` +
          `  ${rate.toFixed(1)} fps  ~${Math.round(remaining)}s left`,
      );
    }
  }

  ffmpeg.stdin.end();
  await new Promise<void>((resolve, reject) => {
    ffmpeg.on("close", (code) =>
      code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`)),
    );
  });

  await browser.close();

  console.log(`✓ master  ${masterPath}`);

  if (options.social && !options.preview) {
    const vertical = path.join(options.outDir, "sona-reel-vertical.mp4");
    const square = path.join(options.outDir, "sona-reel-square.mp4");
    await derive(masterPath, vertical, "1080:1920");
    await derive(masterPath, square, "1080:1080");
    console.log(`✓ vertical ${vertical}`);
    console.log(`✓ square   ${square}`);
  }

  if (failures.length) {
    console.warn(`\n⚠ ${failures.length} page issue(s) during render:`);
    for (const failure of new Set(failures)) console.warn(`  - ${failure}`);
  }
}

/**
 * Photographs the current frame.
 *
 * This goes straight to CDP rather than through `page.screenshot`, and it has
 * to: Playwright's screenshot waits for the compositor to commit a fresh
 * frame, and with virtual time paused the compositor has stopped producing
 * them, so it deadlocks on the second frame every time.
 */
async function capture(cdp: CDPSession) {
  const { data } = await cdp.send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: false,
  });
  return Buffer.from(data, "base64");
}

/**
 * The encoder. Frames arrive as PNGs on stdin, so nothing touches the disk
 * between the browser and the h.264 stream — at 4K that is the difference
 * between a few gigabytes of intermediates and none.
 */
function spawnEncoder({
  output,
  width,
  height,
  preview,
  audio,
}: {
  output: string;
  width: number;
  height: number;
  preview: boolean;
  audio?: string;
}) {
  const args = [
    "-y",
    "-f",
    "image2pipe",
    "-framerate",
    String(REEL_FPS),
    "-i",
    "pipe:0",
  ];

  if (audio) args.push("-i", audio, "-shortest");

  args.push(
    "-c:v",
    "libx264",
    "-preset",
    preview ? "veryfast" : "slow",
    // crf 16 is visually lossless for synthetic content and still plays
    // everywhere. Gradients are what suffer first in a motion piece, so the
    // extra bitrate goes to them.
    "-crf",
    preview ? "26" : "16",
    "-pix_fmt",
    "yuv420p",
    "-colorspace",
    "bt709",
    "-color_primaries",
    "bt709",
    "-color_trc",
    "bt709",
    "-s",
    `${width}x${height}`,
    "-movflags",
    "+faststart",
  );

  if (audio) args.push("-c:a", "aac", "-b:a", "320k");

  args.push(output);

  const child = spawn("ffmpeg", args, {
    stdio: ["pipe", "ignore", "inherit"],
  });

  return child;
}

/** Centre-crops the master to a social aspect without re-rendering. */
function derive(input: string, output: string, size: string) {
  const [w, h] = size.split(":");
  return new Promise<void>((resolve, reject) => {
    const child = spawn(
      "ffmpeg",
      [
        "-y",
        "-i",
        input,
        "-vf",
        `scale=${w}:-2:flags=lanczos,crop=${w}:${h}`,
        "-c:v",
        "libx264",
        "-preset",
        "slow",
        "-crf",
        "18",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
        output,
      ],
      { stdio: ["ignore", "ignore", "inherit"] },
    );
    child.on("close", (code) =>
      code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`)),
    );
  });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
