"use client";

import { Archive, ArrowUp, Check, Trash2 } from "lucide-react";
import { MotionConfig } from "motion/react";
import { type ReactNode, useEffect, useLayoutEffect, useRef } from "react";

import AnimatedSwitch from "@/registry/sonaui/animated-switch/animated-switch";
import FluidSlider from "@/registry/sonaui/fluid-slider/fluid-slider";
import FluidTabs from "@/registry/sonaui/fluid-tabs/fluid-tabs";
import HoldToDeleteButton from "@/registry/sonaui/hold-to-delete-button/hold-to-delete-button";
import MeshGradientShader from "@/registry/sonaui/mesh-gradient-shader/mesh-gradient-shader";
import MorphSurface from "@/registry/sonaui/morph-surface/morph-surface";
import { SwipeActionRow } from "@/registry/sonaui/swipe-action-row/swipe-action-row";

import catalog from "../../../public/agent/catalog.json";
import { clamp, ease, mix, pulse, seeded, span, tween } from "../reel/timing";
import styles from "./film.module.css";
import {
  CUE,
  FLIGHTS,
  JOURNEY_DURATION,
  STATIONS,
  type StationName,
  viewAt,
} from "./path";
import { Line, Slab } from "./space";
import {
  depthOf,
  type Lens,
  lensAt,
  magnifyAt,
  PERSPECTIVE,
  type Point,
  turn,
  type View,
  worldTransform,
} from "./space-math";
import { useFilmClock } from "./use-film-clock";

const WARM = ["#ff6f2e", "#ffa256"] as const;

interface StationProps {
  time: number;
  lens: Lens;
  view: View;
  /** Screen pixels per world pixel, for Motion's layout measurements. */
  scale: number;
}

function Tag({
  name,
  at,
  time,
  start,
  end,
  lens,
  color = "#7b8497",
}: StationProps & {
  name: string;
  at: Point;
  start: number;
  end?: number;
  color?: string;
}) {
  return (
    <Line
      at={at}
      color={color}
      end={end}
      lens={lens}
      mono
      size={34}
      start={start}
      step={0.015}
      text={`<${name} />`}
      time={time}
    />
  );
}

const sway = (time: number, seed: number, amount = 1) => ({
  rx: Math.sin(time * 0.9 + seed) * 2.4 * amount,
  ry: Math.cos(time * 0.7 + seed * 2) * 3.2 * amount,
});

function SwitchStation(props: StationProps) {
  const { time, lens } = props;
  const on = time >= CUE.flip;
  const glow = ease.soft(span(time, CUE.flip + 0.05, CUE.flip + 0.9));
  // The press sinks the whole switch, then it springs back.
  const press = pulse(time, CUE.flip - 0.18, CUE.flip + 0.3, {
    rise: 0.16,
    fall: 0.3,
  });
  return (
    <>
      <div
        className="absolute rounded-full"
        style={{
          width: 1300,
          height: 900,
          left: -650,
          top: -450,
          background: `radial-gradient(closest-side, rgba(255,138,70,${0.62 * glow}), transparent)`,
          transform: "translateZ(-168px)",
        }}
      />
      <Slab
        at={{ x: 0, y: 0, z: 60 - press * 46 }}
        detail={time < 2.4 ? 3 : 2}
        edge={on ? "linear-gradient(120deg,#ff9a5e,#d9531a)" : undefined}
        height={216}
        lens={lens}
        radius={108}
        thickness={4}
        width={480}
        {...sway(time, 0, 0.7)}
      >
        <div style={{ zoom: 6 }}>
          <AnimatedSwitch
            aria-label="Switch"
            checked={on}
            className={styles.lightSwitch}
            enableDrag={false}
            size="lg"
          />
        </div>
      </Slab>
      <Line
        at={{ x: 345, y: -126, z: -165 }}
        lens={lens}
        size={236}
        start={1.75}
        text="Every"
        time={time}
      />
      <Line
        at={{ x: 345, y: 122, z: -165 }}
        color={WARM}
        lens={lens}
        size={236}
        start={1.95}
        text="detail."
        time={time}
      />
      <Tag
        {...props}
        at={{ x: -150, y: 215, z: -165 }}
        name="AnimatedSwitch"
        start={2.2}
      />
    </>
  );
}

const TABS = ["Tabs", "Dialogs", "Sliders", "Menus"].map((title) => ({
  value: title,
  title,
}));

function TabsStation(props: StationProps) {
  const { time, lens, scale } = props;
  const scaleRef = useRef(scale);
  scaleRef.current = scale;
  // Motion measures on screen, so give it back the distance to the lens.
  const toLocal = useRef((point: { x: number; y: number }) => ({
    x: point.x / scaleRef.current / 2,
    y: point.y / scaleRef.current / 2,
  }));
  const active = CUE.tabs.filter((at) => time >= at).length;
  return (
    <>
      <Line
        at={{ x: -510, y: -318, z: -165 }}
        lens={lens}
        size={168}
        start={6.1}
        text="Animated React"
        time={time}
      />
      <Line
        at={{ x: -510, y: -140, z: -165 }}
        color={["#ff7a3d", "#ff5c7a"]}
        lens={lens}
        size={168}
        start={6.35}
        text="components."
        time={time}
      />
      <MotionConfig transformPagePoint={toLocal.current}>
        <Slab
          at={{ x: 0, y: 120, z: 40 }}
          detail={3}
          height={120}
          lens={lens}
          radius={40}
          thickness={3}
          width={1000}
          {...sway(time, 1.3, 0.5)}
        >
          <div style={{ zoom: 2 }}>
            <FluidTabs
              activeIndicatorClassName={styles.warmIndicator}
              ariaLabel="Component types"
              listClassName={styles.wideTabs}
              size="lg"
              tabs={TABS}
              value={TABS[active].value}
            />
          </div>
        </Slab>
      </MotionConfig>
      <Tag
        {...props}
        at={{ x: -490, y: 260, z: -165 }}
        name="FluidTabs"
        start={6.6}
      />
    </>
  );
}

const ROW_ZOOM = 1.55;

/** The finger, in station space: pull, change of mind, pull again. */
const handAt = (time: number) =>
  330 -
  ease.soft(span(time, CUE.grab + 0.08, CUE.reverse - 0.03)) * 330 +
  ease.soft(span(time, CUE.reverse, CUE.pull - 0.03)) * 250 -
  ease.soft(span(time, CUE.pull, CUE.release)) * 300;

function RowStation(props: StationProps) {
  const { time, lens } = props;
  const root = useRef<HTMLDivElement>(null);
  const pressed = useRef(false);
  const down = time >= CUE.grab && time < CUE.release;
  const hand = handAt(time);

  useLayoutEffect(() => {
    const target = root.current?.querySelector('[data-slot="swipe-content"]');
    const send = (type: string) =>
      target?.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          cancelable: true,
          button: type === "pointermove" ? -1 : 0,
          buttons: type === "pointerup" ? 0 : 1,
          // The row's own pixels, so perspective never bends the drag.
          clientX: 500 + hand / ROW_ZOOM,
          clientY: 300,
          isPrimary: true,
          pointerId: 1,
          pointerType: "mouse",
        }),
      );
    if (down && !pressed.current) send("pointerdown");
    else if (down) send("pointermove");
    else if (pressed.current) send("pointerup");
    pressed.current = down;
  }, [down, hand]);

  const seen = pulse(time, CUE.grab - 0.35, CUE.release + 0.3, {
    rise: 0.25,
    fall: 0.3,
  });
  return (
    <>
      <Line
        at={{ x: 0, y: -165, z: -165 }}
        align="center"
        lens={lens}
        size={262}
        start={9.9}
        text="Interruptible"
        time={time}
      />
      <Line
        at={{ x: 770, y: 255, z: -165 }}
        align="right"
        color={["#ff5c7a", "#c04dff"]}
        lens={lens}
        size={262}
        start={10.6}
        text="by design."
        time={time}
      />
      <div ref={root} style={{ transformStyle: "preserve-3d" }}>
        <Slab
          at={{ x: 0, y: 45, z: 70 }}
          detail={2.5}
          height={104 * ROW_ZOOM}
          lens={lens}
          radius={26 * ROW_ZOOM}
          thickness={3}
          width={640 * ROW_ZOOM}
          {...sway(time, 2.1, 0.5)}
        >
          <div style={{ zoom: ROW_ZOOM }}>
            <SwipeActionRow.Root>
              <SwipeActionRow.Item
                style={{ width: 640, height: 104, borderRadius: 26 }}
              >
                <SwipeActionRow.Actions side="right">
                  <SwipeActionRow.Action className="w-26 bg-[#8a5bff] text-sm text-white">
                    <Archive className="size-5" />
                    Archive
                  </SwipeActionRow.Action>
                  <SwipeActionRow.Action className="w-26 bg-[#ff4d6a] text-sm text-white">
                    <Trash2 className="size-5" />
                    Delete
                  </SwipeActionRow.Action>
                </SwipeActionRow.Actions>
                <SwipeActionRow.Content
                  className="flex h-full items-center gap-5 px-6"
                  style={{
                    background: "linear-gradient(180deg, #fff, #f3f6fb)",
                    borderRadius: 26,
                  }}
                >
                  <div className="size-14 rounded-full bg-[radial-gradient(circle_at_32%_26%,#ffe0c2,#ff8a4c_48%,#ff4d7d)]" />
                  <div>
                    <div className="font-medium text-[22px] tracking-tight">
                      Design review
                    </div>
                    <div className="mt-0.5 text-[#7b8497] text-[17px]">
                      Changes direction the moment you do
                    </div>
                  </div>
                </SwipeActionRow.Content>
              </SwipeActionRow.Item>
            </SwipeActionRow.Root>
          </div>
        </Slab>
      </div>
      <div
        className="absolute rounded-full"
        style={{
          width: 92,
          height: 92,
          left: -46,
          top: -46,
          opacity: seen,
          background: "rgba(20,22,29,0.16)",
          boxShadow:
            "inset 0 0 0 3px rgba(255,255,255,0.9), 0 14px 36px rgba(40,50,90,0.35)",
          transform: `translate3d(${hand}px, 62px, 96px) scale(${mix(1.35, 1, down ? 1 : 0)})`,
        }}
      />
      <Tag
        {...props}
        at={{ x: -745, y: -345, z: -165 }}
        name="SwipeActionRow"
        start={11}
      />
    </>
  );
}

const BARS = [0.42, 0.6, 0.5, 0.78, 0.66, 0.9, 1];
const MORPH_ZOOM = 1.75;

function MorphStation(props: StationProps) {
  const { time, lens } = props;
  const state = CUE.states.filter((at) => time >= at).length;
  const [busy, , stats] = CUE.states;
  const content = [
    <div
      key="idle"
      className="flex h-[72px] w-[204px] items-center justify-center gap-3 font-medium text-[25px]"
    >
      <ArrowUp className="size-6" />
      Publish
    </div>,
    <div
      key="busy"
      className="flex h-[96px] w-[340px] flex-col justify-center gap-3.5 px-8"
    >
      <div className="font-medium text-[20px]">Publishing…</div>
      <div className="h-2 overflow-hidden rounded-full bg-[#e3e8f1]">
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,#ff5c7a,#8a5bff)]"
          style={{
            width: `${ease.inOut(span(time, busy, busy + 0.8)) * 100}%`,
          }}
        />
      </div>
    </div>,
    <div
      key="done"
      className="flex h-[108px] w-[350px] items-center gap-5 px-6"
    >
      <div className="grid size-14 place-items-center rounded-full bg-[#22b573] text-white">
        <Check className="size-7" strokeWidth={3} />
      </div>
      <div>
        <div className="font-medium text-[23px]">Published</div>
        <div className="text-[#7b8497] text-[17px]">Your site is live</div>
      </div>
    </div>,
    <div
      key="stats"
      className="flex h-[232px] w-[430px] flex-col justify-between p-7"
    >
      <div className="font-medium text-[22px]">Visits this week</div>
      <div className="flex h-[126px] items-end gap-3">
        {BARS.map((height, index) => (
          <div
            key={height}
            className="flex-1 rounded-lg bg-[linear-gradient(180deg,#ff7d9a,#8a5bff)]"
            style={{
              height: `${tween(time, stats + 0.1 + index * 0.05, stats + 0.8 + index * 0.05) * height * 100}%`,
            }}
          />
        ))}
      </div>
    </div>,
  ][state];
  return (
    <>
      <Line
        at={{ x: -880, y: -84, z: -165 }}
        lens={lens}
        size={148}
        start={15.55}
        text="One surface."
        time={time}
      />
      <Line
        at={{ x: -880, y: 78, z: -165 }}
        color={["#ff5c7a", "#8a5bff"]}
        lens={lens}
        size={148}
        start={15.8}
        text="Every state."
        time={time}
      />
      <Slab
        at={{ x: 470, y: 0, z: 70 }}
        detail={2.5}
        face={{ background: "none", boxShadow: "none" }}
        height={0}
        lens={lens}
        radius={0}
        thickness={0}
        wall={null}
        width={0}
        {...sway(time, 0.6, 0.8)}
      >
        <div
          className="absolute flex h-0 w-0 items-center justify-center"
          style={{ zoom: MORPH_ZOOM }}
        >
          <div className="shrink-0">
            <MorphSurface.Root
              className={styles.lightMorph}
              transition={{ type: "spring", bounce: 0.26, duration: 0.55 }}
              value={String(state)}
            >
              {content}
            </MorphSurface.Root>
          </div>
        </div>
      </Slab>
      <Tag
        {...props}
        at={{ x: -872, y: 195, z: -165 }}
        name="MorphSurface"
        start={16.1}
      />
    </>
  );
}

const HOLD_ZOOM = 3.4;

function HoldStation(props: StationProps) {
  const { time, lens } = props;
  const root = useRef<HTMLDivElement>(null);
  const pressed = time >= CUE.press;
  useEffect(() => {
    if (!pressed) return;
    root.current
      ?.querySelector("button")
      ?.dispatchEvent(
        new KeyboardEvent("keydown", { bubbles: true, key: "Enter" }),
      );
  }, [pressed]);

  const tension = span(time, CUE.press, CUE.held) ** 1.6;
  const done = time >= CUE.held;
  const kick = pulse(time, CUE.held, CUE.held + 0.45, {
    rise: 0.05,
    fall: 0.38,
  });
  return (
    <>
      <div
        className="absolute"
        style={{
          width: 2300,
          height: 1500,
          left: -1150,
          top: -800,
          opacity: done
            ? mix(1, 0.7, ease.soft(span(time, CUE.held, CUE.held + 1)))
            : tension,
          background: `radial-gradient(closest-side, ${done ? "rgba(60,210,130,0.5)" : "rgba(255,60,80,0.55)"}, transparent)`,
          transform: "translateZ(-168px)",
        }}
      />
      {[0, 0.13, 0.26].map((delay) => {
        const p = ease.out(
          span(time, CUE.held + delay, CUE.held + delay + 1.1),
        );
        if (p <= 0 || p >= 1) return null;
        return (
          <div
            key={delay}
            className="absolute rounded-full border-[#2fc77c]"
            style={{
              width: 660 + p * 1500,
              height: 170 + p * 1500,
              left: -(660 + p * 1500) / 2,
              top: -(170 + p * 1500) / 2 - 70,
              borderWidth: 9 * (1 - p),
              opacity: (1 - p) * 0.9,
              transform: `translateZ(${-60 + p * 260}px)`,
            }}
          />
        );
      })}
      <Slab
        at={{ x: 0, y: -70, z: 70 - tension * 42 + kick * 130 }}
        detail={2.5}
        face={{ background: "none", boxShadow: "none" }}
        height={0}
        lens={lens}
        radius={0}
        thickness={0}
        wall={null}
        width={0}
        {...sway(time, 3.1, 0.7)}
      >
        <div
          ref={root}
          className="absolute flex h-0 w-0 items-center justify-center"
          style={{ zoom: HOLD_ZOOM }}
        >
          <div className={styles.holdBody}>
            <HoldToDeleteButton
              holdDuration={(CUE.held - CUE.press) * 1000}
              successDuration={20000}
            />
          </div>
        </div>
      </Slab>
      <Line
        align="center"
        at={{ x: 0, y: 200, z: -165 }}
        color={["#0f9d5c", "#3ccf8e"]}
        lens={lens}
        size={158}
        start={20.3}
        step={0.018}
        text="Feedback you can feel."
        time={time}
      />
      <Tag
        {...props}
        at={{ x: -215, y: 340, z: -165 }}
        name="HoldToDeleteButton"
        start={20.8}
      />
    </>
  );
}

function SliderStation(props: StationProps) {
  const { time, lens } = props;
  const [from, to] = CUE.slide;
  const value =
    12 +
    ease.inOut(span(time, from, to)) * 78 -
    ease.inOut(span(time, to + 0.15, to + 0.85)) * 16;
  return (
    <>
      <Line
        align="right"
        at={{ x: 620, y: -300, z: -165 }}
        lens={lens}
        size={210}
        start={24.05}
        text="Tuned to"
        time={time}
      />
      <Line
        align="right"
        at={{ x: 620, y: -88, z: -165 }}
        color={["#8a5bff", "#ff7d5a"]}
        lens={lens}
        size={210}
        start={24.3}
        text="feel right."
        time={time}
      />
      <Slab
        at={{ x: 0, y: 170, z: 60 }}
        detail={2.5}
        height={156}
        lens={lens}
        radius={50}
        thickness={3}
        width={1240}
        {...sway(time, 4.4, 0.6)}
      >
        <div
          className={`${styles.lightSlider} p-[10px]`}
          style={{ zoom: 2.6, height: 60 }}
        >
          <FluidSlider
            className="max-w-none"
            formatValue={(next) => `${Math.round(next)}%`}
            label="Smoothness"
            step={0.01}
            value={value}
          />
        </div>
      </Slab>
      <Tag
        {...props}
        at={{ x: -610, y: 325, z: -165 }}
        name="FluidSlider"
        start={24.9}
      />
    </>
  );
}

const TONES = [
  {
    face: { background: "linear-gradient(170deg,#fff,#eef2f8)" },
    edge: undefined,
    text: "#14161d",
  },
  {
    face: { background: "linear-gradient(170deg,#ff8a4a,#ff6f2e)" },
    edge: "linear-gradient(135deg,#ff9a5e,#d9531a)",
    text: "#fff",
  },
  {
    face: { background: "linear-gradient(170deg,#2a2d38,#14161d)" },
    edge: "linear-gradient(135deg,#3a3e4c,#0b0c10)",
    text: "#fff",
  },
  {
    face: { background: "linear-gradient(120deg,#ff5c7a,#8a5bff)" },
    edge: "linear-gradient(135deg,#ff7d9a,#6a3fd6)",
    text: "#fff",
  },
];

/** Every published component, orbiting the panel on three rings. */
const ORBIT = catalog.items.map(({ name, title }, index) => {
  const ring = index % 3;
  return {
    name,
    title,
    ring,
    width: title.length * 21 + 92,
    angle:
      (Math.floor(index / 3) / Math.ceil(catalog.items.length / 3)) *
        Math.PI *
        2 +
      ring * 0.7,
    lift: seeded(index * 3.1 + 5) * 330 - 165,
    tone: TONES[[0, 1, 0, 2, 0, 3, 0][index % 7]],
    delay: seeded(index * 7.3) * 0.7,
  };
});

function Swarm({ time, view }: StationProps) {
  const station = STATIONS.shader;
  if (time < CUE.reveal) return null;
  return ORBIT.map(
    ({ name, title, ring, width, angle, lift, tone, delay }, index) => {
      const p = ease.out(
        span(time, CUE.reveal + delay, CUE.reveal + delay + 2.1),
      );
      if (p <= 0) return null;
      const speed = [0.34, -0.26, 0.2][ring];
      const around = angle + (time - CUE.reveal) * speed + (1 - p) * 1.6;
      const reach = [1220, 1420, 1640][ring] * mix(0.35, 1, p);
      const z = Math.sin(around) * reach * 0.62;
      const at = {
        x: Math.cos(around) * reach,
        // The rings lean, so names pass over the top and under the front.
        y: (z > 0 ? z * 0.52 : z * 0.74) + lift + (z > 0 ? 70 : -40),
        z,
      };
      const local = turn(at, station.ry);
      const depth = depthOf(
        {
          x: station.x + local.x,
          y: station.y + local.y,
          z: station.z + local.z,
        },
        view,
      );
      const lens = lensAt(depth, view, 0.16);
      return (
        <Slab
          key={name}
          at={at}
          detail={1.5}
          edge={tone.edge}
          face={{ ...tone.face, color: tone.text }}
          height={92}
          lens={{ ...lens, opacity: lens.opacity * clamp(p * 3) }}
          radius={46}
          rx={-view.rx}
          ry={-view.ry - station.ry + Math.cos(around) * 16}
          rz={Math.sin(time * 0.7 + index) * 3}
          simple
          thickness={3}
          wall={null}
          width={width}
        >
          <div className="grid size-full place-items-center whitespace-nowrap font-medium text-[40px] tracking-[-0.035em]">
            {title}
          </div>
        </Slab>
      );
    },
  );
}

function ShaderStation(props: StationProps) {
  const { time, lens } = props;
  const out = CUE.reveal + 0.15;
  return (
    <>
      <Slab
        at={{ x: 0, y: 0, z: 0 }}
        detail={1}
        edge="linear-gradient(120deg,#ff9a5e,#8a5bff)"
        height={960}
        lens={{ ...lens, blur: 0 }}
        radius={76}
        thickness={5}
        wall={-420}
        width={1700}
        {...sway(time, 0.4, 0.5 * (1 - span(time, 28.4, 29.2)))}
      >
        <MeshGradientShader
          className="absolute inset-0 rounded-[76px]"
          colors={["#ff7a3d", "#ff4d7d", "#7b3dff", "#ffb27a", "#3a1a8c"]}
          distortion={0.9}
          speed={2.4}
          swirl={0.65}
        />
      </Slab>
      {[
        { text: "Shaders,", y: -128, start: 28.75 },
        { text: "included.", y: 118, start: 29.05 },
      ].map(({ text, y, start }) => (
        <Line
          key={text}
          align="center"
          at={{ x: 0, y, z: 70 }}
          color="#fff"
          end={out}
          lens={lens}
          size={250}
          start={start}
          step={0.03}
          text={text}
          time={time}
        />
      ))}
      <Tag
        {...props}
        at={{ x: -235, y: 300, z: 70 }}
        color="rgba(255,255,255,0.85)"
        end={out}
        name="MeshGradientShader"
        start={29.6}
      />
      <Swarm {...props} />
      <Line
        align="center"
        at={{ x: 0, y: -75, z: 90 }}
        color="#fff"
        lens={lens}
        size={196}
        start={32.7}
        text={`${catalog.items.length} components.`}
        time={time}
      />
      <Line
        align="center"
        at={{ x: 0, y: 122, z: 90 }}
        color="rgba(255,255,255,0.88)"
        lens={lens}
        size={104}
        start={CUE.swarm - 0.1}
        step={0.022}
        text="One motion language."
        time={time}
      />
    </>
  );
}

const COMMAND = "npx shadcn@latest add @sona-ui/fluid-tabs";

/** The terminal folds into the Sona mark. */
function InstallStation(props: StationProps) {
  const { time, lens } = props;
  const [from, to] = CUE.type;
  const typed = COMMAND.slice(
    0,
    Math.floor(span(time, from, to) * COMMAND.length),
  );
  const fold = ease.inOut(span(time, CUE.fold, CUE.fold + 1.15));
  const words = 1 - ease.soft(span(time, CUE.fold - 0.15, CUE.fold + 0.25));
  const open = ease.out(span(time, CUE.logo, CUE.logo + 1));
  const kick = pulse(time, CUE.logo, CUE.logo + 0.5, { rise: 0.05, fall: 0.4 });
  // Once open, the mark moves aside for the name.
  const aside = ease.inOut(span(time, CUE.logo + 0.2, CUE.logo + 1.15));
  const width = mix(1240, 300, fold);
  const height = mix(330, 300, fold);
  return (
    <>
      <div
        className="absolute"
        style={{
          width: 2600,
          height: 1800,
          left: -1300 + mix(0, -470, aside) * 0.5,
          top: -900,
          opacity: ease.out(span(time, CUE.logo, CUE.logo + 0.35)) * 0.95,
          background:
            "radial-gradient(closest-side, rgba(255,140,80,0.6), rgba(255,92,122,0.26) 45%, transparent)",
          transform: `translateZ(-168px) scale(${mix(0.3, 1, open)})`,
        }}
      />
      <Line
        at={{ x: -620, y: -318, z: -165 }}
        end={CUE.fold + 0.25}
        lens={lens}
        size={176}
        start={40.55}
        text="Copy it in."
        time={time}
      />
      <Line
        at={{ x: -620, y: -142, z: -165 }}
        color={["#ff6f2e", "#ff5c7a"]}
        end={CUE.fold + 0.3}
        lens={lens}
        size={176}
        start={40.85}
        text="Own the code."
        time={time}
      />
      <Slab
        at={{
          x: mix(0, -470, aside),
          y: mix(172, 0, fold),
          z: 60 + kick * 120,
        }}
        detail={2.5}
        edge="linear-gradient(135deg,#3a3e4c,#07080b)"
        face={{
          background: "linear-gradient(160deg,#20232d,#0a0b0f)",
          boxShadow:
            "inset 0 1.5px 0 rgba(255,255,255,0.22), inset 0 0 0 1px rgba(255,255,255,0.06)",
          overflow: "hidden",
        }}
        height={height}
        lens={lens}
        radius={mix(44, 150, fold)}
        rx={Math.sin(time * 0.9) * 1.6}
        ry={Math.cos(time * 0.7) * 2.4 + fold * (1 - open) * -26}
        thickness={4}
        width={width}
      >
        <div
          className="absolute top-0 left-1/2 w-[1240px] -translate-x-1/2 p-14 text-[39px] text-white tracking-[-0.03em]"
          style={{
            fontFamily: "var(--font-geist-mono)",
            opacity: words,
            filter: words < 1 ? `blur(${(1 - words) * 10}px)` : undefined,
          }}
        >
          <span className="text-[#ff8a4a]">$ </span>
          {typed}
          <span
            className="ml-1 inline-block h-[44px] w-[4px] translate-y-[8px] bg-[#ff8a4a]"
            style={{ opacity: time < to || time % 0.9 < 0.5 ? 1 : 0 }}
          />
          <div
            className="mt-8 text-[31px]"
            style={{
              opacity: ease.soft(
                span(time, CUE.installed, CUE.installed + 0.3),
              ),
            }}
          >
            <span className="text-[#3ddc91]">✓ </span>
            <span className="text-white/55">
              components/ui/fluid-tabs/fluid-tabs.tsx
            </span>
          </div>
        </div>
        <svg
          aria-hidden="true"
          className="absolute top-1/2 left-1/2"
          viewBox="-100 -100 200 200"
          style={{
            width: 300,
            height: 300,
            opacity: open > 0 ? 1 : 0,
            transform: `translate(-50%, -50%) rotate(${(1 - open) * -180}deg) scale(${open})`,
          }}
        >
          <path
            d="M0 -73 Q14 -14 73 0 Q14 14 0 73 Q-14 14 -73 0 Q-14 -14 0 -73Z"
            fill="#f1f2f5"
          />
        </svg>
      </Slab>
      <Line
        at={{ x: -240, y: -14, z: -60 }}
        lens={lens}
        size={290}
        start={CUE.logo + 0.72}
        step={0.05}
        text="Sona UI"
        time={time}
      />
      <Line
        align="center"
        at={{ x: 0, y: 250, z: -60 }}
        color={["#ff6f2e", "#8a5bff"]}
        lens={lens}
        size={78}
        start={CUE.logo + 1.7}
        step={0.02}
        text="Animated React components you own."
        time={time}
      />
      <Line
        align="center"
        at={{ x: 0, y: 350, z: -60 }}
        color="#7b8497"
        lens={lens}
        size={46}
        start={CUE.logo + 2.7}
        step={0.03}
        text="sonaui.com"
        time={time}
      />
    </>
  );
}

const CONTENT: Record<StationName, (props: StationProps) => ReactNode> = {
  switch: SwitchStation,
  tabs: TabsStation,
  row: RowStation,
  morph: MorphStation,
  hold: HoldStation,
  slider: SliderStation,
  shader: ShaderStation,
  install: InstallStation,
};

/** Other components floating between the stops. They sell speed and depth. */
type Drift = Point & {
  kind: "switch" | "slider" | "pill" | "ball";
  tilt: number;
  size: number;
  /** Which flight it belongs to. */
  flight: number;
  /** Hidden until its flight begins. */
  late?: boolean;
};
const PLACED: Omit<Drift, "flight">[] = [
  { kind: "slider", x: 1180, y: -620, z: -1100, tilt: 24, size: 1.5 },
  { kind: "ball", x: -620, y: 420, z: -900, tilt: 0, size: 1.4 },
  { kind: "pill", x: 1500, y: 640, z: 420, tilt: -28, size: 1 },
  { kind: "switch", x: 1850, y: 430, z: -900, tilt: 34, size: 1.6 },
  { kind: "ball", x: 1820, y: -120, z: -500, tilt: 0, size: 1.1 },
  { kind: "switch", x: 3420, y: -180, z: -1300, tilt: -30, size: 1.5 },
  { kind: "pill", x: 3500, y: 760, z: 200, tilt: 30, size: 1 },
  { kind: "slider", x: 3950, y: 620, z: -700, tilt: -26, size: 1.3 },
  { kind: "ball", x: 3900, y: -480, z: 300, tilt: 0, size: 0.8 },
  { kind: "switch", x: 5850, y: -520, z: -900, tilt: 32, size: 1.4 },
  { kind: "ball", x: 6050, y: 520, z: -500, tilt: 0, size: 1.5 },
  { kind: "pill", x: 6200, y: 60, z: 260, tilt: -30, size: 1 },
  { kind: "slider", x: 6500, y: -260, z: -1200, tilt: 24, size: 1.4 },
];

const STOPS = Object.values(STATIONS);
const KINDS = ["switch", "ball", "pill", "slider", "ball", "switch"] as const;

const DRIFTERS: Drift[] = [
  ...PLACED.map((item) => ({
    ...item,
    flight: item.x < 2500 ? 0 : item.x < 4900 ? 1 : 2,
  })),
  // The later flights are scattered along their own paths.
  ...[3, 4, 5, 6].flatMap((flight) => {
    const from = STOPS[flight];
    const to = STOPS[flight + 1];
    return KINDS.map((kind, index) => {
      const seed = flight * 17 + index * 5.3;
      const along = 0.24 + (index / KINDS.length) * 0.62;
      return {
        kind,
        flight,
        late: true,
        x: mix(from.x, to.x, along) + seeded(seed) * 200 - 100,
        y:
          mix(from.y, to.y, along) +
          (index % 2 ? 1 : -1) * (190 + seeded(seed + 1) * 420),
        z: kind === "pill" ? 260 : -1100 + seeded(seed + 2) * 900,
        tilt: (index % 2 ? 1 : -1) * (22 + seeded(seed + 3) * 14),
        size: 1 + seeded(seed + 4) * 0.6,
      };
    });
  }),
];

function Drifter({
  item,
  index,
  time,
  view,
}: {
  item: (typeof DRIFTERS)[number];
  index: number;
  time: number;
  view: View;
}) {
  const at = {
    x: item.x,
    y: item.y + Math.sin(time * 0.8 + index * 2) * 26,
    z: item.z,
  };
  const depth = depthOf(at, view);
  if (depth > PERSPECTIVE - 130 || depth < -4200) return null;
  if (time < FLIGHTS[item.flight][0] - 3.6) return null;
  const lens = lensAt(depth, view, 1.2);
  // Each one belongs to a flight, and clears out before the next headline.
  const [leaves, landed] = FLIGHTS[item.flight];
  if (item.late) {
    lens.opacity *= ease.soft(span(time, leaves - 0.1, leaves + 0.25));
  }
  lens.opacity *= 1 - ease.soft(span(time, landed + 0.3, landed + 0.9));
  if (lens.opacity <= 0) return null;
  const { size } = item;
  if (item.kind === "ball") {
    return (
      <div
        className="absolute rounded-full bg-[radial-gradient(circle_at_34%_26%,#fff2e4,#ffb27a_34%,#ff6f6f_68%,#b45cff)]"
        style={{
          width: 170 * size,
          height: 170 * size,
          left: -85 * size,
          top: -85 * size,
          opacity: lens.opacity,
          filter: `blur(${Math.max(1, lens.blur)}px)`,
          transform: `translate3d(${at.x}px, ${at.y}px, ${at.z}px) rotateY(${-view.ry}deg)`,
        }}
      />
    );
  }
  const [width, height, radius] = {
    switch: [320, 144, 72],
    slider: [560, 96, 30],
    pill: [330, 104, 52],
  }[item.kind];
  return (
    <Slab
      at={at}
      detail={1}
      face={
        item.kind === "pill"
          ? { background: "linear-gradient(180deg,#2a2d38,#14161d)" }
          : undefined
      }
      edge={
        item.kind === "pill"
          ? "linear-gradient(135deg,#3a3e4c,#0b0c10)"
          : undefined
      }
      height={height * size}
      lens={lens}
      radius={radius * size}
      rx={Math.sin(time * 0.6 + index) * 9 + 8}
      ry={item.tilt + Math.cos(time * 0.5 + index) * 7}
      rz={item.tilt * 0.3}
      thickness={3}
      wall={null}
      width={width * size}
    >
      {item.kind === "switch" && (
        <div style={{ zoom: 4 * size }}>
          <AnimatedSwitch
            aria-label="Switch"
            checked={Math.floor(time * 0.9 + index * 0.37) % 2 === 0}
            className={styles.lightSwitch}
            enableDrag={false}
            size="lg"
          />
        </div>
      )}
      {item.kind === "slider" && (
        <div
          className={`${styles.lightSlider} p-[12px]`}
          style={{ zoom: 1.9 * size }}
        >
          <FluidSlider
            className="max-w-none"
            formatValue={(value) => `${Math.round(value)}%`}
            label="Volume"
            step={0.01}
            value={50 + Math.sin(time * 1.9 + index) * 30}
          />
        </div>
      )}
      {item.kind === "pill" && (
        <div
          className="grid size-full place-items-center font-medium text-white tracking-[-0.03em]"
          style={{ fontSize: 38 * size }}
        >
          Get started
        </div>
      )}
    </Slab>
  );
}

/** Light behind each stop, from orange through pink to violet. */
const GLOWS = [
  { x: 2300, y: 500, z: -1500, color: "255,150,90" },
  { x: 4900, y: -200, z: -1300, color: "255,105,140" },
  { x: 7300, y: 600, z: -1600, color: "165,110,255" },
  { x: 9750, y: -200, z: -1500, color: "255,130,150" },
  { x: 12250, y: 500, z: -1600, color: "255,150,80" },
  { x: 14900, y: -160, z: -2600, color: "190,120,255" },
  { x: 18600, y: 600, z: -1500, color: "255,150,100" },
];

/** One take through a white world, from component to component. */
export function Journey() {
  const time = useFilmClock(JOURNEY_DURATION);
  const view = viewAt(time);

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
          "radial-gradient(80% 90% at 50% 40%, #fff 30%, #f0f3f9 74%, #dfe5f0)",
      }}
    >
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          transformStyle: "preserve-3d",
          transform: worldTransform(view),
        }}
      >
        {GLOWS.filter(({ x }) => Math.abs(x - view.focus.x) < 5200).map(
          ({ x, y, z, color }) => (
            <div
              key={x}
              className="absolute"
              style={{
                width: 3400,
                height: 2300,
                left: -1700,
                top: -1150,
                background: `radial-gradient(closest-side, rgba(${color},0.34), transparent)`,
                transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${-view.ry}deg)`,
              }}
            />
          ),
        )}
        {DRIFTERS.map((item, index) => (
          <Drifter
            key={`${item.flight}-${item.x}`}
            index={index}
            item={item}
            time={time}
            view={view}
          />
        ))}
        {(Object.keys(STATIONS) as StationName[]).map((name) => {
          const { from, to, ry, ...at } = STATIONS[name];
          if (time < from || time > to) return null;
          const Content = CONTENT[name];
          const depth = depthOf(at, view);
          return (
            <div
              key={name}
              className="absolute"
              style={{
                transformStyle: "preserve-3d",
                transform: `translate3d(${at.x}px, ${at.y}px, ${at.z}px) rotateY(${ry}deg)`,
              }}
            >
              <Content
                lens={lensAt(depth, view, 0.8)}
                scale={magnifyAt(depth)}
                time={time}
                view={view}
              />
            </div>
          );
        })}
      </div>
      <div
        className="absolute inset-0 bg-white"
        style={{
          opacity: Math.max(
            1 - ease.soft(span(time, 0, 0.5)),
            ease.soft(
              span(time, JOURNEY_DURATION - 0.9, JOURNEY_DURATION - 0.1),
            ),
          ),
        }}
      />
    </div>
  );
}
