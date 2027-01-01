import type { CSSProperties, ReactNode } from "react";

import { ease, mix, pulse, seeded, span, tween } from "../reel/timing";
import { BEAT } from "./timeline";

/** The dark material shared by every surface in the film. */
export const SURFACE: CSSProperties = {
  background: "linear-gradient(180deg, #1c1e26, #101116)",
  boxShadow:
    "inset 0 1px 0 rgba(255,255,255,0.14), inset 0 0 0 1px rgba(255,255,255,0.05), 0 50px 120px rgba(0,0,0,0.6)",
};

export type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
  radius: number;
};

export const TABS_SCALE = 2.6;
export const TABS_RECT: Rect = {
  x: 960,
  y: 610,
  width: 500 * TABS_SCALE,
  height: 52 * TABS_SCALE,
  radius: 14 * TABS_SCALE,
};

export const ROW_SCALE = 2;
export const ROW_RECT: Rect = {
  x: 960,
  y: 610,
  width: 640 * ROW_SCALE,
  height: 104 * ROW_SCALE,
  radius: 24 * ROW_SCALE,
};

/** Where the opening camera leaves the switch. */
const SWITCH_RECT: Rect = {
  x: 960,
  y: 426,
  width: 662,
  height: 298,
  radius: 149,
};

export const MORPH_SCALE = 2.1;
const BUTTON_RECT: Rect = {
  x: 960,
  y: 640,
  width: 168 * MORPH_SCALE,
  height: 60 * MORPH_SCALE,
  radius: 30 * MORPH_SCALE,
};

const MORPHS = [
  { at: BEAT.toTabs, from: SWITCH_RECT, to: TABS_RECT },
  { at: BEAT.toRow, from: TABS_RECT, to: ROW_RECT },
  { at: BEAT.morph, from: ROW_RECT, to: BUTTON_RECT },
];

/** The one surface that travels between components. */
export function Morph({ time }: { time: number }) {
  return MORPHS.map(({ at, from, to }) => {
    if (time < at - 0.2 || time > at + 1.2) return null;
    const p = ease.inOut(span(time, at, at + 0.8));
    const cover = ease.soft(span(time, at - 0.15, at + 0.08));
    const reveal = ease.soft(span(time, at + 0.7, at + 1));
    const width = mix(from.width, to.width, p);
    const height = mix(from.height, to.height, p);
    return (
      <div
        key={at}
        className="absolute"
        style={{
          ...SURFACE,
          boxShadow: `${SURFACE.boxShadow}, 0 0 ${120 * p * (1 - p) * 4}px rgba(70,112,255,${0.75 * p * (1 - p) * 4})`,
          width,
          height,
          left: mix(from.x, to.x, p) - width / 2,
          top: mix(from.y, to.y, p) - height / 2,
          borderRadius: mix(from.radius, to.radius, p),
          opacity: Math.min(cover, 1 - reveal),
        }}
      />
    );
  });
}

/** Letters come into focus one after another, then leave together. */
export function Words({
  text,
  time,
  start,
  end = Number.POSITIVE_INFINITY,
  top,
  size = 124,
  step = 0.028,
  className = "",
}: {
  text: string;
  time: number;
  start: number;
  end?: number;
  top: number;
  size?: number;
  step?: number;
  className?: string;
}) {
  const leave = ease.soft(span(time, end - 0.35, end));
  if (time < start || leave >= 1) return null;
  return (
    <div
      className={`absolute inset-x-0 flex justify-center whitespace-pre font-medium ${className}`}
      style={{
        top,
        fontFamily: "var(--font-geist-sans)",
        fontSize: size,
        lineHeight: 1.2,
        letterSpacing: "-0.045em",
        opacity: 1 - leave,
        filter: leave > 0 ? `blur(${leave * 14}px)` : undefined,
        transform: `translateY(${-leave * 24}px)`,
      }}
    >
      {text.split("").map((letter, index) => {
        const p = ease.out(span(time - start - index * step, 0, 0.95));
        return (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed string
            key={index}
            style={{
              opacity: p,
              filter: p < 0.999 ? `blur(${(1 - p) * 16}px)` : undefined,
              transform: `translateY(${(1 - p) * 34}px)`,
            }}
          >
            {letter}
          </span>
        );
      })}
    </div>
  );
}

/** Names the component on screen the way it is written in code. */
export function Tag({
  name,
  time,
  start,
  end,
  top = 900,
  plate = false,
}: {
  name: string;
  time: number;
  start: number;
  end: number;
  top?: number;
  /** Backs the tag, for shots that fill the frame. */
  plate?: boolean;
}) {
  const p = Math.min(
    ease.out(span(time, start, start + 0.5)),
    1 - ease.soft(span(time, end - 0.25, end)),
  );
  if (p <= 0) return null;
  return (
    <div
      className="absolute inset-x-0 text-center"
      style={{
        top,
        opacity: p,
        fontFamily: "var(--font-geist-mono)",
        fontSize: 40,
      }}
    >
      <span
        className={
          plate
            ? "inline-block rounded-full bg-[#101218] px-10 py-3 shadow-[0_12px_50px_rgba(0,0,0,0.6)]"
            : undefined
        }
      >
        <span className="text-[#7fa2ff]">{"<"}</span>
        <span className="text-white/85">{name}</span>
        <span className="text-[#7fa2ff]">{" />"}</span>
      </span>
    </div>
  );
}

/** Soft blue light behind a component. */
export function Backlight({ opacity = 1 }: { opacity?: number }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        opacity,
        background:
          "radial-gradient(52% 58% at 50% 60%, rgba(44,82,230,0.42), rgba(24,42,140,0.16) 52%, transparent 78%)",
      }}
    />
  );
}

/**
 * How the camera moves through each cut. The outgoing and incoming shots share
 * one direction, so a cut reads as a single fast move.
 */
const WHIPS = new Map<number, "left" | "up" | "zoom">([
  [BEAT.type, "left"],
  [BEAT.hold, "zoom"],
  [BEAT.accordion, "up"],
  [BEAT.slider, "left"],
  [BEAT.shader, "zoom"],
  [BEAT.radial, "zoom"],
  [BEAT.wall, "left"],
  [BEAT.physics, "up"],
  [BEAT.agents, "up"],
  [BEAT.install, "left"],
]);

function whip(time: number, from: number, to: number): CSSProperties {
  const into = WHIPS.get(from);
  const out = WHIPS.get(to);
  const arrive = into ? 1 - ease.out(span(time, from, from + 0.6)) : 0;
  const leave = out ? span(time, to - 0.2, to) ** 3 : 0;
  const direction = leave > 0 ? out : into;
  // Positive while arriving, negative while leaving.
  const travel = leave > 0 ? -leave : arrive;
  if (!direction || travel === 0) return {};
  // Shorter and softer on the way out, or the shutter samples show as steps.
  const leaving = travel < 0;
  const blur = Math.abs(travel) * (direction === "zoom" || leaving ? 18 : 8);
  return {
    filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
    transform:
      direction === "left"
        ? `translateX(${travel * (leaving ? 460 : 1100)}px)`
        : direction === "up"
          ? `translateY(${travel * (leaving ? 320 : 700)}px)`
          : `scale(${1 - travel * (leaving ? 0.45 : 0.3)})`,
  };
}

/** Mounts a shot slightly early, so it has measured itself before it shows. */
export function Shot({
  time,
  from,
  to,
  drift = 0.04,
  children,
}: {
  time: number;
  from: number;
  to: number;
  /** How far the camera pushes in over the shot. */
  drift?: number;
  children: ReactNode;
}) {
  if (time < from - 0.4 || time >= to) return null;
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ opacity: time >= from ? 1 : 0 }}
    >
      <div className="absolute inset-0" style={whip(time, from, to)}>
        <div
          className="absolute inset-0"
          style={{
            transform: drift
              ? `scale(${1 + drift * span(time, from, to)})`
              : undefined,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/** A thin anamorphic flare, as a point of light becomes a line. */
export function Flare({
  time,
  at,
  y = 540,
}: {
  time: number;
  at: number;
  y?: number;
}) {
  const power = pulse(time, at, at + 1.75, { rise: 0.7, fall: 0.95 });
  if (power <= 0.001) return null;
  return (
    <div
      className="absolute left-1/2"
      style={{
        top: y,
        width: 1700,
        height: 3,
        opacity: power * 0.75,
        background:
          "linear-gradient(90deg, transparent, rgba(110,150,255,0.55) 32%, #fff 50%, rgba(110,150,255,0.55) 68%, transparent)",
        filter: "blur(1.2px)",
        transform: `translate(-50%, -50%) scaleX(${tween(time, at, at + 1.45, { start: 0.1 })})`,
      }}
    />
  );
}

const MOTES = Array.from({ length: 34 }, (_, i) => ({
  id: `mote-${i}`,
  depth: 0.25 + seeded(i * 2.9 + 1) * 0.75,
  x: seeded(i * 6.1 + 4) * 2200,
  y: seeded(i * 3.7 + 9) * 1300,
}));

/** Particles behind every shot. They surge sideways and up with each cut. */
export function Motes({ time }: { time: number }) {
  const visible = ease.soft(span(time, BEAT.toTabs, BEAT.toTabs + 1));
  if (visible <= 0) return null;
  let x = time * 16;
  let y = time * 12;
  for (const [at, direction] of WHIPS) {
    const surge = ease.inOut(span(time, at - 0.3, at + 0.6));
    if (direction === "left") x += surge * 700;
    else y += surge * 460;
  }
  return (
    <div className="absolute inset-0" style={{ opacity: visible }}>
      {MOTES.map((mote) => {
        const wrap = (value: number, size: number) =>
          (((value % size) + size) % size) - 140;
        const size = 4 + mote.depth * 16;
        return (
          <div
            key={mote.id}
            className="absolute rounded-full bg-[#a9bcff]"
            style={{
              width: size,
              height: size,
              opacity: mix(0.3, 0.1, mote.depth),
              filter: `blur(${mix(0.8, 6, mote.depth)}px)`,
              transform: `translate(${wrap(mote.x - x * mote.depth, 2200)}px, ${wrap(mote.y - y * mote.depth, 1300)}px)`,
            }}
          />
        );
      })}
    </div>
  );
}
