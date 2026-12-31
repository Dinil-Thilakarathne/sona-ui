"use client";

import { Blinds, Fan, Lamp, Pause, Plus, Speaker } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import AnimatedSwitch from "@/registry/sonaui/animated-switch/animated-switch";
import Button from "@/registry/sonaui/button/button";
import FluidSlider from "@/registry/sonaui/fluid-slider/fluid-slider";
import FluidTabs from "@/registry/sonaui/fluid-tabs/fluid-tabs";
import MeshGradientShader from "@/registry/sonaui/mesh-gradient-shader/mesh-gradient-shader";
import SpinningText from "@/registry/sonaui/spinning-text/spinning-text";

import { bezier, clamp, ease, mix, pulse, span, tween } from "../reel/timing";
import styles from "./film.module.css";
import { curve } from "./timeline";
import { useFilmClock } from "./use-film-clock";

export const ASSEMBLY_DURATION = 10;

const PERSPECTIVE = 2200;
const FLIP = 0.95;
const FRONT = 8.5;

type Point = { x: number; y: number; z: number };
type Pose = Point & { rx: number; ry: number; rz: number };

interface Piece {
  id: string;
  /** Shown while the piece is in the air. */
  tag?: string;
  /** Resting place on the window, measured from its centre. */
  at: { x: number; y: number };
  width: number;
  height: number;
  radius: number;
  from: Pose;
  /** When it touches down. */
  land: number;
  content: (time: number) => ReactNode;
}

const lit = (time: number) => ease.soft(span(time, FLIP + 0.1, FLIP + 1.1));
const level = (time: number) =>
  72 -
  ease.inOut(span(time, 5.7, 6.5)) * 44 +
  ease.inOut(span(time, 6.7, 7.7)) * 54;

const ROOMS = ["Living room", "Kitchen", "Bedroom"].map((title) => ({
  value: title,
  title,
}));

const device = (
  name: string,
  detail: string,
  Icon: typeof Lamp,
  isOn: (time: number) => boolean,
) =>
  function Device(time: number) {
    const on = isOn(time);
    return (
      <div className="flex h-full flex-col justify-between p-6">
        <div className="flex items-start justify-between">
          <div
            className="grid size-14 place-items-center rounded-full transition-colors duration-500"
            style={{
              background: on ? "#ffe3c2" : "#e9edf4",
              color: on ? "#e8730c" : "#7b8497",
            }}
          >
            <Icon className="size-7" strokeWidth={1.8} />
          </div>
          <AnimatedSwitch
            aria-label={name}
            checked={on}
            className={styles.lightSwitch}
            enableDrag={false}
            size="lg"
          />
        </div>
        <div>
          <div className="font-medium text-[24px] tracking-[-0.03em]">
            {name}
          </div>
          <div className="text-[18px] text-[#7b8497] tracking-[-0.02em]">
            {on ? detail : "Off"}
          </div>
        </div>
      </div>
    );
  };

const BARS = [0.42, 0.66, 0.5, 0.82, 0.6, 0.94, 0.72];

const PIECES: Piece[] = [
  {
    id: "lamp",
    tag: "AnimatedSwitch",
    at: { x: 275, y: -212 },
    width: 270,
    height: 208,
    radius: 34,
    from: { x: 420, y: -330, z: 760, rx: 10, ry: 26, rz: -7 },
    land: 4.9,
    content: device("Floor lamp", "Warm white", Lamp, (time) => time >= FLIP),
  },
  {
    id: "hero",
    tag: "MeshGradientShader",
    at: { x: -294, y: -96 },
    width: 820,
    height: 440,
    radius: 40,
    from: { x: -900, y: -420, z: -900, rx: 38, ry: -48, rz: 16 },
    land: 3.5,
    content: (time) => (
      <div className="relative h-full overflow-hidden rounded-[inherit] text-white">
        <MeshGradientShader
          className="absolute inset-0 rounded-none"
          colors={["#ff9a5a", "#ff5c7a", "#7b4dff", "#ffd29a"]}
          distortion={0.85}
          speed={1.6}
          style={{
            filter: `saturate(${mix(0.25, 1.1, lit(time))}) brightness(${mix(0.62, 1.12, (lit(time) * level(time)) / 100)})`,
          }}
          swirl={0.55}
        />
        <div className="absolute inset-0 flex flex-col justify-between p-10">
          <div className="font-medium text-[26px] tracking-[-0.02em]">
            Evening
          </div>
          <div className="flex items-end justify-between">
            <div className="font-medium text-[150px] leading-[0.8] tracking-[-0.07em]">
              21°
            </div>
            <div className="text-right font-medium text-[24px] leading-[1.35] tracking-[-0.02em]">
              Sunset, 18:42
              <br />
              Lights follow the sky
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "speaker",
    at: { x: 569, y: -212 },
    width: 270,
    height: 208,
    radius: 34,
    from: { x: 1250, y: -620, z: 240, rx: -30, ry: -52, rz: 22 },
    land: 4.1,
    content: device("Speaker", "Playing", Speaker, (time) => time >= 6.1),
  },
  {
    id: "fan",
    at: { x: 275, y: 20 },
    width: 270,
    height: 208,
    radius: 34,
    from: { x: 260, y: 760, z: 520, rx: 52, ry: 20, rz: -18 },
    land: 4.35,
    content: device("Fan", "Low", Fan, (time) => time >= 6.45),
  },
  {
    id: "blinds",
    at: { x: 569, y: 20 },
    width: 270,
    height: 208,
    radius: 34,
    from: { x: 1500, y: 180, z: -300, rx: 18, ry: -66, rz: 12 },
    land: 4.6,
    content: device("Blinds", "Open", Blinds, () => false),
  },
  {
    id: "slider",
    tag: "FluidSlider",
    at: { x: -469, y: 268.5 },
    width: 470,
    height: 241,
    radius: 34,
    from: { x: -1150, y: 640, z: 640, rx: 34, ry: 44, rz: 14 },
    land: 3.85,
    content: (time) => (
      <div className="flex h-full flex-col justify-between p-7">
        <div>
          <div className="font-medium text-[24px] tracking-[-0.03em]">
            Lighting
          </div>
          <div className="text-[18px] text-[#7b8497] tracking-[-0.02em]">
            Three lamps
          </div>
        </div>
        <div className={styles.lightSlider} style={{ zoom: 1.3 }}>
          <FluidSlider
            className="max-w-none"
            formatValue={(value) => `${Math.round(value)}%`}
            label="Brightness"
            step={0.01}
            value={level(time)}
          />
        </div>
      </div>
    ),
  },
  {
    id: "energy",
    at: { x: -47, y: 268.5 },
    width: 326,
    height: 241,
    radius: 34,
    from: { x: -200, y: 980, z: -500, rx: 62, ry: -16, rz: -24 },
    land: 4.2,
    content: (time) => (
      <div className="flex h-full flex-col justify-between p-7">
        <div className="flex items-baseline justify-between font-medium text-[24px] tracking-[-0.03em]">
          Energy
          <span className="text-[#7b8497] text-[18px]">8.4 kWh</span>
        </div>
        <div className="flex h-[118px] items-end gap-2.5">
          {BARS.map((height, index) => (
            <div
              key={height}
              className="flex-1 rounded-[9px]"
              style={{
                height: `${tween(time, 4.5 + index * 0.07, 5.6 + index * 0.07) * height * 100}%`,
                background:
                  index === 5
                    ? "linear-gradient(180deg,#ff9a5a,#ff5c7a)"
                    : "#dfe5ef",
              }}
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "music",
    at: { x: 422, y: 268.5 },
    width: 564,
    height: 241,
    radius: 34,
    from: { x: 1050, y: 900, z: 900, rx: 40, ry: -30, rz: 20 },
    land: 4.75,
    content: (time) => (
      <div className="flex h-full items-center gap-9 p-7">
        <div className="relative grid size-[184px] shrink-0 place-items-center rounded-full bg-[#14161d] text-white">
          <SpinningText
            className="absolute! font-medium text-[15px] text-white/80"
            duration={9}
            radius={5}
          >
            {"now playing • side a • "}
          </SpinningText>
          <div className="size-16 rounded-full bg-[linear-gradient(150deg,#ff9a5a,#ff5c7a_55%,#7b4dff)]" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-medium text-[28px] tracking-[-0.03em]">
            Slow Light
          </div>
          <div className="text-[19px] text-[#7b8497] tracking-[-0.02em]">
            Living room
          </div>
          <div className="mt-6 flex items-center gap-5">
            <div className="grid size-14 place-items-center rounded-full bg-[#14161d] text-white">
              <Pause className="size-6" fill="currentColor" strokeWidth={0} />
            </div>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#e3e8f1]">
              <div
                className="h-full rounded-full bg-[#14161d]"
                style={{ width: `${38 + time * 1.4}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "tabs",
    tag: "FluidTabs",
    at: { x: 90, y: -369 },
    width: 492,
    height: 60,
    radius: 20,
    from: { x: 160, y: -1000, z: 420, rx: -48, ry: 14, rz: 9 },
    land: 4.5,
    content: (time) => (
      <FluidTabs
        activeIndicatorClassName={styles.lightIndicator}
        ariaLabel="Rooms"
        listClassName={styles.lightTabs}
        size="lg"
        tabs={ROOMS}
        value={ROOMS[time >= 8.95 ? 1 : 0].value}
      />
    ),
  },
  {
    id: "button",
    tag: "Button",
    at: { x: 604, y: -369 },
    width: 200,
    height: 60,
    radius: 30,
    from: { x: 1500, y: -900, z: 700, rx: -20, ry: -58, rz: -16 },
    land: 4.8,
    content: () => (
      <Button className="size-full! rounded-full! bg-[#14161d]! text-[20px]! text-white! tracking-[-0.02em]">
        <Plus className="size-5" />
        Add device
      </Button>
    ),
  },
];

const FLIGHT = 2.7;
const REST = 24;
const glide = bezier(0.55, 0, 0.12, 1);

/** Drifts, flies a curved path in, then settles with a small give. */
function poseAt({ at, from, land }: Piece, time: number, index: number): Pose {
  const p = glide(span(time, land - FLIGHT, land));
  const free = 1 - p;
  const drift = Math.sin(time * 0.9 + index * 1.7) * free;
  const after = Math.max(0, time - land + 0.35);
  const give = after > 0 ? Math.exp(-after * 6) * Math.sin(after * 11) * 26 : 0;
  // Turns finish a little before the travel does, so pieces dock flat.
  const turn = 1 - glide(span(time, land - FLIGHT, land - 0.15));
  return {
    x: mix(from.x, at.x, p) + drift * 14,
    y: mix(from.y, at.y, p) + drift * 20,
    z: mix(from.z, REST, p) + Math.sin(p * Math.PI) * 260 - give,
    rx: from.rx * turn + drift * 3,
    ry: from.ry * turn + drift * 4,
    rz: from.rz * turn,
  };
}

const camera = {
  dolly: curve([
    [0, 2015],
    [1.4, 1960],
    [2.4, 1300],
    [3.5, 300],
    [4.7, -60],
    [6, 400],
    [7, 420],
    [FRONT, 0],
    [ASSEMBLY_DURATION, 60],
  ]),
  rx: curve([
    [0, 6],
    [1.5, 14],
    [3.4, 30],
    [5.2, 48],
    [6.6, 34],
    [FRONT, 0],
  ]),
  ry: curve([
    [0, -40],
    [1.5, -20],
    [3.4, 18],
    [5.2, 10],
    [6.6, -14],
    [FRONT, 0],
  ]),
  rz: curve([
    [0, 5],
    [1.5, 2],
    [3.4, -10],
    [5.2, -26],
    [6.6, -9],
    [FRONT, 0],
  ]),
  /** From the first switch to the whole window. */
  leave: curve([
    [2, 0],
    [4.3, 1],
  ]),
  x: curve([
    [3.8, 0],
    [5.6, -260],
    [6.9, 230],
    [FRONT, 0],
  ]),
  y: curve([
    [3.8, 0],
    [5.6, 60],
    [6.9, 40],
    [FRONT, 0],
  ]),
  aperture: curve([
    [0, 1],
    [3, 0.8],
    [4.6, 0.35],
    [7, 0.45],
    [FRONT, 0],
  ]),
};

const RAD = Math.PI / 180;

/** Distance towards the lens, using the same rotation order as the CSS. */
function depthOf(point: Point, focus: Point, view: Pose) {
  const x = point.x - focus.x;
  const y = point.y - focus.y;
  const z = point.z - focus.z;
  const x1 = x * Math.cos(view.rz * RAD) - y * Math.sin(view.rz * RAD);
  const y1 = x * Math.sin(view.rz * RAD) + y * Math.cos(view.rz * RAD);
  const z2 = -x1 * Math.sin(view.ry * RAD) + z * Math.cos(view.ry * RAD);
  return view.z + y1 * Math.sin(view.rx * RAD) + z2 * Math.cos(view.rx * RAD);
}

/**
 * Chrome paints 3D content once at its flat size, so close-ups need their
 * layout enlarged and the transform to shrink it back.
 */
const detailAt = (index: number, time: number) =>
  index > 0 || time >= 3 ? 2 : time < 2.2 ? 10 : 5;

const LAYERS = [1, 2, 3, 4, 5, 6, 7, 8];

/** A slab with real thickness, built from stacked edges behind a live face. */
function Slab({
  piece,
  pose,
  blur,
  opacity,
  time,
  detail,
}: {
  piece: Piece;
  pose: Pose;
  blur: number;
  opacity: number;
  time: number;
  detail: number;
}) {
  const { width, height, radius } = piece;
  const filter = blur > 0.15 ? `blur(${blur}px)` : undefined;
  const tag = piece.tag
    ? pulse(time, piece.land - 2.1, piece.land - 0.7, { rise: 0.35, fall: 0.3 })
    : 0;
  // The highlight slides across the face as the slab turns.
  const shine = 50 + pose.ry * 1.6 - pose.rx * 0.8;
  return (
    <div
      className="absolute"
      style={{
        transformStyle: "preserve-3d",
        transform: `translate3d(${pose.x}px, ${pose.y}px, ${pose.z}px) rotateX(${pose.rx}deg) rotateY(${pose.ry}deg) rotateZ(${pose.rz}deg) scale3d(${1 / detail}, ${1 / detail}, ${1 / detail})`,
      }}
    >
      <div
        className="absolute"
        style={{
          zoom: detail,
          width,
          height,
          left: -width / 2,
          top: -height / 2,
          transformStyle: "preserve-3d",
        }}
      >
        {LAYERS.map((layer) => (
          <div
            key={layer}
            className="absolute inset-0"
            style={{
              borderRadius: radius,
              background: "linear-gradient(135deg, #f7f9fd, #aeb9cc 90%)",
              filter,
              opacity,
              transform: `translateZ(${-layer * 1.7}px)`,
            }}
          />
        ))}
        <div
          className="absolute inset-0"
          style={
            {
              borderRadius: radius,
              filter,
              opacity,
              background: `linear-gradient(${120 + pose.ry}deg, #fff ${shine - 40}%, #eef2f8 ${shine + 60}%)`,
              boxShadow:
                "inset 0 0 0 1px rgba(255,255,255,0.95), inset 0 -1px 1px rgba(120,135,165,0.28)",
            } as CSSProperties
          }
        >
          {piece.content(time)}
        </div>
        {tag > 0 && (
          <div
            className="absolute -top-14 left-3 whitespace-nowrap text-[#14161d]"
            style={{
              opacity: tag * opacity,
              filter,
              transform: "translateZ(30px)",
              fontFamily: "var(--font-geist-mono)",
              fontSize: 27,
              letterSpacing: "-0.03em",
            }}
          >
            <span className="text-[#ef6a2c]">{"<"}</span>
            {piece.tag}
            <span className="text-[#ef6a2c]">{" />"}</span>
          </div>
        )}
      </div>
    </div>
  );
}

const WINDOW = { width: 1480, height: 850, radius: 56 };

/** Live components fly together into one finished app, on white. */
export function Assembly() {
  const time = useFilmClock(ASSEMBLY_DURATION);

  const poses = PIECES.map((piece, index) => poseAt(piece, time, index));
  const first = poses[0];
  const away = camera.leave(time);
  const view: Pose = {
    x: 0,
    y: 0,
    z: camera.dolly(time),
    rx: camera.rx(time),
    ry: camera.ry(time),
    rz: camera.rz(time),
  };
  // Opens on the switch itself, in the corner of the first tile.
  const focus: Point = {
    x: mix(first.x + 70, camera.x(time), away),
    y: mix(first.y - 62, camera.y(time), away),
    z: mix(first.z, 0, away),
  };
  const plate = ease.out(span(time, 1.9, 3.5));
  const glow = lit(time);

  return (
    <div
      data-theme="light"
      className="fixed left-0 top-0 overflow-hidden text-[#14161d]"
      style={{
        width: 1920,
        height: 1080,
        zIndex: 2147483000,
        fontFamily: "var(--font-geist-sans)",
        perspective: PERSPECTIVE,
        background:
          "radial-gradient(75% 85% at 50% 38%, #fff 30%, #eef2f8 72%, #dbe2ee)",
      }}
    >
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          transformStyle: "preserve-3d",
          transform: `translateZ(${view.z}px) rotateX(${view.rx}deg) rotateY(${view.ry}deg) rotateZ(${view.rz}deg) translate3d(${-focus.x}px, ${-focus.y}px, ${-focus.z}px)`,
        }}
      >
        <Window glow={glow} time={time} visible={plate} />
        {PIECES.map((piece, index) => {
          const { x, y, z } = poses[index];
          const height = Math.max(0, z);
          const near = plate * (1 - span(height, 60, 620));
          return (
            <div
              key={piece.id}
              className="absolute"
              style={{
                width: piece.width,
                height: piece.height,
                left: -piece.width / 2,
                top: -piece.height / 2,
                borderRadius: piece.radius,
                background: "rgb(58 76 118)",
                opacity: near * mix(0.26, 0.1, span(height, REST, 400)),
                filter: `blur(${10 + height * 0.16}px)`,
                transform: `translate3d(${x + height * 0.18}px, ${y + 8 + height * 0.35}px, 1px)`,
              }}
            />
          );
        })}
        {PIECES.map((piece, index) => {
          const pose = poses[index];
          const depth = depthOf(pose, focus, view);
          const room = PERSPECTIVE - depth;
          if (room < 90) return null;
          const magnify = PERSPECTIVE / room;
          const away = Math.max(0, Math.abs(depth - view.z) - 170);
          const soft = Math.min(26, away * 0.028) * camera.aperture(time);
          return (
            <Slab
              key={piece.id}
              detail={detailAt(index, time)}
              blur={index === 0 && time < 2.4 ? 0 : soft / magnify}
              opacity={clamp((room - 90) / 260)}
              piece={piece}
              pose={pose}
              time={time}
            />
          );
        })}
      </div>
      <div
        className="absolute inset-x-0 bottom-7 text-center font-medium text-[34px] tracking-[-0.03em]"
        style={{
          opacity: ease.soft(span(time, 8.7, 9.3)),
          transform: `translateY(${tween(time, 8.7, 9.5, { start: 18, end: 0 })}px)`,
        }}
      >
        Built with Sona UI
      </div>
    </div>
  );
}

/** The glass plate everything docks onto. */
function Window({
  glow,
  time,
  visible,
}: {
  glow: number;
  time: number;
  visible: number;
}) {
  if (visible <= 0) return null;
  const { width, height, radius } = WINDOW;
  const box: CSSProperties = {
    width,
    height,
    left: -width / 2,
    top: -height / 2,
    borderRadius: radius,
  };
  const sweep = mix(-30, 130, ease.inOut(span(time, 5, 7.4)));
  const rise = (1 - visible) * -500;
  return (
    <>
      <div
        className="absolute bg-[#3a4c76]"
        style={{
          ...box,
          opacity: 0.24 * visible,
          filter: "blur(70px)",
          transform: "translate3d(36px, 90px, -150px)",
        }}
      />
      {LAYERS.map((layer) => (
        <div
          key={layer}
          className="absolute"
          style={{
            ...box,
            opacity: visible,
            background: "linear-gradient(135deg, #fff, #b9c5d9 60%, #eef3fb)",
            transform: `translateZ(${rise - layer * 2.4}px)`,
          }}
        />
      ))}
      <div
        className="absolute overflow-hidden"
        style={{
          ...box,
          opacity: visible,
          background: "linear-gradient(150deg, #f7f9fd, #e6ebf4)",
          boxShadow:
            "inset 0 0 0 2px rgba(255,255,255,0.95), inset 0 0 60px rgba(255,255,255,0.9)",
          transform: `translateZ(${rise}px)`,
        }}
      >
        {/* Colour from the hero spills onto the glass once the lamp is on. */}
        <div
          className="absolute rounded-full bg-[linear-gradient(120deg,#ff9a5a,#ff5c7a_50%,#7b4dff)]"
          style={{
            left: 0,
            top: 60,
            width: 900,
            height: 560,
            filter: "blur(70px)",
            opacity: glow * 0.5 * ease.soft(span(time, 2.6, 3.6)),
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(105deg, transparent ${sweep - 16}%, rgba(255,255,255,0.95) ${sweep}%, transparent ${sweep + 16}%)`,
          }}
        />
        <div className="absolute left-9 top-[26px] font-medium text-[44px] tracking-[-0.045em]">
          Good evening
        </div>
      </div>
    </>
  );
}
