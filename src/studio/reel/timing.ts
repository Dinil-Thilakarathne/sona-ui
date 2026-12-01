/**
 * Timing primitives for the Sona UI hero reel.
 *
 * Everything in the reel is a pure function of elapsed seconds, so a frame
 * rendered during capture is identical to the same frame in the browser.
 * Nothing here may read the wall clock.
 */

export const REEL_FPS = 60;
export const REEL_DURATION = 45;
export const REEL_FRAME_COUNT = REEL_FPS * REEL_DURATION;

/** Master render size. Social crops are derived from this in the encoder. */
export const REEL_WIDTH = 1920;
export const REEL_HEIGHT = 1080;
/** Captured at 2x for a 4K master. */
export const REEL_SCALE = 2;

export const frameToSeconds = (frame: number) => frame / REEL_FPS;

/** Clamps `value` into the inclusive range. */
export const clamp = (value: number, min = 0, max = 1) =>
  value < min ? min : value > max ? max : value;

/**
 * Normalised 0–1 position of `time` inside a window, clamped at both ends.
 * The building block for every animated value in the reel.
 */
export const span = (time: number, from: number, to: number) =>
  to <= from ? (time >= to ? 1 : 0) : clamp((time - from) / (to - from));

/** Linear interpolation. */
export const mix = (from: number, to: number, t: number) =>
  from + (to - from) * t;

/**
 * Cubic bezier easing solved by bisection. Precise enough at 60fps and avoids
 * pulling in a dependency for the handful of curves the reel uses.
 */
export const bezier =
  (x1: number, y1: number, x2: number, y2: number) => (t: number) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;

    const curve = (a: number, b: number, u: number) => {
      const v = 1 - u;
      return 3 * v * v * u * a + 3 * v * u * u * b + u * u * u;
    };

    let low = 0;
    let high = 1;
    let guess = t;

    for (let i = 0; i < 24; i += 1) {
      const x = curve(x1, x2, guess);
      if (Math.abs(x - t) < 1e-5) break;
      if (x < t) low = guess;
      else high = guess;
      guess = (low + high) / 2;
    }

    return curve(y1, y2, guess);
  };

/**
 * The reel's curve set. Deliberately small — a consistent vocabulary of motion
 * reads as intent, while a different curve per element reads as noise.
 */
export const ease = {
  /** Decelerate hard. Default for anything entering frame. */
  out: bezier(0.16, 1, 0.3, 1),
  /** Accelerate out of frame. */
  in: bezier(0.7, 0, 0.84, 0),
  /** Symmetric. For camera moves and anything that travels. */
  inOut: bezier(0.76, 0, 0.24, 1),
  /** Gentle. For opacity and colour, which should never feel snappy. */
  soft: bezier(0.4, 0, 0.2, 1),
  linear: (t: number) => t,
} as const;

export type Easing = (t: number) => number;

/** Eased `span` plus interpolation: the workhorse of the choreography. */
export const tween = (
  time: number,
  from: number,
  to: number,
  options: { start?: number; end?: number; easing?: Easing } = {},
) => {
  const { start = 0, end = 1, easing = ease.out } = options;
  return mix(start, end, easing(span(time, from, to)));
};

/**
 * A value that rises in and falls back out across a window, with `hold`
 * seconds of plateau. Used for shot-level opacity and scale so a shot can be
 * authored as one expression instead of two opposing tweens.
 */
export const pulse = (
  time: number,
  from: number,
  to: number,
  options: {
    rise?: number;
    fall?: number;
    easing?: Easing;
  } = {},
) => {
  const { rise = 0.5, fall = 0.5, easing = ease.soft } = options;
  const up = easing(span(time, from, from + rise));
  const down = 1 - easing(span(time, to - fall, to));
  return Math.min(up, down);
};

/**
 * Per-item delay for staggered groups. Returns the shifted time so a caller
 * can feed it straight back into `tween`.
 */
export const stagger = (time: number, index: number, step: number) =>
  time - index * step;

/**
 * Deterministic pseudo-random in 0–1 from an integer seed. Lets scenes scatter
 * particles and jitter without `Math.random`, which would break capture.
 */
export const seeded = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
