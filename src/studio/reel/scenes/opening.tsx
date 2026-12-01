"use client";

import MeshGradientShader from "@/registry/sonaui/mesh-gradient-shader/mesh-gradient-shader";

import { Camera, Motes, Title } from "../stage";
import { REEL_HEIGHT, REEL_WIDTH, ease, mix, span, tween } from "../timing";

/**
 * Shot 1 — cold open.
 *
 * A single point of light opens into the mesh gradient, which then recedes
 * behind the wordmark. The whole shot is one continuous expansion: nothing
 * cuts, nothing pops. That restraint is the point — it buys the reel the
 * credibility to move fast later.
 */
export function OpeningScene({ time }: { time: number }) {
  // The light point: a hairline that blooms into a disc.
  const seedScale = tween(time, 0.4, 2.6, {
    start: 0,
    end: 1,
    easing: ease.inOut,
  });
  const seedFade = 1 - ease.soft(span(time, 2.0, 3.0));

  // The gradient is revealed by a growing circular mask rather than a fade,
  // so it reads as light spilling outward instead of a layer turning on.
  const revealRadius = tween(time, 1.1, 3.6, {
    start: 0,
    end: 86,
    easing: ease.out,
  });

  const gradientFade = ease.soft(span(time, 1.1, 2.4)) * mix(1, 0.34, ease.soft(span(time, 2.8, 4.2)));

  const push = {
    scale: mix(1.18, 1.0, ease.inOut(span(time, 0.6, 4.6))),
  };

  return (
    <Camera scale={push.scale}>
      <div
        className="absolute inset-0"
        style={{
          opacity: gradientFade,
          clipPath: `circle(${revealRadius}% at 50% 52%)`,
        }}
      >
        <MeshGradientShader
          className="h-full w-full"
          colors={["#5b8cff", "#8b5cf6", "#0b1026", "#22d3ee", "#1e1b4b"]}
          distortion={0.65}
          swirl={0.55}
          grainOverlay={0.12}
          speed={0.45}
        />
        <div className="absolute inset-0 bg-[#050507]/45" />
      </div>

      {/* The seed of light. */}
      <div
        className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
        style={{
          width: mix(2, 420, seedScale),
          height: mix(2, 420, seedScale),
          opacity: seedFade * 0.9,
          filter: `blur(${mix(0, 90, seedScale)}px)`,
        }}
      />

      <Motes time={time} />

      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{
          transform: `translate3d(0, ${mix(26, 0, ease.out(span(time, 2.5, 4.0)))}px, 0)`,
        }}
      >
        <Title
          text="sona ui"
          time={time}
          start={2.5}
          stagger={0.1}
          className="font-sans text-[148px] font-medium leading-[0.95] tracking-tight"
        />
        <div
          className="mt-8 h-px bg-white/30"
          style={{
            width: tween(time, 3.4, 4.5, { start: 0, end: 420 }),
          }}
        />
      </div>
    </Camera>
  );
}

/**
 * Shot 2 — the claim.
 *
 * Deliberately plain: one line of type on near-black, so the component shots
 * that follow land against silence rather than against more motion.
 */
export function TitleScene({ time }: { time: number }) {
  const lineLift = ease.out(span(time, 1.9, 3.1));

  return (
    <Camera scale={mix(1.04, 1.0, ease.inOut(span(time, 0, 3.9)))}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 42%, rgba(91,140,255,0.16), transparent 70%)",
          opacity: tween(time, 0, 1.2, { easing: ease.soft }),
        }}
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-[180px]">
        <Title
          text="Motion, as a dependency."
          time={time}
          start={0.25}
          stagger={0.085}
          className="text-center font-sans text-[104px] font-medium leading-[1.05] tracking-tight"
        />
        <div
          className="mt-12 max-w-[760px] text-center font-sans text-[24px] leading-relaxed text-white/50"
          style={{
            opacity: lineLift,
            transform: `translate3d(0, ${(1 - lineLift) * 22}px, 0)`,
          }}
        >
          Fifty-seven components that already know how to move. Copy one in and
          it behaves.
        </div>
      </div>

      {/* A single light sweep across the type, timed to the last word landing. */}
      <div
        className="pointer-events-none absolute inset-y-0 w-[520px] mix-blend-overlay"
        style={{
          left: mix(-600, REEL_WIDTH + 200, ease.inOut(span(time, 1.3, 2.9))),
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
          opacity: 0.8,
          height: REEL_HEIGHT,
        }}
      />
    </Camera>
  );
}
