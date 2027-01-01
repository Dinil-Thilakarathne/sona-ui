/**
 * An original score and sound design for the journey film. Everything is
 * synthesised from the picture's own cues, so there is nothing to license.
 */

import {
  BAR,
  BEAT_LENGTH as BEAT,
  CUE,
  FLIGHTS,
  JOURNEY_DURATION,
} from "../src/studio/film/path";
import { ease, seeded, span } from "../src/studio/reel/timing";
import {
  air,
  type Bus,
  createBus,
  drop,
  hiss,
  pluck,
  RATE,
  reverb,
  TAU,
  type Voice,
  wav,
} from "./synth";

const COUNT = RATE * JOURNEY_DURATION;
const STEP = BEAT / 4;

const note = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

/** Bass note, then a close, warm voicing above it. */
const CHORDS = {
  D: { bass: 38, keys: [54, 57, 61, 64] },
  Bm: { bass: 35, keys: [54, 57, 61, 62] },
  G: { bass: 43, keys: [54, 57, 59, 62] },
  A: { bass: 45, keys: [52, 57, 59, 64] },
} as const;
type Chord = (typeof CHORDS)[keyof typeof CHORDS];

// One chord a bar. The home chord falls on each big moment.
const SONG: Chord[] = "D D D Bm G A Bm G A D G A Bm G D Bm G A Bm A D G D"
  .split(" ")
  .map((name) => CHORDS[name as keyof typeof CHORDS]);
const chordAt = (time: number) =>
  SONG[Math.min(SONG.length - 1, Math.floor(time / BAR + 1e-6))];

/** The hook: two bars of sixteenths, as steps of D major pentatonic. */
const SCALE = [74, 76, 78, 81, 83, 86, 88, 90];
const HOOK: Record<number, number> = {
  0: 3,
  3: 4,
  6: 5,
  10: 4,
  12: 3,
  14: 2,
  16: 3,
  19: 2,
  22: 1,
  26: 0,
  28: 1,
  30: 2,
};

/** How much of the band is playing. */
function energyAt(time: number) {
  if (time < STATIONS_LANDED[0]) return 0;
  if (time < STATIONS_LANDED[1]) return 1;
  if (time < STATIONS_LANDED[2]) return 2;
  if (time < CUE.press) return 3;
  if (time < CUE.held) return 0;
  if (time < STATIONS_LANDED[5]) return 3;
  if (time < CUE.reveal) return 0;
  if (time < STATIONS_LANDED[6]) return 4;
  if (time < CUE.fold) return 1;
  return 0;
}
const STATIONS_LANDED = FLIGHTS.map(([, landed]) => landed);

interface Placement {
  pan?: number;
  wet?: number;
  bus?: Bus;
}

export function renderJourneySound() {
  const effects = createBus(COUNT);
  const music = createBus(COUNT);
  const drums = createBus(COUNT);
  const send = createBus(COUNT);

  const add = (
    from: number,
    length: number,
    voice: Voice,
    { pan = 0, wet = 0.15, bus = effects }: Placement = {},
  ) => {
    const start = Math.round(from * RATE);
    const end = Math.min(COUNT, start + Math.round(length * RATE));
    const l = Math.min(1, 1 - pan);
    const r = Math.min(1, 1 + pan);
    for (let i = Math.max(0, start); i < end; i += 1) {
      const value = voice((i - start) / RATE, i - start);
      bus.left[i] += value * l;
      bus.right[i] += value * r;
      send.left[i] += value * l * wet;
      send.right[i] += value * r * wet;
    }
  };
  const scaled =
    (level: number, voice: Voice): Voice =>
    (t, index) =>
      voice(t, index) * level;

  // Instruments.

  /** Electric piano: a soft body with a bell at the front. */
  const keys = (at: number, midi: number, level: number, length: number) => {
    const f = note(midi);
    add(
      at,
      length,
      (t) => {
        const body = Math.sin(
          TAU * f * t + 1.1 * Math.exp(-3.5 * t) * Math.sin(TAU * f * t),
        );
        const tine = Math.sin(TAU * f * 7 * t) * Math.exp(-14 * t) * 0.1;
        return (
          (body + tine) *
          level *
          Math.exp(-1.5 * t) *
          Math.min(1, t * 160, (length - t) * 14)
        );
      },
      { pan: ((midi % 5) - 2) * 0.16, wet: 0.32, bus: music },
    );
  };

  /** Wooden mallet with a ping-pong echo. */
  const mallet = (at: number, midi: number, level: number, pan = 0) => {
    const f = note(midi);
    for (const [delay, share, side] of [
      [0, 1, pan],
      [STEP * 3, 0.36, 0.7],
      [STEP * 6, 0.18, -0.7],
      [STEP * 9, 0.08, 0.6],
    ]) {
      add(
        at + delay,
        0.8,
        (t) =>
          (Math.sin(TAU * f * t) * Math.exp(-6 * t) +
            0.32 * Math.sin(TAU * f * 3.93 * t) * Math.exp(-22 * t)) *
          level *
          share *
          Math.min(1, t * 900),
        { pan: side, wet: 0.4, bus: music },
      );
    }
  };

  const bass = (at: number, midi: number, length: number, level: number) => {
    const f = note(midi);
    add(
      at,
      length,
      (t) =>
        Math.tanh(
          1.5 * Math.sin(TAU * f * t) +
            0.45 * Math.sin(TAU * f * 2 * t) * Math.exp(-5 * t) +
            0.2 * Math.sin(TAU * f * 3 * t) * Math.exp(-9 * t),
        ) *
        level *
        Math.min(1, t * 220, (length - t) * 40),
      { wet: 0.02, bus: music },
    );
  };

  // Effects.
  const tick = (at: number, level: number, pan = 0) =>
    add(at, 0.12, scaled(level, drop(2300, 1100, 60, 65)), { pan });
  const thump = (at: number, level: number) =>
    add(at, 1.1, scaled(level, drop(125, 42, 18, 4.5)), { wet: 0.06 });
  const chime = (at: number, midi: number, level: number, pan = 0) =>
    add(at, 2.2, scaled(level, pluck(note(midi), 3)), { pan, wet: 0.65 });
  const pop = (at: number, from: number, to: number, level: number) =>
    add(at, 0.3, scaled(level, drop(from, to, 16, 14)), { wet: 0.25 });
  const riser = (at: number, length: number, level: number, seed: number) => {
    for (const pan of [-0.6, 0.6]) {
      add(
        at - length,
        length,
        scaled(level, air(length, 0.97, 0.3, seed + pan * 10)),
        { pan, wet: 0.3 },
      );
    }
  };
  const impact = (at: number, level: number, seed: number) => {
    add(at, 2.6, scaled(level * 0.75, drop(150, 36.7, 12, 1.8)), { wet: 0.15 });
    add(at, 2.4, scaled(level * 0.07, hiss(2.4, seed)), { wet: 0.7 });
    add(at, 1.6, scaled(level * 0.45, air(1.6, 0.02, 0.15, seed + 3)), {
      wet: 0.5,
    });
  };
  /** Air that crosses the head in the direction the camera travels. */
  const pass = (at: number, length: number, level: number, side: number) => {
    const voice = air(length, 0.55, 0.17, Math.round(at * 100) + 7);
    const start = Math.round(at * RATE);
    for (let i = 0; i < length * RATE && start + i < COUNT; i += 1) {
      const t = i / RATE;
      const value = voice(t, i) * level;
      const pan = (1 - (2 * t) / length) * side * 0.85;
      const l = value * Math.min(1, 1 - pan);
      const r = value * Math.min(1, 1 + pan);
      effects.left[start + i] += l;
      effects.right[start + i] += r;
      send.left[start + i] += l * 0.3;
      send.right[start + i] += r * 0.3;
    }
  };

  // Harmony: a pad under everything, brighter as the band grows.
  for (const [bar, chord] of SONG.entries()) {
    const at = bar * BAR;
    const last = bar >= 20;
    const length = Math.min(BAR + 0.9, JOURNEY_DURATION - at);
    if (length <= 0) break;
    const bright =
      0.14 + energyAt(at + 0.1) * 0.09 + (bar === 13 || last ? 0.2 : 0);
    const voices = [chord.bass + 12, ...chord.keys, chord.keys[1] + 12];
    for (const [voice, midi] of voices.entries()) {
      for (const detune of [0.9975, 1.0025]) {
        const f = note(midi) * detune;
        const phase = seeded(midi + detune * 100);
        add(
          at,
          length,
          (t) => {
            const x = TAU * (f * t + phase);
            return (
              (Math.sin(x) +
                bright * Math.sin(2 * x) +
                bright * 0.7 * Math.sin(3 * x) +
                bright * 0.4 * Math.sin(4 * x)) *
              0.014 *
              Math.min(1, t / (bar === 0 ? 1.4 : 0.5)) *
              Math.min(1, (length - t) / 0.9)
            );
          },
          {
            pan: (detune > 1 ? 1 : -1) * (0.3 + voice * 0.1),
            wet: 0.5,
            bus: music,
          },
        );
      }
    }
  }

  // The band.
  const kicks: number[] = [];
  const kick = (at: number, level: number) => {
    kicks.push(at);
    add(at, 0.42, scaled(level, drop(150, 46, 32, 8.5)), {
      wet: 0.02,
      bus: drums,
    });
    add(at, 0.02, scaled(level * 0.12, hiss(260, 5)), { bus: drums });
  };
  const snap = (at: number, level: number) => {
    for (const [index, delay] of [0, 0.009, 0.02].entries()) {
      add(
        at + delay,
        0.24,
        scaled(level, hiss(26 + index * 5, Math.round(at * 64) + index)),
        { pan: index * 0.3 - 0.3, wet: 0.45, bus: drums },
      );
    }
    add(at, 0.08, scaled(level * 1.1, drop(1500, 900, 60, 50)), {
      wet: 0.5,
      bus: drums,
    });
  };

  for (let step = 0; step * STEP < CUE.logo; step += 1) {
    const swing = step % 2 ? 0.017 : 0;
    const at = step * STEP + swing;
    const energy = energyAt(at + 0.001);
    const inBar = step % 16;
    const chord = chordAt(at);

    if (energy === 1 && (inBar === 0 || inBar === 10)) kick(at, 0.42);
    if (energy >= 2 && step % 4 === 0) kick(at, energy === 4 ? 0.66 : 0.54);
    if (energy >= 1 && (inBar === 4 || inBar === 12)) {
      snap(at, [0, 0.045, 0.06, 0.085, 0.11][energy]);
    }
    if (energy >= 2) {
      add(
        at,
        0.07,
        scaled(step % 4 === 2 ? 0.034 : 0.017, hiss(60, step + 900)),
        { pan: step % 2 ? 0.45 : -0.35, wet: 0.1, bus: drums },
      );
    }
    if (energy >= 3 && step % 4 === 2) {
      add(at, 0.2, scaled(0.036, hiss(20, step + 3000)), {
        pan: 0.25,
        bus: drums,
      });
    }

    // Bass leans into the next beat, never on top of the kick.
    if (energy >= 1) {
      const line: Record<number, [number, number]> =
        energy === 1
          ? { 0: [0, 1.4], 10: [0, 0.5] }
          : {
              0: [0, 0.32],
              3: [0, 0.24],
              6: [12, 0.2],
              8: [0, 0.32],
              11: [7, 0.22],
              14: [12, 0.2],
            };
      const hit = line[inBar];
      if (hit)
        bass(at, chord.bass + hit[0], hit[1], energy === 1 ? 0.1 : 0.165);
    }

    // Piano chords, answered off the beat.
    if (energy >= 1) {
      const hits: Record<number, number> =
        energy === 1 ? { 0: 1, 7: 0.6 } : { 0: 1, 3: 0.55, 7: 0.8, 11: 0.5 };
      const level = hits[inBar];
      if (level) {
        for (const [index, midi] of chord.keys.entries()) {
          keys(at + index * 0.006, midi + 12, 0.04 * level, 1.1);
        }
      }
    }

    // The hook arrives with the third stop and returns, doubled, at the top.
    const hook = HOOK[step % 32];
    if (hook !== undefined && energy >= 2) {
      const level = energy === 4 ? 0.095 : 0.065;
      mallet(at, SCALE[hook], level, 0.1);
      if (energy === 4) mallet(at, SCALE[hook] + 12, 0.03, -0.3);
    }
    // Elsewhere, single notes keep time.
    const calm =
      (at > CUE.flip + 0.5 && energy <= 1 && at < CUE.press - 0.1) ||
      (at >= STATIONS_LANDED[5] && at < CUE.reveal) ||
      (at >= STATIONS_LANDED[6] && at < CUE.fold);
    if (calm && step % 3 === 0) {
      mallet(at, chord.keys[(step / 3) % 4] + 24, 0.03, step % 2 ? 0.4 : -0.4);
    }
  }

  // Camera moves: air through each flight, weight on each landing.
  for (const [index, [from, to, side]] of FLIGHTS.entries()) {
    pass(from - 0.25, to - from + 0.65, 1.15, side);
    thump(to, 0.42);
    if (index > 0) riser(to, 0.9, 0.35, 40 + index * 31);
  }
  // Something sweeps past the lens.
  pass(4.02, 0.4, 0.9, -1);

  // Every detail.
  riser(CUE.flip, 0.9, 0.35, 11);
  add(CUE.flip - 0.14, 0.1, scaled(0.16, drop(900, 420, 60, 60)));
  add(CUE.flip, 0.14, scaled(0.34, drop(1900, 640, 70, 46)), { wet: 0.3 });
  add(CUE.flip, 0.5, scaled(0.5, drop(210, 74, 30, 11)), { wet: 0.2 });
  for (const [index, midi] of [62, 69, 74, 78, 81].entries()) {
    chime(CUE.flip + 0.05 + index * 0.06, midi, 0.075, index * 0.3 - 0.6);
  }

  // Tabs climb the chord.
  for (const [index, at] of CUE.tabs.entries()) {
    tick(at, 0.2, index * 0.4 - 0.4);
    chime(at, [74, 78, 81][index], 0.07, index * 0.4 - 0.4);
    pass(at, 0.32, 0.3, -1);
  }

  // The row: friction that follows the finger, then a spring home.
  tick(CUE.grab, 0.14, 0.3);
  pass(CUE.grab + 0.08, CUE.reverse - CUE.grab, 0.42, 1);
  tick(CUE.reverse, 0.1);
  pass(CUE.reverse, CUE.pull - CUE.reverse, 0.42, -1);
  pass(CUE.pull, CUE.release - CUE.pull, 0.42, 1);
  tick(CUE.release, 0.22, -0.3);
  pop(CUE.release + 0.04, 190, 330, 0.24);

  // One surface.
  for (const [index, at] of CUE.states.entries()) {
    pop(at, 300, 560 + index * 110, 0.24);
    tick(at, 0.13);
  }
  add(
    CUE.states[0] + 0.05,
    0.78,
    (t) =>
      Math.sin(TAU * (330 * t + 300 * t * t)) *
      0.035 *
      Math.min(1, t * 20, (0.78 - t) * 20),
    { wet: 0.4 },
  );
  chime(CUE.states[1] + 0.05, 78, 0.09, -0.2);
  chime(CUE.states[1] + 0.16, 85, 0.09, 0.2);
  for (let i = 0; i < 7; i += 1) {
    chime(
      CUE.states[2] + 0.12 + i * 0.05,
      [62, 66, 64, 69, 66, 71, 74][i] + 12,
      0.04,
      i / 6 - 0.5,
    );
  }

  // The hold: the band drops out and the room tightens.
  const hold = CUE.held - CUE.press;
  tick(CUE.press, 0.24);
  add(CUE.press, 0.5, scaled(0.4, drop(180, 60, 26, 9)));
  riser(CUE.held, hold, 1.1, 701);
  add(
    CUE.press,
    hold,
    (t) => {
      const u = t / hold;
      const tremble = 0.55 + 0.45 * Math.sin(TAU * (5 * t + 5.5 * t * t));
      return (
        Math.sin(TAU * (110 * t + (55 / hold) * t * t)) *
        0.26 *
        u *
        tremble *
        Math.min(1, (hold - t) * 60)
      );
    },
    { wet: 0.2 },
  );
  impact(CUE.held, 1, 703);
  for (const [index, midi] of [74, 78, 81, 86].entries()) {
    chime(CUE.held + index * 0.07, midi, 0.1, index * 0.3 - 0.45);
  }

  // The slider plays its own scale.
  const [slideFrom, slideTo] = CUE.slide;
  let notch = 0;
  for (let t = slideFrom; t < slideTo; t += 0.004) {
    const reached = Math.floor(ease.inOut(span(t, slideFrom, slideTo)) * 14);
    if (reached <= notch) continue;
    notch = reached;
    tick(t, 0.09, reached / 7 - 1);
    chime(
      t,
      [62, 64, 66, 69, 71][reached % 5] + 12 * Math.floor(reached / 5) + 12,
      0.034,
      reached / 7 - 1,
    );
  }

  // Into the colour.
  riser(CUE.shader, 2.1, 0.95, 801);
  impact(CUE.shader, 0.7, 803);
  for (let i = 0; i < 16; i += 1) {
    chime(
      CUE.shader + 0.05 + i * 0.13,
      [74, 81, 86, 78, 83, 90][i % 6] + (i > 9 ? 12 : 0),
      0.024,
      seeded(i) * 1.7 - 0.85,
    );
  }

  // Everything at once.
  riser(CUE.reveal, 1.1, 1, 901);
  impact(CUE.reveal, 1.1, 903);
  for (let i = 0; i < 37; i += 1) {
    const at = CUE.reveal + 0.1 + seeded(i * 7.3) * 0.7 + i * 0.022;
    chime(at, SCALE[i % 5] + (i % 3) * 12 - 12, 0.02, seeded(i) * 1.8 - 0.9);
    pop(at, 240 + seeded(i) * 160, 420 + seeded(i + 3) * 260, 0.03);
  }

  // Typing, and the file landing.
  const strokes = 41;
  const [typeFrom, typeTo] = CUE.type;
  for (let i = 0; i < strokes; i += 1) {
    const at =
      typeFrom + (i / strokes) * (typeTo - typeFrom) + seeded(i * 3.3) * 0.014;
    add(at, 0.05, scaled(0.07 + seeded(i) * 0.04, hiss(110, i + 5000)), {
      pan: seeded(i * 1.7) * 0.4 - 0.2,
    });
    add(at, 0.06, scaled(0.07, drop(520 + seeded(i * 2) * 160, 260, 70, 60)), {
      wet: 0.12,
    });
  }
  chime(CUE.installed, 78, 0.1, -0.2);
  chime(CUE.installed + 0.1, 86, 0.1, 0.2);

  // The terminal folds, a held breath, and the mark opens.
  pass(CUE.fold - 0.05, 1.3, 0.9, 1);
  thump(CUE.fold + 1.1, 0.35);
  riser(CUE.logo, 2.1, 1.15, 1001);
  impact(CUE.logo, 1.25, 1003);
  pass(CUE.logo, 0.8, 0.7, -1);
  for (const [index, midi] of [62, 69, 74, 78, 81, 86].entries()) {
    chime(CUE.logo + index * 0.075, midi, 0.1, index * 0.3 - 0.75);
  }
  for (const [index, midi] of [50, 57, 62, 66, 69].entries()) {
    keys(CUE.logo + index * 0.012, midi + 12, 0.075, 4.5);
  }
  bass(CUE.logo, 38, 3.6, 0.15);
  // The hook once more, alone and slower.
  for (const [index, degree] of [3, 4, 5, 4, 3, 5].entries()) {
    mallet(CUE.logo + BEAT * (2 + index), SCALE[degree], 0.075 - index * 0.006);
  }

  // Mix: the music breathes under each kick, then everything shares one room.
  const duck = new Float32Array(COUNT).fill(1);
  for (const at of kicks) {
    const start = Math.round(at * RATE);
    for (let i = 0; i < 0.3 * RATE && start + i < COUNT; i += 1) {
      const t = i / RATE;
      duck[start + i] = 1 - 0.42 * Math.min(1, t * 220) * (1 - t / 0.3);
    }
  }
  const mix = (side: "left" | "right", spread: number) => {
    const hall = reverb(send[side], spread);
    return Float32Array.from(
      hall,
      (value, i) =>
        (effects[side][i] * 0.85 +
          drums[side][i] +
          (music[side][i] * 1.35 + value * 0.6) * duck[i]) *
        0.98,
    );
  };
  return wav(mix("left", 0), mix("right", 23));
}
