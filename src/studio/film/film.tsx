"use client";

import type { CSSProperties } from "react";

import AnimatedSwitch from "@/registry/sonaui/animated-switch/animated-switch";

import { ease, mix, pulse, seeded, span, tween } from "../reel/timing";
import styles from "./film.module.css";
import {
  AccordionShot,
  InstallShot,
  LogoShot,
  PhysicsShot,
  RowShot,
  SliderShot,
  TabsShot,
} from "./shots";
import {
  AgentsShot,
  HoldShot,
  MorphShot,
  RadialShot,
  ShaderShot,
  TypeShot,
  WallShot,
} from "./showcase";
import { Flare, Morph, Motes, Tag, Words } from "./stage";
import { BEAT, cameraAt } from "./timeline";
import { useFilmClock } from "./use-film-clock";

const WIDTH = 1920;
const HEIGHT = 1080;

/** The switch is 80x36 CSS pixels; the world is built at 24 times that. */
const ZOOM = 24;
const PILL_WIDTH = 80 * ZOOM;
const PILL_HEIGHT = 36 * ZOOM;

/** One shape carries the film: light, pill, switch, tabs, row, then the library. */
export function Film() {
  const time = useFilmClock();

  return (
    <div
      data-theme="dark"
      className="fixed left-0 top-0 overflow-hidden bg-black text-white"
      style={{ width: WIDTH, height: HEIGHT, zIndex: 2147483000 }}
    >
      <Motes time={time} />
      {time < 8 && <SwitchShot time={time} />}
      <TabsShot time={time} />
      <RowShot time={time} />
      <MorphShot time={time} />
      <Morph time={time} />
      <TypeShot time={time} />
      <HoldShot time={time} />
      <AccordionShot time={time} />
      <SliderShot time={time} />
      <ShaderShot time={time} />
      <RadialShot time={time} />
      <WallShot time={time} />
      <PhysicsShot time={time} />
      <AgentsShot time={time} />
      <InstallShot time={time} />
      <LogoShot time={time} />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(110% 100% at 50% 46%, transparent 48%, rgba(0,0,0,0.62) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-black"
        style={{ opacity: ease.soft(span(time, 65.1, 65.95)) }}
      />
    </div>
  );
}

function SwitchShot({ time }: { time: number }) {
  const camera = cameraAt(time);
  const lit = ease.soft(span(time, BEAT.flip + 0.08, BEAT.landed + 0.15));
  const macro = pulse(time, 3.2, 6, { rise: 0.7, fall: 0.9 });
  const leave = ease.soft(span(time, BEAT.toTabs - 0.1, BEAT.toTabs + 0.5));

  return (
    <>
      <div className="absolute inset-0" style={{ opacity: 1 - leave }}>
        <Dust time={time} camera={camera} />
      </div>
      <div
        className="absolute left-1/2 top-1/2 h-0 w-0"
        style={{
          transform: `scale(${camera.scale}) translate(${-camera.x}px, ${-camera.y}px)`,
        }}
      >
        <Glow time={time} lit={lit * (1 - leave)} />
        {/* The morphing surface covers the switch before it goes. */}
        {time < BEAT.toTabs + 0.12 && <Pill time={time} lit={lit} />}
      </div>
      <Flare at={0.75} time={time} />
      <EdgeFocus amount={macro} />
      <Words
        text="Every detail."
        time={time}
        start={BEAT.title}
        end={BEAT.toTabs - 0.1}
        top={716}
      />
      <Tag
        name="AnimatedSwitch"
        time={time}
        start={BEAT.title + 0.35}
        end={BEAT.toTabs - 0.1}
      />
    </>
  );
}

function centered(width: number, height: number): CSSProperties {
  return {
    position: "absolute",
    width,
    height,
    left: -width / 2,
    top: -height / 2,
  };
}

/** Light the pill throws into the room behind and beneath it. */
function Glow({ time, lit }: { time: number; lit: number }) {
  const spark = pulse(time, BEAT.spark, 3.4, { rise: 1.2, fall: 1.3 });
  const breathe = 1 + Math.sin(time * 1.7) * 0.03;
  return (
    <>
      <div
        style={{
          ...centered(5200, 3600),
          opacity: spark * 0.5,
          background:
            "radial-gradient(closest-side, rgba(150,180,255,0.55), rgba(70,100,220,0.16) 45%, transparent)",
          transform: `scale(${tween(time, BEAT.spark, BEAT.formed, { start: 0.25, easing: ease.inOut })})`,
        }}
      />
      <div
        style={{
          ...centered(5000, 3300),
          opacity: lit * 0.8,
          background:
            "radial-gradient(closest-side, rgba(56,104,255,0.62), rgba(38,66,220,0.2) 48%, transparent)",
          transform: `translateY(260px) scale(${breathe})`,
        }}
      />
    </>
  );
}

function Pill({ time, lit }: { time: number; lit: number }) {
  // The point stretches into a line first, then the line opens.
  const wide = ease.inOut(span(time, BEAT.open - 0.35, BEAT.formed - 0.35));
  const tall = ease.inOut(span(time, BEAT.open + 0.1, BEAT.formed));
  const birth = ease.out(span(time, BEAT.spark, BEAT.spark + 0.8));
  const cool = ease.soft(span(time, BEAT.formed - 0.25, BEAT.formed + 0.65));
  const width = mix(48 * birth, PILL_WIDTH, wide);
  const height = mix(48 * birth, PILL_HEIGHT, tall);

  // One key light crosses the whole shot, left to right.
  const sweep = tween(time, 2.4, 6.4, {
    start: -0.15,
    end: 0.85,
    easing: ease.soft,
  });
  const rig = { "--lit": lit, "--sweep": sweep } as CSSProperties;

  return (
    <>
      <div style={centered(PILL_WIDTH, PILL_HEIGHT)}>
        <div
          className={styles.rig}
          style={{
            ...rig,
            zoom: ZOOM,
            lineHeight: 0,
            opacity: time > BEAT.formed - 0.3 ? 1 : 0,
          }}
        >
          <AnimatedSwitch
            aria-label="Every detail"
            checked={time >= BEAT.flip}
            enableDrag={false}
            size="lg"
          />
        </div>
      </div>
      <div
        style={{
          ...centered(width, height),
          borderRadius: 9999,
          opacity: 1 - cool,
          background: "linear-gradient(180deg, #fff, #e6ecff)",
          boxShadow:
            "0 0 60px rgba(210,224,255,0.9), 0 0 260px rgba(120,155,255,0.65)",
        }}
      />
    </>
  );
}

const DUST = Array.from({ length: 22 }, (_, i) => ({
  id: `dust-${i}`,
  depth: 0.3 + seeded(i * 3.1) * 0.7,
  x: (seeded(i * 7.7) - 0.5) * 2600,
  y: (seeded(i * 5.3) - 0.5) * 1500,
}));

/** Out-of-focus particles. They shift with the camera, which gives depth. */
function Dust({
  time,
  camera,
}: {
  time: number;
  camera: { scale: number; x: number; y: number };
}) {
  const visible = ease.soft(span(time, 1.2, 3));
  const magnify = 1 + Math.log(camera.scale / 0.15) * 0.28;
  return (
    <div className="absolute left-1/2 top-1/2">
      {DUST.map(({ id, depth, x, y }) => (
        <div
          key={id}
          className="absolute rounded-full"
          style={{
            width: 6 + depth * 20,
            height: 6 + depth * 20,
            opacity: visible * mix(0.2, 0.07, depth),
            background: "#a9bcff",
            filter: `blur(${mix(1.5, 7, depth)}px)`,
            transform: `translate(${(x - camera.x * 0.35 * depth) * magnify}px, ${(y - camera.y * 0.35 * depth - time * 14 * depth) * magnify}px)`,
          }}
        />
      ))}
    </div>
  );
}

/** Shallow depth of field: the edges of frame fall out of focus in macro. */
function EdgeFocus({ amount }: { amount: number }) {
  if (amount <= 0.01) return null;
  const mask =
    "radial-gradient(62% 66% at 50% 50%, transparent 52%, #000 100%)";
  return (
    <div
      className="absolute inset-0"
      style={{
        backdropFilter: `blur(${amount * 16}px)`,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    />
  );
}
