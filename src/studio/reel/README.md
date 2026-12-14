# Hero reel

A 45-second, 60fps product film for Sona UI, composed from the real registry
components and rendered frame-by-frame rather than screen-recorded.

## Watching it

```bash
bun run dev
# then open http://localhost:3000/studio/reel
```

The route plays in real time off `requestAnimationFrame`. It is `noindex` and
covers the site chrome with a fixed 1920×1080 stage.

## Rendering it

With the dev server (or a production build) running:

```bash
bun run reel                  # 4K master + vertical + square, into local/reel/
bun run reel -- --preview     # fast 1080p pass, for reviewing timing
bun run reel -- --frames 120  # smoke test the first two seconds
bun run reel -- --audio bed.wav
```

Output lands in `local/`, which is gitignored.

## Why it looks like film and not like a demo

`scripts/render-reel.ts` replaces the page's clock with Chrome's **virtual
time** via CDP. That freezes `requestAnimationFrame`, `performance.now`,
timers, *and* the document timeline that CSS transitions and Web Animations run
on — so `motion`, GSAP, the WebGL shaders and the Matter.js simulation all stop
together. The renderer then advances that clock in exact 1/60s steps and
photographs each one.

Three things follow from that:

- **Frame pacing is exact.** A frame that took 400ms to render is still 1/60s
  of footage. This is the single biggest difference from a screen recording,
  where every dropped frame reads as jelly.
- **It is reproducible.** The physics shot settles identically every render,
  which is the only reason a physics simulation can be in a fixed cut at all.
- **Resolution is free.** The composition is laid out against a constant
  1920×1080; the master is just the same frames at `deviceScaleFactor: 2`.

## Structure

| File | Role |
| --- | --- |
| `timing.ts` | Easing curves, `span`/`tween`/`pulse`, seeded randomness. No wall clock anywhere. |
| `shot-list.ts` | The edit — shot boundaries, cross-dissolves, and the pointer track the renderer drives a real mouse along. |
| `use-reel-clock.ts` | Reel time, and the `window.__sonaReel` handle the renderer seeks. |
| `stage.tsx` | Stage, virtual camera, title/caption type, grain and vignette. |
| `scenes/` | One file per act. Each scene is a pure function of shot-local time. |

## Retiming

Shot boundaries live only in `shot-list.ts`. Scenes receive shot-local time, so
moving or lengthening a shot never requires touching its choreography. Retime
there, then `bun run reel -- --preview` to review.

## Known limits

- The marquee and trail shots pull five photos from Unsplash. They are
  preloaded and decoded before the first frame, so they do not affect
  determinism, but the render needs network on a cold cache. Swap `PHOTOS` in
  `scenes/showcase.tsx` for local assets to make it fully offline.
- There is no audio bed in the repo. Pass a licensed track with `--audio`; the
  cut is built on 0.35s dissolves at roughly 6-second intervals, which suits a
  track at 100–120bpm.
- Headless WebGL falls back to SwiftShader. If the shader shots look soft,
  render with `--headed` to use the real GPU.
