import { ease, span } from "../reel/timing";
import { turn, type View } from "./space-math";
import { curve } from "./timeline";

/**
 * The journey's timeline and camera path. Pure functions of film seconds,
 * shared by the picture, the score and the renderer.
 *
 * One bar is 2.25 seconds, and each stop lasts two, so the camera always lands
 * on the first beat of a bar.
 */
export const JOURNEY_DURATION = 51;
export const BAR = 2.25;
export const BEAT_LENGTH = BAR / 4;

export const CUE = {
  flip: 1.125,
  tabs: [5.0625, 5.625, 6.1875],
  grab: 9,
  reverse: 9.84375,
  pull: 10.40625,
  release: 10.96875,
  states: [14.0625, 14.90625, 15.75],
  press: 18.5625,
  held: 20.25,
  slide: [22.8, 24.3],
  shader: 29.25,
  reveal: 31.5,
  swarm: 33.75,
  type: [38.5, 40.5],
  installed: 40.78,
  fold: 42.75,
  logo: 45,
} as const;

/** Where each component lives, and when it is mounted. */
export const STATIONS = {
  switch: { x: 0, y: 0, z: 0, ry: 0, from: 0, to: 5 },
  tabs: { x: 2500, y: 620, z: -500, ry: -26, from: 2.6, to: 9.2 },
  row: { x: 4900, y: -260, z: 100, ry: 24, from: 7.1, to: 13.6 },
  morph: { x: 7300, y: 640, z: -500, ry: -20, from: 11.6, to: 18.2 },
  hold: { x: 9750, y: -220, z: 60, ry: 24, from: 16.1, to: 22.7 },
  slider: { x: 12250, y: 560, z: -460, ry: -24, from: 20.6, to: 27.2 },
  shader: { x: 14900, y: -160, z: 0, ry: 20, from: 25.1, to: 38.4 },
  install: { x: 18600, y: 620, z: -400, ry: -22, from: 36.2, to: 52 },
};
export type StationName = keyof typeof STATIONS;

/** Camera marks, in the space of the station being filmed. */
interface Mark {
  t: number;
  on: StationName;
  x: number;
  y: number;
  dolly: number;
  rx: number;
  /** Turn away from facing the station straight on. */
  ry: number;
  rz: number;
}
const mark = (
  t: number,
  on: StationName,
  x: number,
  y: number,
  dolly: number,
  [rx, ry, rz]: [number, number, number],
): Mark => ({ t, on, x, y, dolly, rx, ry, rz });

const MARKS = [
  mark(0, "switch", -70, 10, 1560, [16, -34, 5]),
  mark(1.6, "switch", 40, 0, 1330, [10, -14, 2]),
  mark(2.55, "switch", 385, 0, 430, [4, 10, 0]),
  mark(3.4, "switch", 420, 0, 500, [2, 5, 0]),
  mark(4.5, "tabs", -330, 120, 1240, [18, -24, 4]),
  mark(6.35, "tabs", 130, 110, 1120, [10, 14, -2]),
  mark(7.2, "tabs", 70, -85, 400, [3, 9, 0]),
  mark(7.95, "tabs", 70, -85, 460, [2, 5, 0]),
  mark(9, "row", 250, 50, 1020, [20, 26, -5]),
  mark(10.8, "row", 140, 45, 880, [10, 4, -1]),
  mark(11.6, "row", 0, 25, 130, [4, -10, 0]),
  mark(12.4, "row", 0, 25, 200, [2, -5, 0]),
  mark(13.5, "morph", 470, 0, 1250, [14, -26, 4]),
  mark(15.65, "morph", 455, 0, 900, [6, 8, 0]),
  mark(16.35, "morph", -15, 0, 70, [2, 6, 0]),
  mark(16.95, "morph", -15, 0, 110, [1, 4, 0]),
  mark(18, "hold", 0, -40, 760, [22, 26, -6]),
  mark(20.15, "hold", 0, -60, 1240, [7, -8, 2]),
  mark(20.85, "hold", 0, 45, 100, [3, 7, 0]),
  mark(21.45, "hold", 0, 45, 150, [2, 4, 0]),
  mark(22.5, "slider", -430, 170, 1230, [18, -28, 5]),
  mark(24.2, "slider", 350, 170, 1160, [9, 18, -3]),
  mark(25.1, "slider", 0, -10, 260, [3, -8, 0]),
  mark(25.9, "slider", 0, -10, 320, [2, -4, 0]),
  mark(27, "shader", 0, 0, -520, [14, 42, -7]),
  mark(29.1, "shader", 0, 0, 570, [2, 5, 0]),
  mark(31.4, "shader", 0, 0, 660, [1, -3, 0]),
  mark(33.6, "shader", 0, 0, -1330, [7, -14, 0]),
  mark(37.1, "shader", 0, 0, -1120, [4, 10, 0]),
  mark(38.25, "install", -300, 130, 1080, [16, -24, 5]),
  mark(40.4, "install", 170, 120, 900, [8, 8, -1]),
  mark(41.2, "install", 0, -50, 260, [3, 6, 0]),
  mark(42.6, "install", 0, -40, 330, [2, 2, 0]),
  mark(44.9, "install", 0, 0, 1420, [6, -12, 0]),
  mark(46.2, "install", 0, 40, 260, [2, 4, 0]),
  mark(JOURNEY_DURATION, "install", 0, 40, 420, [0, 0, 0]),
];

const channel = (pick: (from: Mark) => number) =>
  curve(MARKS.map((from) => [from.t, pick(from)] as const));
const focusOf = ({ on, x, y }: Mark) => {
  const station = STATIONS[on];
  const local = turn({ x, y, z: 0 }, station.ry);
  return {
    x: station.x + local.x,
    y: station.y + local.y,
    z: station.z + local.z,
  };
};
const camera = {
  x: channel((from) => focusOf(from).x),
  y: channel((from) => focusOf(from).y),
  z: channel((from) => focusOf(from).z),
  dolly: channel((from) => from.dolly),
  rx: channel((from) => from.rx),
  ry: channel((from) => from.ry - STATIONS[from.on].ry),
  rz: channel((from) => from.rz),
};

/** Leaving, landing, and which way the camera banks. */
export const FLIGHTS = [
  [3.4, 4.5, 1],
  [7.95, 9, -1],
  [12.4, 13.5, 1],
  [16.95, 18, -1],
  [21.45, 22.5, 1],
  [25.9, 27, -1],
  [37.1, 38.25, 1],
] as const;

export function viewAt(time: number): View {
  let back = 0;
  let bank = 0;
  for (const [from, to, side] of FLIGHTS) {
    const arc = Math.sin(ease.soft(span(time, from, to)) * Math.PI);
    back += arc;
    bank += arc * side;
  }
  // The frame trembles as the hold fills.
  const tension =
    time < CUE.held ? span(time, CUE.press, CUE.held) ** 2 * 5 : 0;
  return {
    focus: {
      x: camera.x(time) + Math.sin(time * 91) * tension,
      y: camera.y(time) + Math.cos(time * 77) * tension,
      z: camera.z(time),
    },
    // Each flight swings back and banks, like a crane move.
    dolly: camera.dolly(time) - back * 900,
    rx: camera.rx(time) + back * 5,
    ry: camera.ry(time),
    rz: camera.rz(time) + bank * 5,
  };
}

/** Whether the frame moves enough to need more motion blur samples. */
export function isFast(time: number) {
  const a = viewAt(time);
  const b = viewAt(time + 1 / 60);
  const travel = Math.hypot(
    b.focus.x - a.focus.x,
    b.focus.y - a.focus.y,
    b.focus.z - a.focus.z,
  );
  const zoom = Math.abs(b.dolly - a.dolly) * 0.5;
  const swing =
    (Math.abs(b.ry - a.ry) + Math.abs(b.rx - a.rx) + Math.abs(b.rz - a.rz)) *
    14;
  return travel + zoom + swing > 13;
}

/** Render parts. Each replays from before anything in it was mounted. */
export const JOURNEY_SPLITS = [
  { at: 0, warmup: 0 },
  { at: 6, warmup: 2.5 },
  { at: 10.6, warmup: 7 },
  { at: 15.6, warmup: 11.5 },
  { at: 21.2, warmup: 16 },
  { at: 24, warmup: 20.5 },
  { at: 28, warmup: 25 },
  { at: 32, warmup: 25 },
  { at: 35, warmup: 25 },
  { at: 39.5, warmup: 36 },
  { at: 45.5, warmup: 36 },
] as const;
