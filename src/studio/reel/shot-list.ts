/**
 * The reel's edit.
 *
 * Shot boundaries live here rather than inside the scenes so the whole cut can
 * be retimed in one place. Scenes receive a shot-local time, which means
 * moving a shot never requires touching its choreography.
 */

import { REEL_HEIGHT, REEL_WIDTH, clamp, ease, span } from "./timing";

export type ShotId =
  | "open"
  | "title"
  | "dock"
  | "marquee"
  | "physics"
  | "micro"
  | "trail"
  | "count"
  | "close";

export interface Shot {
  id: ShotId;
  /** Absolute reel seconds. */
  from: number;
  to: number;
  /**
   * Seconds of overlap into the following shot. Cuts in the reel are
   * cross-dissolves of this length — a hard cut reads as a glitch at 60fps,
   * and a long dissolve reads as a slideshow. 0.35s is the sweet spot.
   */
  blend: number;
}

export const SHOTS: readonly Shot[] = [
  { id: "open", from: 0, to: 4.6, blend: 0.5 },
  { id: "title", from: 4.3, to: 8.2, blend: 0.4 },
  { id: "dock", from: 7.9, to: 14.2, blend: 0.35 },
  { id: "marquee", from: 13.9, to: 20.2, blend: 0.35 },
  { id: "physics", from: 19.9, to: 26.2, blend: 0.35 },
  { id: "micro", from: 25.9, to: 31.4, blend: 0.35 },
  { id: "trail", from: 31.1, to: 36.4, blend: 0.4 },
  { id: "count", from: 36.1, to: 41.2, blend: 0.4 },
  { id: "close", from: 40.9, to: 45, blend: 0 },
] as const;

const SHOT_BY_ID = new Map(SHOTS.map((shot) => [shot.id, shot]));

export const shot = (id: ShotId) => {
  const found = SHOT_BY_ID.get(id);
  if (!found) throw new Error(`Unknown shot: ${id}`);
  return found;
};

/**
 * Opacity of a shot at absolute reel time, including its cross-dissolves.
 * Returns 0 outside the shot so the scene can be skipped entirely.
 */
export const shotOpacity = (id: ShotId, time: number) => {
  const { from, to, blend } = shot(id);
  const fadeIn = ease.soft(span(time, from, from + blend));
  const fadeOut = 1 - ease.soft(span(time, to - blend, to));
  return clamp(Math.min(fadeIn, fadeOut));
};

/** Seconds since the shot's own start. Negative before it begins. */
export const shotTime = (id: ShotId, time: number) => time - shot(id).from;

/** Whether the scene should be mounted at all, with a small pre-roll so
 *  shaders and physics have a frame to warm up before they are seen. */
export const shotActive = (id: ShotId, time: number, preroll = 0.6) => {
  const { from, to } = shot(id);
  return time >= from - preroll && time <= to;
};

/**
 * The reel's pointer track.
 *
 * Several of the components only come alive under a pointer — the dock
 * magnifies, the trail spawns images. Faking that with CSS would look faked,
 * so the renderer moves a real mouse along this path, one position per frame.
 * It is a pure function of time, which keeps capture reproducible.
 */
export interface PointerSample {
  x: number;
  y: number;
  /** When false the renderer parks the pointer off-canvas. */
  active: boolean;
}

/** A hand-authored ease between two points, in reel coordinate space. */
const glide = (
  t: number,
  from: readonly [number, number],
  to: readonly [number, number],
  easing = ease.inOut,
) => {
  const p = easing(clamp(t));
  return [from[0] + (to[0] - from[0]) * p, from[1] + (to[1] - from[1]) * p] as const;
};

const OFF_CANVAS: PointerSample = { x: -200, y: -200, active: false };

export const pointerAt = (time: number): PointerSample => {
  // Dock: sweep across the launcher, pause on the centre item, sweep back.
  if (shotActive("dock", time, 0)) {
    const t = shotTime("dock", time);
    const y = REEL_HEIGHT * 0.73;
    if (t < 1.1) return OFF_CANVAS;
    if (t < 3.2) {
      const [x] = glide(span(t, 1.1, 3.2), [REEL_WIDTH * 0.3, y], [REEL_WIDTH * 0.5, y]);
      return { x, y, active: true };
    }
    if (t < 4.0) return { x: REEL_WIDTH * 0.5, y, active: true };
    if (t < 5.6) {
      const [x] = glide(span(t, 4.0, 5.6), [REEL_WIDTH * 0.5, y], [REEL_WIDTH * 0.71, y]);
      return { x, y, active: true };
    }
    return { x: REEL_WIDTH * 0.71, y, active: true };
  }

  // Trail: a wide figure-of-eight so images spawn across the whole frame.
  if (shotActive("trail", time, 0)) {
    const t = shotTime("trail", time);
    if (t < 0.5) return OFF_CANVAS;
    const p = span(t, 0.5, 5.0);
    const a = p * Math.PI * 2.2;
    return {
      x: REEL_WIDTH * (0.5 + 0.3 * Math.sin(a)),
      y: REEL_HEIGHT * (0.5 + 0.22 * Math.sin(a * 2)),
      active: true,
    };
  }

  return OFF_CANVAS;
};
