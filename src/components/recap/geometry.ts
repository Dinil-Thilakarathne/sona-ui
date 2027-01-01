/** Pure math behind the recap's motion, kept apart so it can be tested. */

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function lerp(from: number, to: number, progress: number) {
  return from + (to - from) * progress;
}

/** 0 below `from`, 1 above `to`, eased at both ends. */
export function smoothstep(from: number, to: number, value: number) {
  const t = clamp((value - from) / (to - from), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Interpolates by ratio, so a zoom keeps the same apparent speed throughout. */
export function zoom(from: number, to: number, progress: number) {
  return from * (to / from) ** progress;
}

const round = (value: number) => Math.round(value * 100) / 100;

/** The Sona star: four quarter arcs curving inward between four points. */
export function starPath(cx: number, cy: number, rx: number, ry: number) {
  const [left, right] = [round(cx - rx), round(cx + rx)];
  const [top, bottom] = [round(cy - ry), round(cy + ry)];
  const [x, y] = [round(cx), round(cy)];
  const arc = `A${round(rx)} ${round(ry)} 0 0 0 `;
  return `M${x} ${top}${arc}${right} ${y}${arc}${x} ${bottom}${arc}${left} ${y}${arc}${x} ${top}Z`;
}

/**
 * The horizontal radius at which a centered star hides a rectangle of the given
 * half size. `aspect` is the star's height over its width.
 */
export function coverRadius(halfWidth: number, halfHeight: number, aspect = 1) {
  const a = halfWidth;
  const b = halfHeight / aspect;
  return a + b + Math.sqrt(2 * a * b);
}

/**
 * A smooth, never-reversing curve through the given points (monotone cubic),
 * with its inverse. The year line uses it to linger on busy weeks and glide
 * over empty ones, and to turn a dragged day back into a scroll position.
 */
export function createWarp(points: readonly (readonly [number, number])[]) {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const last = points.length - 1;
  const slopes = xs
    .slice(0, last)
    .map((x, i) => (ys[i + 1] - ys[i]) / (xs[i + 1] - x));
  const tangents = xs.map((_, i) => {
    if (i === 0) return slopes[0];
    if (i === last) return slopes[last - 1];
    const before = slopes[i - 1];
    const after = slopes[i];
    return before * after <= 0 ? 0 : (2 * before * after) / (before + after);
  });

  const at = (x: number) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[last]) return ys[last];
    let i = 0;
    while (x > xs[i + 1]) i += 1;
    const width = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / width;
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * ys[i] +
      (t3 - 2 * t2 + t) * width * tangents[i] +
      (3 * t2 - 2 * t3) * ys[i + 1] +
      (t3 - t2) * width * tangents[i + 1]
    );
  };

  const invert = (y: number) => {
    let low = xs[0];
    let high = xs[last];
    for (let i = 0; i < 40; i += 1) {
      const middle = (low + high) / 2;
      if (at(middle) < y) low = middle;
      else high = middle;
    }
    return (low + high) / 2;
  };

  return { at, invert };
}

/** Lays `count` cells over a scene in reading order, one center per cell. */
export function gridCenters(count: number, width: number, height: number) {
  const columns = Math.max(1, Math.ceil(Math.sqrt((count * width) / height)));
  const rows = Math.ceil(count / columns);
  const cellWidth = width / columns;
  const cellHeight = height / rows;
  return {
    cell: Math.min(cellWidth, cellHeight),
    centers: Array.from({ length: count }, (_, index) => ({
      x: ((index % columns) + 0.5) * cellWidth,
      y: (Math.floor(index / columns) + 0.5) * cellHeight,
    })),
  };
}
