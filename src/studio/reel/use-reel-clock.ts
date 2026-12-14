"use client";

import { useEffect, useRef, useState } from "react";

import { REEL_DURATION, REEL_FPS } from "./timing";

/**
 * The handle the capture script talks to. It is attached to `window` so the
 * renderer can advance the reel one frame at a time and read back the state it
 * needs, without the page knowing whether it is being recorded or watched.
 */
export interface ReelHandle {
  /** Current reel position in seconds. */
  time: number;
  /** Jump to an exact frame. The renderer calls this before each screenshot. */
  seek(frame: number): void;
  /** True once fonts, images and shader contexts are ready to photograph. */
  ready: boolean;
}

declare global {
  interface Window {
    __sonaReel?: ReelHandle;
  }
}

/**
 * Drives reel time.
 *
 * In a browser the clock runs off `requestAnimationFrame`, so the reel plays
 * at whatever rate the display allows. During capture the renderer stubs out
 * rAF and `performance.now`, then calls `seek` per frame — the same component
 * tree, stepped instead of played. That single code path is why the recorded
 * output cannot drift from what you preview.
 */
export function useReelClock(options: { autoplay?: boolean } = {}) {
  const { autoplay = true } = options;
  const [time, setTime] = useState(0);
  const seeked = useRef(false);

  useEffect(() => {
    const handle: ReelHandle = {
      time: 0,
      ready: false,
      seek(frame) {
        seeked.current = true;
        const next = frame / REEL_FPS;
        handle.time = next;
        setTime(next);
      },
    };

    window.__sonaReel = handle;

    return () => {
      if (window.__sonaReel === handle) delete window.__sonaReel;
    };
  }, []);

  useEffect(() => {
    if (!autoplay) return;

    let raf = 0;
    let origin = 0;

    const step = (now: number) => {
      // A seek from the renderer takes over permanently; never fight it.
      if (seeked.current) return;
      if (!origin) origin = now;
      const elapsed = ((now - origin) / 1000) % REEL_DURATION;
      setTime(elapsed);
      if (window.__sonaReel) window.__sonaReel.time = elapsed;
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [autoplay]);

  return time;
}

/**
 * Marks the reel photographable. Called once the scene's own assets have
 * settled so the renderer never captures a half-loaded first frame.
 */
export function useReelReady(ready: boolean) {
  useEffect(() => {
    if (window.__sonaReel) window.__sonaReel.ready = ready;
  }, [ready]);
}
