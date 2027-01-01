import { clamp } from "../reel/timing";

/** The film's timeline. Everything here is a pure function of film seconds. */
export const FILM_FPS = 60;
export const FILM_DURATION = 66;
export const FILM_FRAME_COUNT = FILM_FPS * FILM_DURATION;

/** Beats shared by the picture and the sound. */
export const BEAT = {
  spark: 0.45,
  open: 1.35,
  formed: 2.7,
  flip: 4.1,
  landed: 5.0,
  title: 5.65,
  toTabs: 7,
  tabs: [8.5, 9.5, 10.5],
  toRow: 11.5,
  grab: 13,
  reverse: 14,
  pull: 14.75,
  release: 15.5,
  morph: 16.5,
  states: [18, 19.5, 21],
  type: 23,
  hold: 26,
  press: 26.6,
  held: 28,
  accordion: 29.5,
  questions: [29.9, 31.2],
  slider: 32.5,
  shader: 34,
  orbit: 36.5,
  radial: 38.5,
  wall: 42.5,
  physics: 46.5,
  agents: 50.5,
  install: 55.5,
  typed: 57.3,
  logo: 60,
} as const;

/**
 * Where the renderer may split the film. Each part replays from `warmup`, which
 * is before anything visible at `at` has mounted or changed state.
 */
export const SPLITS = [
  { at: 0, warmup: 0 },
  { at: 4, warmup: 3.9 },
  { at: 7.9, warmup: 6.2 },
  { at: 12.3, warmup: 10.8 },
  { at: 17.6, warmup: 16 },
  { at: BEAT.type, warmup: BEAT.type - 0.6 },
  { at: BEAT.hold, warmup: BEAT.hold - 0.6 },
  { at: BEAT.accordion, warmup: BEAT.accordion - 0.6 },
  { at: BEAT.slider, warmup: BEAT.slider - 0.6 },
  { at: BEAT.shader, warmup: BEAT.shader - 0.6 },
  { at: BEAT.radial, warmup: BEAT.radial - 0.6 },
  { at: BEAT.wall, warmup: BEAT.wall - 0.6 },
  { at: BEAT.physics, warmup: BEAT.physics - 0.6 },
  { at: BEAT.agents, warmup: BEAT.agents - 0.6 },
  { at: BEAT.install, warmup: BEAT.install - 0.6 },
  { at: BEAT.logo, warmup: BEAT.logo - 0.6 },
] as const;

const SLOW_MOTION = [
  { from: BEAT.flip, to: 5.7, rate: 0.15 },
  { from: BEAT.tabs[0], to: 11.4, rate: 0.6 },
  { from: BEAT.states[0], to: BEAT.type - 0.1, rate: 0.7 },
  { from: BEAT.questions[0], to: BEAT.slider - 0.1, rate: 0.4 },
];

/**
 * Seconds elapsed for the live components at a given film time. The renderer
 * feeds this to the page's clock, so components play their own animations in
 * slow motion during these windows. In the browser they play at full speed.
 */
export const componentClock = (time: number) =>
  SLOW_MOTION.reduce(
    (clock, { from, to, rate }) =>
      clock - (clamp(time, from, to) - from) * (1 - rate),
    time,
  );

type Key = readonly [time: number, value: number];

/**
 * Monotone cubic through keyframes. Velocity is continuous across every key,
 * so the camera never stops between moves, and it never overshoots a key.
 */
export const curve = (keys: readonly Key[]) => {
  const slopes = keys
    .slice(1)
    .map(([t, v], i) => (v - keys[i][1]) / (t - keys[i][0]));
  const tangents = keys.map((_, i) => {
    const before = slopes[i - 1];
    const after = slopes[i];
    if (before === undefined || after === undefined) return 0;
    if (before * after <= 0) return 0;
    return (2 * before * after) / (before + after);
  });

  return (time: number) => {
    const last = keys.length - 1;
    if (time <= keys[0][0]) return keys[0][1];
    if (time >= keys[last][0]) return keys[last][1];
    const i = keys.findIndex(([t]) => t > time) - 1;
    const [t0, v0] = keys[i];
    const [t1, v1] = keys[i + 1];
    const d = t1 - t0;
    const u = clamp((time - t0) / d);
    const u2 = u * u;
    const u3 = u2 * u;
    return (
      (2 * u3 - 3 * u2 + 1) * v0 +
      (u3 - 2 * u2 + u) * d * tangents[i] +
      (-2 * u3 + 3 * u2) * v1 +
      (u3 - u2) * d * tangents[i + 1]
    );
  };
};

// Zoom is interpolated in log space: equal time covers equal magnification.
const zoom = curve([
  [0, Math.log(0.15)],
  [2.5, Math.log(0.17)],
  [3.95, Math.log(1.3)],
  [4.8, Math.log(1.2)],
  [6.2, Math.log(0.36)],
  [7, Math.log(0.345)],
]);
const focusX = curve([
  [0, 0],
  [2.6, 0],
  [3.9, -230],
  [4.1, -205],
  [4.45, 10],
  [4.85, 235],
  [5.2, 250],
  [6.2, 0],
]);
const focusY = curve([
  [0, 0],
  [2.8, 0],
  [3.9, -70],
  [4.8, -30],
  [6.2, 330],
]);

export const cameraAt = (time: number) => ({
  scale: Math.exp(zoom(time)),
  x: focusX(time),
  y: focusY(time),
});
