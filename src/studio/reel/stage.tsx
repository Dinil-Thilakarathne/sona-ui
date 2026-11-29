"use client";

import { type CSSProperties, type ReactNode, useMemo } from "react";

import { cn } from "@/lib/sona-utils";

import {
  REEL_HEIGHT,
  REEL_WIDTH,
  ease,
  mix,
  seeded,
  span,
  tween,
} from "./timing";

/**
 * The fixed 1920x1080 stage every scene is composed inside.
 *
 * Laying out against a constant size rather than the viewport is what lets the
 * same composition render at 1080p for review and 4K for the master: the
 * renderer only changes the device scale factor.
 */
export function Stage({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-sona-reel=""
      className={cn(
        "fixed inset-0 z-50 overflow-hidden bg-[#050507] text-white",
        className,
      )}
      style={{ width: REEL_WIDTH, height: REEL_HEIGHT }}
    >
      {children}
    </div>
  );
}

/**
 * A scene layer. Composites at `opacity` and is skipped when fully
 * transparent, so inactive shots cost nothing to render.
 */
export function Layer({
  opacity,
  children,
  className,
  style,
}: {
  opacity: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  if (opacity <= 0.001) return null;
  return (
    <div
      className={cn("absolute inset-0", className)}
      style={{ opacity, ...style }}
    >
      {children}
    </div>
  );
}

/**
 * A virtual camera.
 *
 * Every shot sits on a slow continuous move — a push, a drift, a tilt. It is
 * the cheapest way to make a web page read as footage: static framing is the
 * single strongest tell that something was screen-recorded. Kept under 6% of
 * frame width so it never becomes the subject.
 */
export function Camera({
  children,
  scale = 1,
  x = 0,
  y = 0,
  rotate = 0,
  blur = 0,
}: {
  children: ReactNode;
  scale?: number;
  x?: number;
  y?: number;
  rotate?: number;
  blur?: number;
}) {
  return (
    <div
      className="absolute inset-0 origin-center will-change-transform"
      style={{
        transform: `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rotate}deg)`,
        filter: blur > 0.01 ? `blur(${blur}px)` : undefined,
      }}
    >
      {children}
    </div>
  );
}

/**
 * A standard camera push for a shot, derived from its local time. Shots use
 * this instead of hand-tuning so the reel's movement stays consistent.
 */
export function cameraPush(
  localTime: number,
  duration: number,
  options: { from?: number; to?: number; drift?: number } = {},
) {
  const { from = 1.06, to = 1.0, drift = 14 } = options;
  const p = ease.inOut(span(localTime, 0, duration));
  return {
    scale: mix(from, to, p),
    x: mix(-drift, drift, p) * 0.5,
    y: mix(drift * 0.3, -drift * 0.3, p),
  };
}

/**
 * Title type.
 *
 * Reveals per word from behind a mask, which is the detail that separates
 * considered motion typography from a fade-in. Tracking tightens slightly as
 * the word settles — a trick borrowed from optical sizing, and the reason the
 * type feels like it lands rather than stops.
 */
export function Title({
  text,
  time,
  start = 0,
  className,
  stagger = 0.075,
  align = "center",
}: {
  text: string;
  time: number;
  start?: number;
  className?: string;
  stagger?: number;
  align?: "center" | "left";
}) {
  // Words repeat within a line, so neither the word nor the index alone is a
  // stable key. The character offset is unique and stays stable across
  // re-renders of the same string.
  let offset = 0;
  const words = text.split(" ").map((word) => {
    const key = `${offset}-${word}`;
    offset += word.length + 1;
    return { word, key };
  });

  return (
    <div
      className={cn(
        "flex flex-wrap gap-x-[0.28em]",
        align === "center" ? "justify-center" : "justify-start",
        className,
      )}
    >
      {words.map(({ word, key }, index) => {
        const local = time - start - index * stagger;
        const p = ease.out(span(local, 0, 0.9));
        return (
          <span
            key={key}
            className="inline-block overflow-hidden"
            style={{ paddingBottom: "0.12em", marginBottom: "-0.12em" }}
          >
            <span
              className="inline-block will-change-transform"
              style={{
                transform: `translate3d(0, ${(1 - p) * 110}%, 0)`,
                letterSpacing: `${mix(0.04, -0.012, p)}em`,
                opacity: Math.min(1, p * 1.6),
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
}

/** Small caps label used to name each component on screen. */
export function Caption({
  text,
  time,
  start = 0,
  end,
}: {
  text: string;
  time: number;
  start?: number;
  end?: number;
}) {
  const inP = ease.out(span(time, start, start + 0.6));
  const outP = end === undefined ? 0 : ease.in(span(time, end - 0.4, end));
  const opacity = Math.min(inP, 1 - outP);
  if (opacity <= 0.001) return null;

  return (
    <div
      className="absolute bottom-[88px] left-[96px] font-mono text-[15px] uppercase tracking-[0.34em] text-white/55"
      style={{
        opacity,
        transform: `translate3d(0, ${(1 - inP) * 14}px, 0)`,
      }}
    >
      {text}
    </div>
  );
}

/**
 * Film grain and vignette.
 *
 * Both are the finishing pass that stops the frame looking like a browser
 * window. The grain is a static SVG noise tile rather than per-frame noise:
 * animated grain fights the h.264 encoder and inflates the file for no visible
 * gain at this scale.
 */
export function FilmTreatment({ time }: { time: number }) {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 mix-blend-soft-light"
        style={{
          opacity: 0.22,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "160px 160px",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(118% 92% at 50% 48%, transparent 44%, rgba(0,0,0,0.72) 100%)",
        }}
      />
      {/* The open and close breathe in from black; everything between is held. */}
      <div
        className="pointer-events-none absolute inset-0 bg-black"
        style={{
          opacity: Math.max(
            1 - ease.soft(span(time, 0.15, 1.4)),
            ease.soft(span(time, 44.2, 45)),
          ),
        }}
      />
    </>
  );
}

/**
 * Drifting light motes. Parallax without a subject — they give the empty
 * regions of frame something to track, which reads as depth.
 */
export function Motes({ time, count = 26 }: { time: number; count?: number }) {
  // Built once per count so each mote carries its own identity and position
  // instead of being keyed by its place in the array.
  const motes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: `mote-${i}`,
        depth: 0.35 + seeded(i * 3.1) * 0.65,
        x: seeded(i * 7.7) * REEL_WIDTH,
        phase: seeded(i * 2.3) * REEL_HEIGHT,
      })),
    [count],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {motes.map(({ id, depth, x, phase }) => {
        const drift =
          ((time * 10 * depth + phase) % (REEL_HEIGHT + 120)) - 60;
        return (
          <div
            key={id}
            className="absolute rounded-full bg-white"
            style={{
              left: x,
              top: REEL_HEIGHT - drift,
              width: mix(1.5, 4, depth),
              height: mix(1.5, 4, depth),
              opacity: mix(0.05, 0.22, depth) * tween(time, 1.2, 3),
              filter: `blur(${mix(1.2, 0, depth)}px)`,
            }}
          />
        );
      })}
    </div>
  );
}
