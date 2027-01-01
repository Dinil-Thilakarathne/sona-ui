/** Small synthesiser shared by the film scores. */

export const RATE = 48_000;
export const TAU = Math.PI * 2;

export type Voice = (t: number, index: number) => number;
export interface Bus {
  left: Float32Array;
  right: Float32Array;
}
export const createBus = (count: number): Bus => ({
  left: new Float32Array(count),
  right: new Float32Array(count),
});

/** Fast repeatable noise. */
export function noise(seed: number) {
  let state = (seed * 2_654_435_761) >>> 0 || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 2_147_483_648 - 1;
  };
}

/** Parallel combs into allpasses: a plain, smooth hall. */
export function reverb(input: Float32Array, spread: number) {
  const output = new Float32Array(input.length);
  for (const size of [1557, 1617, 1491, 1422, 1277, 1356]) {
    const line = new Float32Array(size + spread);
    let at = 0;
    let damped = 0;
    for (let i = 0; i < input.length; i += 1) {
      const delayed = line[at];
      damped += (delayed - damped) * 0.62;
      line[at] = input[i] + damped * 0.86;
      output[i] += delayed / 6;
      at = (at + 1) % line.length;
    }
  }
  for (const size of [556, 441, 341, 225]) {
    const line = new Float32Array(size + spread);
    let at = 0;
    for (let i = 0; i < output.length; i += 1) {
      const delayed = line[at];
      const value = output[i];
      line[at] = value + delayed * 0.5;
      output[i] = delayed - value * 0.5;
      at = (at + 1) % line.length;
    }
  }
  return output;
}

/** Sine whose pitch falls from `high` to `low`. */
export const drop =
  (high: number, low: number, fall: number, decay: number): Voice =>
  (t) => {
    const phase = low * t + ((high - low) / fall) * (1 - Math.exp(-fall * t));
    return Math.sin(TAU * phase) * Math.exp(-decay * t) * Math.min(1, t * 400);
  };

/** Low-passed noise that swells to `peak` (0 to 1) and falls away. */
export function air(
  length: number,
  peak: number,
  tone: number,
  seed: number,
): Voice {
  const random = noise(seed);
  let low = 0;
  let lower = 0;
  return (t) => {
    const u = t / length;
    const envelope = u < peak ? (u / peak) ** 2.4 : ((1 - u) / (1 - peak)) ** 2;
    const cutoff = tone * (0.25 + envelope);
    low += (random() - low) * cutoff;
    lower += (low - lower) * cutoff;
    return lower * envelope;
  };
}

/** High-passed noise burst. */
export function hiss(decay: number, seed: number): Voice {
  const random = noise(seed);
  let last = 0;
  return (t) => {
    const value = random();
    const high = value - last;
    last = value;
    return high * Math.exp(-decay * t);
  };
}

/** Bell-like pluck. */
export const pluck =
  (frequency: number, decay: number): Voice =>
  (t) =>
    Math.sin(
      TAU * frequency * t +
        1.4 * Math.exp(-decay * 2 * t) * Math.sin(TAU * frequency * 2 * t),
    ) *
    Math.exp(-decay * t) *
    Math.min(1, t * 500);

export function wav(left: Float32Array, right: Float32Array) {
  const count = left.length;
  const buffer = Buffer.alloc(44 + count * 4);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + count * 4, 4);
  buffer.write("WAVEfmt ", 8);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(2, 22);
  buffer.writeUInt32LE(RATE, 24);
  buffer.writeUInt32LE(RATE * 4, 28);
  buffer.writeUInt16LE(4, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(count * 4, 40);
  for (let i = 0; i < count; i += 1) {
    const fade = Math.min(1, (count - i) / (RATE * 1.2));
    // tanh rounds off peaks instead of clipping them.
    buffer.writeInt16LE(Math.tanh(left[i] * fade * 1.15) * 29_000, 44 + i * 4);
    buffer.writeInt16LE(Math.tanh(right[i] * fade * 1.15) * 29_000, 46 + i * 4);
  }
  return buffer;
}
