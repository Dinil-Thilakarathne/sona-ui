import { clamp } from "../reel/timing";

/** A small 3D stage built on CSS transforms, so components stay live. */
export const PERSPECTIVE = 2200;

export type Point = { x: number; y: number; z: number };
export type View = {
  focus: Point;
  /** How far the focus point is pulled towards the lens. */
  dolly: number;
  rx: number;
  ry: number;
  rz: number;
};

const RAD = Math.PI / 180;

/** Turns a point around the vertical axis, as CSS `rotateY` does. */
export const turn = ({ x, y, z }: Point, degrees: number): Point => ({
  x: x * Math.cos(degrees * RAD) + z * Math.sin(degrees * RAD),
  y,
  z: -x * Math.sin(degrees * RAD) + z * Math.cos(degrees * RAD),
});

/** Distance towards the lens, using the same rotation order as the CSS. */
export function depthOf(point: Point, { focus, dolly, rx, ry, rz }: View) {
  const x = point.x - focus.x;
  const y = point.y - focus.y;
  const z = point.z - focus.z;
  const x1 = x * Math.cos(rz * RAD) - y * Math.sin(rz * RAD);
  const y1 = x * Math.sin(rz * RAD) + y * Math.cos(rz * RAD);
  const z2 = -x1 * Math.sin(ry * RAD) + z * Math.cos(ry * RAD);
  return dolly + y1 * Math.sin(rx * RAD) + z2 * Math.cos(rx * RAD);
}

/** Screen pixels per world pixel at a depth. */
export const magnifyAt = (depth: number) =>
  PERSPECTIVE / Math.max(60, PERSPECTIVE - depth);

export const worldTransform = ({ focus, dolly, rx, ry, rz }: View) =>
  `translateZ(${dolly}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) translate3d(${-focus.x}px, ${-focus.y}px, ${-focus.z}px)`;

export interface Lens {
  /** Blur in world pixels. */
  blur: number;
  opacity: number;
}

/** Focus falls off either side of the focus plane; near the lens, things fade. */
export function lensAt(depth: number, view: View, strength = 1): Lens {
  const away = Math.max(0, Math.abs(depth - view.dolly) - 220);
  return {
    blur: (Math.min(30, away * 0.026) * strength) / magnifyAt(depth),
    opacity: clamp((PERSPECTIVE - depth - 120) / 380),
  };
}
