"use client";

import { ArrowUp, Check } from "lucide-react";
import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";

import AnimatedSwitch from "@/registry/sonaui/animated-switch/animated-switch";
import DotOrbitShader from "@/registry/sonaui/dot-orbit-shader/dot-orbit-shader";
import FluidSlider from "@/registry/sonaui/fluid-slider/fluid-slider";
import HoldToDeleteButton from "@/registry/sonaui/hold-to-delete-button/hold-to-delete-button";
import Marquee from "@/registry/sonaui/marquee/marquee";
import MeshGradientShader from "@/registry/sonaui/mesh-gradient-shader/mesh-gradient-shader";
import MorphSurface from "@/registry/sonaui/morph-surface/morph-surface";
import RadialCardMarquee from "@/registry/sonaui/radial-card-marquee/radial-card-marquee";
import SpinningText from "@/registry/sonaui/spinning-text/spinning-text";

import details from "../../../public/agent/components/fluid-tabs.json";
import { ease, mix, pulse, seeded, span, tween } from "../reel/timing";
import styles from "./film.module.css";
import { Enlarged, lean, settle } from "./shots";
import { Backlight, MORPH_SCALE, Shot, SURFACE, Tag, Words } from "./stage";
import { BEAT } from "./timeline";

const BARS = [0.42, 0.6, 0.5, 0.78, 0.66, 0.9, 1];

export function MorphShot({ time }: { time: number }) {
  const state = BEAT.states.filter((at) => time >= at).length;
  const [busy, , stats] = BEAT.states;
  const content = [
    <div
      key="idle"
      className="flex h-[60px] w-[168px] items-center justify-center gap-2.5 font-medium text-[21px]"
    >
      <ArrowUp className="size-5" />
      Publish
    </div>,
    <div
      key="busy"
      className="flex h-[92px] w-[330px] flex-col justify-center gap-3.5 px-8"
    >
      <div className="font-medium text-[19px]">Publishing…</div>
      <div className="h-2 overflow-hidden rounded-full bg-white/12">
        <div
          className="h-full rounded-full bg-[#4d7dff]"
          style={{
            width: `${ease.inOut(span(time, busy + 0.1, busy + 1.4)) * 100}%`,
          }}
        />
      </div>
    </div>,
    <div
      key="done"
      className="flex h-[104px] w-[350px] items-center gap-5 px-6"
    >
      <div className="grid size-14 place-items-center rounded-full bg-[#2fbf71]">
        <Check className="size-7" strokeWidth={3} />
      </div>
      <div>
        <div className="font-medium text-[22px]">Published</div>
        <div className="text-[17px] text-white/50">Your site is live</div>
      </div>
    </div>,
    <div
      key="stats"
      className="flex h-[220px] w-[430px] flex-col justify-between p-7"
    >
      <div className="font-medium text-[21px]">Visits this week</div>
      <div className="flex h-[118px] items-end gap-3">
        {BARS.map((height, index) => (
          <div
            key={height}
            className="flex-1 rounded-lg bg-[linear-gradient(180deg,#7fa2ff,#2447f2)]"
            style={{
              height: `${tween(time, stats + 0.12 + index * 0.06, stats + 0.95 + index * 0.06) * height * 100}%`,
            }}
          />
        ))}
      </div>
    </div>,
  ][state];

  return (
    <Shot drift={0} time={time} from={BEAT.morph} to={BEAT.type}>
      <Backlight />
      <Words
        text="One surface. Every state."
        time={time}
        start={BEAT.morph + 0.55}
        top={190}
        step={0.018}
      />
      <div style={{ opacity: time < BEAT.morph + 0.7 ? 0 : 1 }}>
        <Enlarged scale={MORPH_SCALE} y={640}>
          <MorphSurface.Root
            className={styles.morph}
            transition={{ type: "spring", bounce: 0.24, duration: 0.55 }}
            value={String(state)}
          >
            {content}
          </MorphSurface.Root>
        </Enlarged>
      </div>
      <Tag
        name="MorphSurface"
        time={time}
        start={BEAT.morph + 1.1}
        end={BEAT.type + 1}
        top={930}
      />
    </Shot>
  );
}

const ROWS = [
  { text: "Tap Drag Swipe", speed: 620, look: styles.outline },
  { text: "Hold Slide Flick", speed: 860, look: "text-white" },
  { text: "Sona UI", speed: 1240, look: "text-[#4d7dff]" },
  { text: "Morph Spin Settle", speed: 860, look: "text-white" },
  { text: "Press Pull Release", speed: 620, look: styles.outline },
];

export function TypeShot({ time }: { time: number }) {
  return (
    <Shot drift={0.12} time={time} from={BEAT.type} to={BEAT.hold}>
      <div
        className="absolute flex flex-col justify-center"
        style={{
          inset: "-300px -500px",
          transform: `perspective(1600px) rotateX(${tween(time, BEAT.type, BEAT.hold, { start: 30, end: 12, easing: ease.soft })}deg) rotateZ(-8deg)`,
        }}
      >
        {ROWS.map(({ text, speed, look }, index) => (
          <Marquee
            key={text}
            className={`whitespace-nowrap font-bold text-[250px] leading-[1.12] tracking-[-0.05em] ${look}`}
            direction={index % 2 ? "right" : "left"}
            gap="90px"
            speed={speed}
          >
            {text}
          </Marquee>
        ))}
      </div>
      <Tag
        plate
        name="Marquee"
        time={time}
        start={BEAT.type + 0.3}
        end={BEAT.hold + 1}
      />
    </Shot>
  );
}

export function HoldShot({ time }: { time: number }) {
  const root = useRef<HTMLDivElement>(null);
  const pressed = time >= BEAT.press && time < BEAT.accordion;
  useEffect(() => {
    if (!pressed) return;
    root.current
      ?.querySelector("button")
      ?.dispatchEvent(
        new KeyboardEvent("keydown", { bubbles: true, key: "Enter" }),
      );
  }, [pressed]);

  const tension = span(time, BEAT.press, BEAT.held) ** 2;
  const holding = time < BEAT.held ? tension : 0;
  const burst = span(time, BEAT.held, BEAT.held + 0.9);
  // The frame trembles as the hold fills, then kicks once when it lands.
  const kick = pulse(time, BEAT.held, BEAT.held + 0.35, {
    rise: 0.03,
    fall: 0.3,
  });
  const shake = holding * 5;
  return (
    <Shot time={time} from={BEAT.hold} to={BEAT.accordion}>
      <Backlight opacity={1 - tension * 0.6} />
      <div
        className="absolute inset-0"
        style={{
          opacity: time < BEAT.held ? tension : 1 - burst * 0.5,
          background: `radial-gradient(46% 52% at 50% 58%, ${time < BEAT.held ? "rgba(255,52,58,0.42)" : "rgba(40,200,110,0.4)"}, transparent 75%)`,
        }}
      />
      <Words
        text="Feedback you can feel."
        time={time}
        start={BEAT.hold + 0.1}
        top={210}
        step={0.014}
      />
      {[0, 0.14, 0.28].map((delay) => {
        const p = ease.out(
          span(time, BEAT.held + delay, BEAT.held + delay + 0.9),
        );
        return (
          <div
            key={delay}
            className="absolute rounded-full border-[#4be08d]"
            style={{
              left: 960,
              top: 620,
              width: 720 + p * 900,
              height: 180 + p * 900,
              borderWidth: 4 * (1 - p),
              opacity: p > 0 ? (1 - p) * 0.8 : 0,
              transform: "translate(-50%, -50%)",
            }}
          />
        );
      })}
      <div
        ref={root}
        className="absolute inset-0"
        style={{
          transform: `translate(${Math.sin(time * 91) * shake}px, ${Math.cos(time * 77) * shake}px) scale(${1 + holding * 0.06 + kick * 0.08})`,
        }}
      >
        <Enlarged scale={3.7} y={620}>
          <HoldToDeleteButton
            holdDuration={(BEAT.held - BEAT.press) * 1000}
            successDuration={9000}
          />
        </Enlarged>
      </div>
      <Tag
        name="HoldToDeleteButton"
        time={time}
        start={BEAT.hold + 0.3}
        end={BEAT.accordion + 1}
      />
    </Shot>
  );
}

const COLORS = ["#0a1030", "#2447f2", "#8fb0ff", "#5a2bff", "#0f1a5c"];

export function ShaderShot({ time }: { time: number }) {
  const orbit = time >= BEAT.orbit;
  const pop = tween(time, BEAT.orbit, BEAT.orbit + 0.8, {
    start: 1.25,
    end: 1,
  });
  return (
    <Shot drift={0.08} time={time} from={BEAT.shader} to={BEAT.radial}>
      <div
        className="absolute inset-0"
        style={
          {
            "--card-radius": `${tween(time, BEAT.shader, BEAT.shader + 0.55, { start: 160, end: 0 })}px`,
          } as CSSProperties
        }
      >
        {!orbit && (
          <MeshGradientShader
            className="absolute inset-0 rounded-(--card-radius)"
            colors={COLORS}
            distortion={0.9}
            speed={2.6}
            swirl={0.7}
          />
        )}
        {time >= BEAT.orbit - 0.4 && (
          <div
            className="absolute inset-0"
            style={{ opacity: orbit ? 1 : 0, transform: `scale(${pop})` }}
          >
            <DotOrbitShader
              className="absolute inset-0 rounded-none"
              colorBack="#05060c"
              colors={["#2447f2", "#7fa2ff", "#ffffff", "#5a2bff"]}
              size={0.55}
              speed={3}
              spreading={0.9}
            />
            <div className="absolute inset-0 bg-[radial-gradient(48%_42%_at_50%_48%,rgba(5,6,12,0.86),transparent)]" />
          </div>
        )}
      </div>
      <Words
        text="Shaders, included."
        time={time}
        start={BEAT.shader + 0.25}
        top={400}
        size={190}
        step={0.02}
      />
      <Tag
        plate
        name={orbit ? "DotOrbitShader" : "MeshGradientShader"}
        time={time}
        start={BEAT.shader + 0.3}
        end={BEAT.radial + 1}
      />
    </Shot>
  );
}

/** Abstract artwork, one motif per card. */
function artwork(index: number) {
  const hue = [226, 252, 212, 268, 236, 200, 244][index];
  const motif = [
    '<circle cx="150" cy="140" r="78"/><circle cx="215" cy="190" r="78" opacity=".55"/>',
    '<rect x="70" y="70" width="180" height="46" rx="23"/><rect x="70" y="136" width="180" height="46" rx="23" opacity=".6"/><rect x="70" y="202" width="110" height="46" rx="23" opacity=".35"/>',
    '<path d="M40 210 C100 60 160 300 290 90" fill="none" stroke="#fff" stroke-width="34" stroke-linecap="round"/>',
    '<circle cx="160" cy="160" r="96" fill="none" stroke="#fff" stroke-width="30" stroke-dasharray="420 200" stroke-linecap="round"/>',
    '<rect x="80" y="80" width="160" height="160" rx="44" transform="rotate(18 160 160)"/>',
    '<path d="M70 230V150M130 230V90M190 230V170M250 230V70" stroke="#fff" stroke-width="34" stroke-linecap="round"/>',
    '<circle cx="90" cy="160" r="30"/><circle cx="160" cy="160" r="44" opacity=".75"/><circle cx="246" cy="160" r="30" opacity=".5"/>',
  ][index];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl(${hue} 100% 72%)"/><stop offset="1" stop-color="hsl(${hue + 14} 88% 38%)"/></linearGradient></defs><rect width="320" height="320" fill="url(#g)"/><g fill="#fff" fill-opacity=".92">${motif}</g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const CARDS = [
  "Dialog",
  "Menu",
  "Motion",
  "Spin",
  "Surface",
  "Slider",
  "Tabs",
].map((label, index) => ({ label, alt: label, image: artwork(index) }));

export function RadialShot({ time }: { time: number }) {
  return (
    <Shot drift={0.1} time={time} from={BEAT.radial} to={BEAT.wall}>
      <Backlight />
      <div
        className="absolute inset-0"
        style={{
          transform: `translateY(190px) rotate(${tween(time, BEAT.radial, BEAT.wall, { start: -7, end: 5, easing: ease.soft })}deg) scale(1.15)`,
        }}
      >
        <RadialCardMarquee
          className="h-[1080px]"
          items={CARDS}
          pauseOnHover={false}
          speed={1.5}
        />
      </div>
      <Words
        text="Made to move."
        time={time}
        start={BEAT.radial + 0.2}
        top={70}
        size={140}
      />
      <Tag
        plate
        name="RadialCardMarquee"
        time={time}
        start={BEAT.radial + 0.3}
        end={BEAT.wall + 1}
        top={940}
      />
    </Shot>
  );
}

const TILES = Array.from({ length: 48 }, (_, index) => ({
  id: `tile-${index}`,
  kind: Math.floor(seeded(index * 5.9 + 3) * 5),
  offset: seeded(index * 2.3 + 7),
}));

const BLUE_TILE = { background: "linear-gradient(160deg, #4d7dff, #1f3fe0)" };

/** Live components, not pictures of them. */
function Tile({
  kind,
  offset,
  time,
}: {
  kind: number;
  offset: number;
  time: number;
}): ReactNode {
  const beat = Math.floor((time + offset * 2) * 2);
  if (kind === 0) {
    return (
      <div style={{ zoom: 2.4 }}>
        <AnimatedSwitch
          aria-label="Switch"
          checked={beat % 2 === 0}
          className="data-[checked]:bg-[#3d6bff] [&>*]:bg-white"
          enableDrag={false}
          size="lg"
        />
      </div>
    );
  }
  if (kind === 1) {
    return (
      <div className={`${styles.slider} w-[330px]`}>
        <FluidSlider
          label="Volume"
          step={0.01}
          formatValue={(value) => `${Math.round(value)}%`}
          value={50 + Math.sin(time * 3.4 + offset * 9) * 38}
        />
      </div>
    );
  }
  if (kind === 2) {
    return (
      <SpinningText
        className="font-medium text-[24px] text-white/85"
        duration={5}
        radius={6}
        reverse={offset > 0.5}
      >
        {"copy it • own it • "}
      </SpinningText>
    );
  }
  if (kind === 3) {
    return (
      <div style={{ zoom: 1.5 }}>
        <HoldToDeleteButton />
      </div>
    );
  }
  return (
    <div
      className={`${styles.indicator} grid h-20 w-60 place-items-center rounded-full! font-medium text-[#0c0e14] text-[26px]`}
      style={{ transform: `scale(${beat % 3 === 0 ? 0.94 : 1})` }}
    >
      Get started
    </div>
  );
}

export function WallShot({ time }: { time: number }) {
  const travel = ease.soft(span(time, BEAT.wall - 0.4, BEAT.physics + 0.4));
  return (
    <Shot drift={0} time={time} from={BEAT.wall} to={BEAT.physics}>
      <div className="absolute inset-0" style={{ perspective: 1500 }}>
        <div
          className="absolute grid grid-cols-6 gap-9"
          style={{
            width: 2900,
            left: -490,
            top: -900,
            filter: "brightness(1.5)",
            transform: `translate3d(${mix(260, -260, travel)}px, ${mix(260, -620, travel)}px, ${mix(-260, 240, travel)}px) rotateX(${mix(50, 38, travel)}deg) rotateZ(${mix(-30, -16, travel)}deg)`,
          }}
        >
          {TILES.map(({ id, kind, offset }) => (
            <div
              key={id}
              className="grid h-[300px] place-items-center overflow-hidden rounded-[44px]"
              style={offset > 0.72 ? { ...SURFACE, ...BLUE_TILE } : SURFACE}
            >
              <Tile kind={kind} offset={offset} time={time} />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(60%_44%_at_50%_50%,rgba(0,0,0,0.92),rgba(0,0,0,0.75)_40%,transparent_85%),linear-gradient(180deg,#000_2%,transparent_24%)]" />
      <Words
        text="From switches to shaders."
        time={time}
        start={BEAT.wall + 0.35}
        top={460}
        size={138}
        step={0.016}
      />
    </Shot>
  );
}

const AGENT_LINES = [
  { key: "name", value: details.name },
  { key: "useWhen", value: details.useWhen[0] },
  { key: "avoidWhen", value: details.avoidWhen[1] },
  { key: "motion", value: details.motion.purpose },
  { key: "reducedMotion", value: details.motion.reducedMotion },
];

/** The library's published metadata for one component, as an agent reads it. */
export function AgentsShot({ time }: { time: number }) {
  const at = BEAT.agents;
  const reading = span(time, at + 1.1, at + 4.4) * AGENT_LINES.length;
  return (
    <Shot drift={0} time={time} from={at} to={BEAT.install}>
      <Backlight opacity={0.8} />
      <Words
        text="Readable by AI agents."
        time={time}
        start={at + 0.15}
        top={130}
        step={0.018}
      />
      <div
        className="absolute"
        style={{
          ...SURFACE,
          left: 200,
          top: 360,
          width: 1520,
          borderRadius: 40,
          padding: "44px 40px",
          fontFamily: "var(--font-geist-mono)",
          fontSize: 28,
          letterSpacing: "-0.03em",
          transform: `perspective(1800px) rotateX(${lean(time, at)}deg) scale(${settle(time, at)})`,
        }}
      >
        {AGENT_LINES.map(({ key, value }, index) => {
          const p = ease.out(
            span(time, at + 0.35 + index * 0.13, at + 1 + index * 0.13),
          );
          const active = Math.max(0, 1 - Math.abs(reading - index - 0.5) * 1.6);
          return (
            <div
              key={key}
              className="flex gap-8 rounded-2xl px-8 py-[22px]"
              style={{
                opacity: p,
                transform: `translateX(${(1 - p) * 90}px)`,
                background: `rgba(61,107,255,${active * 0.3})`,
              }}
            >
              <span className="w-[250px] shrink-0 text-[#7fa2ff]">{key}</span>
              <span className="text-white/85">{value}</span>
            </div>
          );
        })}
      </div>
      <Tag
        name="FluidTabs"
        time={time}
        start={at + 0.6}
        end={BEAT.install + 1}
        top={960}
      />
    </Shot>
  );
}
