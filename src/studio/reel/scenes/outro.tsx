"use client";

import { Camera, Motes, Title } from "../stage";
import { REEL_WIDTH, ease, mix, span, tween } from "../timing";

// src/registry/sonaui holds 59 directories, two of which (sona-motion,
// sona-utils) are shared primitives rather than components.
const COMPONENT_COUNT = 57;

/**
 * Shot 8 — the number.
 *
 * The counter is derived from reel time rather than driven by a counter
 * library, so it lands on its final value on an exact frame. Digits that
 * settle a frame or two late are the kind of thing nobody can name but
 * everybody feels.
 */
export function CountScene({ time }: { time: number }) {
  const p = ease.out(span(time, 0.5, 2.6));
  const value = Math.round(p * COMPONENT_COUNT);
  const settled = p >= 1;

  return (
    <Camera scale={mix(1.1, 1.0, ease.inOut(span(time, 0, 5.1)))}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 45%, rgba(91,140,255,0.18), transparent 72%)",
          opacity: tween(time, 0, 1, { easing: ease.soft }),
        }}
      />
      <Motes time={time} count={18} />

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div
          className="font-sans font-medium leading-none tracking-tighter tabular-nums"
          style={{
            fontSize: 320,
            // A barely-there overshoot as the number lands. 1.5% is enough to
            // register as weight and small enough not to read as a bounce.
            transform: `scale(${settled ? mix(1.015, 1, ease.out(span(time, 2.6, 3.1))) : 1})`,
            opacity: ease.out(span(time, 0.3, 1.0)),
          }}
        >
          {value}
        </div>
        <Title
          text="components. One install."
          time={time}
          start={2.5}
          stagger={0.08}
          className="mt-6 text-center font-sans text-[46px] font-medium tracking-tight text-white/75"
        />
      </div>
    </Camera>
  );
}

/**
 * Shot 9 — close.
 *
 * The install command types in on a character cadence tied to reel time, then
 * the frame settles and holds for a beat before the fade. The hold matters:
 * cutting on the last motion gives the viewer nothing to leave with.
 */
export function CloseScene({ time }: { time: number }) {
  const command = "npx shadcn@latest add sonaui.com/r/magnetic-dock";
  const typed = command.slice(
    0,
    Math.floor(ease.inOut(span(time, 0.7, 2.9)) * command.length),
  );
  const caretVisible = Math.floor(time * 2) % 2 === 0 || time < 2.9;

  const lift = ease.out(span(time, 0, 1.0));

  return (
    <Camera scale={mix(1.05, 1.0, ease.inOut(span(time, 0, 4.1)))}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-14">
        <div
          className="font-sans text-[92px] font-medium tracking-tight"
          style={{
            opacity: lift,
            transform: `translate3d(0, ${(1 - lift) * 24}px, 0)`,
          }}
        >
          sonaui.com
        </div>

        <div
          className="flex items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.04] px-9 py-6 font-mono text-[28px] text-white/80 backdrop-blur-xl"
          style={{
            opacity: ease.out(span(time, 0.5, 1.4)),
            transform: `scale(${mix(0.97, 1, ease.out(span(time, 0.5, 1.6)))})`,
          }}
        >
          <span className="text-white/35">$</span>
          <span>{typed}</span>
          <span
            className="inline-block h-[1.1em] w-[2px] bg-white/70"
            style={{ opacity: caretVisible ? 1 : 0 }}
          />
        </div>

        <div
          className="font-mono text-[15px] uppercase tracking-[0.36em] text-white/35"
          style={{ opacity: tween(time, 3.0, 3.9, { easing: ease.soft }) }}
        >
          MIT licensed · Open source
        </div>
      </div>

      {/* A final sweep, mirroring the title shot, to bookend the cut. */}
      <div
        className="pointer-events-none absolute inset-y-0 w-[460px] mix-blend-overlay"
        style={{
          left: mix(-500, REEL_WIDTH + 200, ease.inOut(span(time, 2.6, 4.1))),
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)",
        }}
      />
    </Camera>
  );
}
