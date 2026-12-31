/** Synthesises the film's score and effects. No samples, nothing to license. */

import { BEAT, FILM_DURATION } from "../src/studio/film/timeline";
import { seeded } from "../src/studio/reel/timing";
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

const COUNT = RATE * FILM_DURATION;
const bus = () => createBus(COUNT);

interface Placement {
  pan?: number;
  /** How much is sent to the reverb. */
  wet?: number;
  /** Music ducks under the kick; effects do not. */
  bus?: Bus;
}

// Root, third, fifth and octave.
const CHORDS = [
  [92.5, 110, 138.59, 185],
  [73.42, 92.5, 110, 146.83],
  [110, 138.59, 164.81, 220],
  [82.41, 103.83, 123.47, 164.81],
];
const HOME = CHORDS[2];

const CUTS = [
  BEAT.toTabs,
  BEAT.toRow,
  BEAT.morph,
  BEAT.type,
  BEAT.hold,
  BEAT.accordion,
  BEAT.slider,
  BEAT.shader,
  BEAT.radial,
  BEAT.wall,
  BEAT.physics,
  BEAT.agents,
  BEAT.install,
];

/** Chords change on every cut, then every two seconds until the next. */
function harmony() {
  const changes: { at: number; end: number; notes: number[] }[] = [];
  const edges = [...CUTS, BEAT.logo];
  for (const [index, cut] of CUTS.entries()) {
    const next = edges[index + 1];
    for (let at = cut; next - at >= 1; at += 2) {
      const end = next - (at + 2) >= 1 ? at + 2 : next;
      changes.push({ at, end, notes: CHORDS[changes.length % 4] });
    }
  }
  changes.push({ at: BEAT.logo, end: FILM_DURATION, notes: HOME });
  return changes;
}

/** Returns a 16-bit stereo WAV. */
export function renderSound(): Buffer {
  const effects = bus();
  const music = bus();
  const send = bus();

  const add = (
    from: number,
    length: number,
    voice: Voice,
    { pan = 0, wet = 0.15, bus: target = effects }: Placement = {},
  ) => {
    const start = Math.round(from * RATE);
    const end = Math.min(COUNT, start + Math.round(length * RATE));
    const l = Math.min(1, 1 - pan);
    const r = Math.min(1, 1 + pan);
    for (let i = Math.max(0, start); i < end; i += 1) {
      const value = voice((i - start) / RATE, i - start);
      target.left[i] += value * l;
      target.right[i] += value * r;
      send.left[i] += value * l * wet;
      send.right[i] += value * r * wet;
    }
  };
  const scaled =
    (level: number, voice: Voice): Voice =>
    (t, index) =>
      voice(t, index) * level;

  const tick = (at: number, level: number, pan = 0) =>
    add(at, 0.12, scaled(level, drop(2300, 1100, 60, 65)), { pan });
  const thump = (at: number, level: number) =>
    add(at, 1.2, scaled(level, drop(120, 44, 18, 4)));
  const chime = (at: number, frequency: number, level: number, pan = 0) =>
    add(at, 2, scaled(level, pluck(frequency, 3.4)), { pan, wet: 0.6 });
  const whoosh = (at: number, length: number, level: number, seed: number) => {
    add(at, length, scaled(level, air(length, 0.45, 0.17, seed)), {
      pan: -0.6,
      wet: 0.3,
    });
    add(at, length, scaled(level, air(length, 0.6, 0.15, seed + 77)), {
      pan: 0.6,
      wet: 0.3,
    });
  };
  /** Climbs into `at`, then stops dead. */
  const riser = (at: number, length: number, level: number, seed: number) => {
    for (const pan of [-0.5, 0.5]) {
      add(
        at - length,
        length,
        scaled(level, air(length, 0.97, 0.3, seed + pan * 10)),
        { pan, wet: 0.35 },
      );
    }
    add(
      at - length,
      length,
      (t) => {
        const u = t / length;
        return (
          Math.sin(TAU * (220 * t + (330 / length) * t * t)) *
          u ** 3 *
          level *
          0.07
        );
      },
      { wet: 0.5 },
    );
  };
  const impact = (at: number, level: number, seed: number) => {
    add(at, 2.4, scaled(level * 0.8, drop(150, 36, 12, 1.9)), { wet: 0.2 });
    add(at, 0.5, scaled(level * 0.12, hiss(11, seed)), { wet: 0.6 });
    add(at, 1.8, scaled(level * 0.5, air(1.8, 0.02, 0.14, seed + 3)), {
      wet: 0.5,
    });
  };

  // Room tone under the opening, gone once the score is up.
  for (const [frequency, level, pan] of [
    [55, 0.1, 0],
    [82.41, 0.055, -0.3],
    [110, 0.04, 0.3],
  ]) {
    add(
      0.3,
      9,
      (t) =>
        Math.sin(TAU * frequency * t + Math.sin(t * 0.8) * 0.6) *
        level *
        Math.min(1, t / 2.2, (9 - t) / 2),
      { pan },
    );
  }

  // The switch: spark, macro push, release, slide, landing, light.
  chime(BEAT.spark, 1760, 0.04);
  add(BEAT.open - 0.3, 2, scaled(0.42, drop(96, 38, 7, 2.4)));
  riser(BEAT.flip, 1.55, 0.9, 11);
  add(BEAT.flip, 0.12, scaled(0.2, drop(2600, 1300, 60, 70)), { pan: -0.3 });
  add(BEAT.flip + 0.05, 1, air(1, 0.35, 0.1, 4211), { wet: 0.4 });
  add(BEAT.landed - 0.1, 0.2, scaled(0.24, drop(1500, 620, 50, 42)), {
    pan: 0.25,
    wet: 0.5,
  });
  impact(BEAT.landed - 0.1, 0.75, 71);
  for (const [index, frequency] of [220, 329.63, 440, 659.26].entries()) {
    chime(BEAT.landed + index * 0.07, frequency, 0.07, index * 0.3 - 0.45);
  }

  // Score.
  const kicks: number[] = [];
  const changes = harmony();
  for (const { at, end, notes } of changes) {
    const length = end - at + 0.7;
    const last = at === BEAT.logo;
    for (const [voice, frequency] of [...notes, notes[2] * 2].entries()) {
      for (const detune of [0.9985, 1.0015]) {
        const f = frequency * 2 * detune;
        add(
          at,
          length,
          (t) =>
            (Math.sin(TAU * f * t) +
              0.35 * Math.sin(TAU * f * 2 * t) +
              0.12 * Math.sin(TAU * f * 3 * t)) *
            0.015 *
            Math.min(1, t / 0.35) *
            (last ? Math.exp(-t * 0.35) : Math.min(1, (length - t) / 0.7)),
          {
            pan: (detune > 1 ? 1 : -1) * (0.25 + voice * 0.12),
            wet: 0.45,
            bus: music,
          },
        );
      }
    }
    add(
      at,
      length,
      (t) =>
        Math.sin(TAU * (notes[0] / 2) * t) *
        0.13 *
        Math.min(1, t * 20) *
        (last ? Math.exp(-t * 0.5) : Math.min(1, (length - t) / 0.7)),
      { wet: 0, bus: music },
    );
  }
  const chordAt = (time: number) =>
    changes.findLast(({ at }) => at <= time)?.notes ?? HOME;

  // Drums step out for the hold, the shaders, and the install.
  const drums = (time: number) => {
    if (time < BEAT.morph) return time >= BEAT.tabs[0] ? 1 : 0;
    if (time < BEAT.type) return 2;
    if (time >= BEAT.press && time < BEAT.held) return 0;
    if (time >= BEAT.shader && time < BEAT.radial) return 0;
    if (time < BEAT.agents) return 3;
    return time < BEAT.install ? 1 : 0;
  };
  for (let step = 0; ; step += 1) {
    const at = BEAT.toTabs + step * 0.125;
    if (at >= BEAT.logo) break;
    const energy = drums(at);
    const beat = step % 4 === 0;
    const offbeat = step % 4 === 2;
    if (beat && (energy >= 2 || (energy === 1 && step % 8 === 4))) {
      kicks.push(at);
      add(at, 0.4, scaled(energy === 3 ? 0.62 : 0.36, drop(165, 47, 30, 9)), {
        wet: 0.02,
      });
      tick(at, energy === 3 ? 0.06 : 0.03);
    }
    if (energy === 3 && step % 8 === 4) {
      for (const [index, delay] of [0, 0.011, 0.023].entries()) {
        add(at + delay, 0.25, scaled(0.09, hiss(24, step * 3 + index)), {
          pan: index * 0.25 - 0.25,
          wet: 0.4,
        });
      }
    }
    if (energy >= 2 && (offbeat || (energy === 3 && step % 2 === 1))) {
      add(
        at,
        offbeat ? 0.14 : 0.05,
        scaled(offbeat ? 0.055 : 0.025, hiss(offbeat ? 32 : 80, step + 900)),
        { pan: 0.3 },
      );
    }
    // Bass on the off beats, out of the kick's way.
    if (energy >= 2 && offbeat) {
      const root = chordAt(at)[0];
      add(
        at,
        0.24,
        (t) =>
          Math.tanh(
            1.6 * Math.sin(TAU * root * t) + 0.5 * Math.sin(TAU * root * 2 * t),
          ) *
          0.17 *
          Math.min(1, t * 200) *
          Math.exp(-t * 6),
        { wet: 0.02, bus: music },
      );
    }
    // Arpeggio: sparse at first, sixteenths once the film opens up.
    const busy = at >= BEAT.type && at < BEAT.agents;
    const quiet = at >= BEAT.press && at < BEAT.held;
    if (!quiet && at < BEAT.typed + 1 && (busy || step % 2 === 0)) {
      const notes = chordAt(at);
      const order = [0, 2, 3, 1, 2, 3, 1, 2];
      const octave = step % 16 >= 8 ? 8 : 4;
      add(
        at,
        0.9,
        scaled(
          (busy ? 0.036 : 0.028) * (beat ? 1.25 : 0.85),
          pluck(notes[order[step % 8]] * octave, 7),
        ),
        { pan: step % 2 ? 0.5 : -0.5, wet: 0.55, bus: music },
      );
    }
  }

  // Cuts.
  for (const [index, at] of CUTS.entries()) {
    whoosh(at - 0.35, 0.95, index < 3 ? 0.7 : 1, 21 + index * 991);
    if (index > 2) thump(at, 0.32);
  }
  riser(BEAT.type, 2, 0.8, 301);
  impact(BEAT.type, 0.8, 303);
  riser(BEAT.shader, 1.5, 0.7, 401);
  impact(BEAT.shader, 0.9, 403);
  riser(BEAT.radial, 1.5, 0.8, 501);
  impact(BEAT.radial, 0.8, 503);
  riser(BEAT.logo + 0.7, 2.6, 1, 601);
  impact(BEAT.logo + 0.7, 1, 603);

  // Tabs and the swiped row.
  for (const [index, at] of BEAT.tabs.entries()) {
    tick(at, 0.18, (index - 1) * 0.4);
    chime(at, HOME[index] * 8, 0.035, (index - 1) * 0.4);
  }
  whoosh(BEAT.grab, 1, 0.4, 811);
  whoosh(BEAT.reverse, 0.8, 0.4, 1511);
  tick(BEAT.release, 0.2, -0.3);
  thump(BEAT.release + 0.05, 0.3);

  // The surface changing shape.
  for (const [index, at] of BEAT.states.entries()) {
    add(at, 0.3, scaled(0.2, drop(320, 620 + index * 90, 14, 14)), {
      wet: 0.3,
    });
    tick(at, 0.14);
  }
  chime(BEAT.states[1] + 0.1, 880, 0.08, -0.2);
  chime(BEAT.states[1] + 0.2, 1318.5, 0.08, 0.2);
  for (let i = 0; i < 7; i += 1) {
    chime(
      BEAT.states[2] + 0.15 + i * 0.06,
      440 * 2 ** ([0, 2, 4, 7, 9, 12, 16][i] / 12),
      0.03,
      i / 6 - 0.5,
    );
  }

  // Holding: tension climbs, breaks, resolves.
  tick(BEAT.press, 0.22);
  const hold = BEAT.held - BEAT.press;
  riser(BEAT.held, hold, 1, 701);
  add(
    BEAT.press,
    hold,
    (t) => {
      const u = t / hold;
      const tremble = 0.6 + 0.4 * Math.sin(TAU * (6 * t + 7 * t * t));
      return (
        Math.sin(TAU * (90 * t + (70 / hold) * t * t)) *
        0.24 *
        u *
        tremble *
        Math.min(1, (hold - t) * 60)
      );
    },
    { wet: 0.2 },
  );
  impact(BEAT.held, 0.9, 703);
  for (const [index, frequency] of [587.33, 880, 1174.66].entries()) {
    chime(BEAT.held + index * 0.08, frequency, 0.09, index * 0.4 - 0.4);
  }

  for (const at of BEAT.questions) {
    tick(at, 0.16);
    add(at, 0.3, scaled(0.13, drop(260, 480, 14, 13)), { wet: 0.3 });
  }
  // The slider's notches.
  for (let i = 0; i < 9; i += 1) {
    tick(BEAT.slider + 0.2 + i * 0.11, 0.07, i / 9 - 0.5);
  }
  whoosh(BEAT.orbit - 0.3, 1, 0.9, 1201);
  for (let i = 0; i < 12; i += 1) {
    chime(
      BEAT.orbit + i * 0.09,
      880 * 2 ** ([0, 7, 12, 4, 9, 16][i % 6] / 12),
      0.022,
      seeded(i) * 1.6 - 0.8,
    );
  }
  // Pills landing.
  for (let i = 0; i < 30; i += 1) {
    const pitch = 150 + seeded(i * 9.1) * 190;
    add(
      BEAT.physics + 0.55 + i * 0.055 + seeded(i) * 0.05,
      0.2,
      scaled(0.12, drop(pitch * 1.5, pitch, 50, 26)),
      { pan: seeded(i * 2.7) * 1.4 - 0.7 },
    );
  }
  // The agent reading each line.
  for (let line = 0; line < 5; line += 1) {
    const at = BEAT.agents + 1.1 + line * 0.66;
    chime(at, [659.26, 740, 880, 987.77, 1318.5][line], 0.05);
    for (let i = 0; i < 6; i += 1) {
      tick(at + 0.06 + i * 0.05, 0.03, i / 6 - 0.4);
    }
  }
  const strokes = 34;
  for (let i = 0; i < strokes; i += 1) {
    const from = BEAT.install + 0.45;
    const at = from + (i / strokes) * (BEAT.typed - from);
    tick(at + seeded(i * 3.3) * 0.015, 0.06 + seeded(i) * 0.05, 0.1);
    add(at, 0.03, scaled(0.03, hiss(140, i + 5000)));
  }
  chime(BEAT.typed + 0.3, 880, 0.09, -0.2);
  chime(BEAT.typed + 0.42, 1318.5, 0.09, 0.2);
  for (const [index, frequency] of [
    440, 554.37, 659.26, 880, 1318.5,
  ].entries()) {
    chime(BEAT.logo + 0.75 + index * 0.09, frequency, 0.06, index * 0.3 - 0.6);
  }

  // Mix: duck the score under each kick, then add the hall.
  const duck = new Float32Array(COUNT).fill(1);
  for (const at of kicks) {
    const start = Math.round(at * RATE);
    for (let i = 0; i < 0.3 * RATE && start + i < COUNT; i += 1) {
      const t = i / RATE;
      duck[start + i] = 1 - 0.55 * Math.min(1, t * 200) * (1 - t / 0.3);
    }
  }
  const mix = (side: "left" | "right", spread: number) => {
    const hall = reverb(send[side], spread);
    return Float32Array.from(
      hall,
      (value, i) =>
        effects[side][i] + (music[side][i] + value * 0.75) * duck[i],
    );
  };
  return wav(mix("left", 0), mix("right", 23));
}
