"use client";

import { Archive, Trash2 } from "lucide-react";
import { MotionConfig } from "motion/react";
import { type ReactNode, useLayoutEffect, useRef } from "react";

import {
  AccordionItem,
  AccordionItemContent,
  AccordionItemHeader,
  AccordionItemTrigger,
  AccordionRoot,
} from "@/registry/sonaui/accordion/accordion";
import FluidSlider from "@/registry/sonaui/fluid-slider/fluid-slider";
import FluidTabs from "@/registry/sonaui/fluid-tabs/fluid-tabs";
import {
  PhysicsRectangle,
  PhysicsScene,
} from "@/registry/sonaui/physics-scene/physics-scene";
import { SwipeActionRow } from "@/registry/sonaui/swipe-action-row/swipe-action-row";

import catalog from "../../../public/agent/catalog.json";
import { ease, mix, seeded, span, tween } from "../reel/timing";
import styles from "./film.module.css";
import {
  Backlight,
  Flare,
  type Rect,
  ROW_RECT,
  ROW_SCALE,
  Shot,
  SURFACE,
  TABS_RECT,
  TABS_SCALE,
  Tag,
  Words,
} from "./stage";
import { BEAT } from "./timeline";

/**
 * Enlarges a component around a point on screen. Motion measures in screen
 * pixels, so it is told the scale to keep drags and layout animation accurate.
 */
export function Enlarged({
  scale,
  x = 960,
  y,
  tilt = 0,
  children,
}: {
  scale: number;
  x?: number;
  y: number;
  /** Degrees leaned back in depth. Keep at zero during drags. */
  tilt?: number;
  children: ReactNode;
}) {
  const scaleRef = useRef(scale);
  scaleRef.current = scale;
  const toLocal = useRef((point: { x: number; y: number }) => ({
    x: point.x / scaleRef.current,
    y: point.y / scaleRef.current,
  }));
  return (
    <MotionConfig transformPagePoint={toLocal.current}>
      <div
        className="absolute flex h-0 w-0 items-center justify-center"
        style={{
          left: x,
          top: y,
          transform: `${tilt ? `perspective(1800px) rotateX(${tilt}deg) ` : ""}scale(${scale})`,
        }}
      >
        <div className="shrink-0">{children}</div>
      </div>
    </MotionConfig>
  );
}

const TABS = ["Tabs", "Dialogs", "Sliders", "Menus"].map((title) => ({
  value: title,
  title,
}));

export function TabsShot({ time }: { time: number }) {
  const active = BEAT.tabs.filter((at) => time >= at).length;
  const light =
    ease.soft(span(time, BEAT.toTabs, BEAT.toTabs + 1)) *
    (1 - ease.soft(span(time, BEAT.toRow + 0.4, BEAT.toRow + 1.2)) * 0.35);
  return (
    <Shot drift={0} time={time} from={BEAT.toTabs} to={BEAT.toRow + 0.9}>
      <Backlight opacity={light} />
      <Words
        text="Animated React components."
        time={time}
        start={BEAT.toTabs + 0.5}
        end={BEAT.toRow + 0.1}
        top={250}
        step={0.018}
      />
      {time < BEAT.toRow + 0.1 && (
        <div style={{ opacity: time < BEAT.toTabs + 0.65 ? 0 : 1 }}>
          <Enlarged scale={TABS_SCALE} y={TABS_RECT.y}>
            <FluidTabs
              ariaLabel="Component types"
              tabs={TABS}
              value={TABS[active].value}
              size="lg"
              listClassName={styles.tabs}
              activeIndicatorClassName={styles.indicator}
            />
          </Enlarged>
        </div>
      )}
      <Tag
        name="FluidTabs"
        time={time}
        start={BEAT.toTabs + 1.1}
        end={BEAT.toRow}
      />
    </Shot>
  );
}

const HAND_X = 1330;

/** Screen position of the finger: pull, change of mind, pull again. */
function handAt(time: number) {
  const first = ease.soft(span(time, BEAT.grab + 0.1, BEAT.reverse - 0.05));
  const back = ease.soft(span(time, BEAT.reverse, BEAT.pull - 0.05));
  const again = ease.soft(span(time, BEAT.pull, BEAT.release));
  return HAND_X - first * 400 + back * 300 - again * 330;
}

/** Drags whatever is inside `children` with the film's finger. */
function Hand({ time, children }: { time: number; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const pressed = useRef(false);
  const down = time >= BEAT.grab && time < BEAT.release;
  const x = handAt(time);

  useLayoutEffect(() => {
    const target = root.current?.querySelector('[data-slot="swipe-content"]');
    const send = (type: string) =>
      target?.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          cancelable: true,
          button: type === "pointermove" ? -1 : 0,
          buttons: type === "pointerup" ? 0 : 1,
          clientX: x,
          clientY: ROW_RECT.y,
          isPrimary: true,
          pointerId: 1,
          pointerType: "mouse",
        }),
      );
    if (down && !pressed.current) send("pointerdown");
    else if (down) send("pointermove");
    else if (pressed.current) send("pointerup");
    pressed.current = down;
  }, [down, x]);

  const seen = Math.min(
    ease.soft(span(time, BEAT.grab - 0.45, BEAT.grab - 0.1)),
    1 - ease.soft(span(time, BEAT.release, BEAT.release + 0.3)),
  );
  const press = Math.min(
    ease.out(span(time, BEAT.grab - 0.1, BEAT.grab + 0.1)),
    1 - ease.out(span(time, BEAT.release, BEAT.release + 0.2)),
  );
  return (
    <>
      <div ref={root}>{children}</div>
      <div
        className="absolute rounded-full"
        style={{
          width: 96,
          height: 96,
          left: x - 48,
          top: ROW_RECT.y - 48 + 26,
          opacity: seen,
          transform: `scale(${mix(1.35, 1, press)})`,
          background: `rgba(255,255,255,${mix(0.12, 0.3, press)})`,
          boxShadow:
            "inset 0 0 0 2px rgba(255,255,255,0.6), 0 12px 40px rgba(0,0,0,0.45)",
        }}
      />
    </>
  );
}

export function RowShot({ time }: { time: number }) {
  return (
    <Shot drift={0} time={time} from={BEAT.toRow} to={BEAT.morph + 0.9}>
      <Backlight
        opacity={ease.soft(span(time, BEAT.toRow + 0.4, BEAT.toRow + 1.2))}
      />
      <Words
        text="Interruptible by design."
        time={time}
        start={BEAT.toRow + 0.6}
        end={BEAT.morph + 0.1}
        top={250}
        step={0.018}
      />
      {time < BEAT.morph + 0.1 && (
        <div style={{ opacity: time < BEAT.toRow + 0.7 ? 0 : 1 }}>
          <Hand time={time}>
            <Enlarged scale={ROW_SCALE} y={ROW_RECT.y}>
              <Row />
            </Enlarged>
          </Hand>
        </div>
      )}
      <Tag
        name="SwipeActionRow"
        time={time}
        start={BEAT.toRow + 1.1}
        end={BEAT.morph}
      />
    </Shot>
  );
}

function Row() {
  const { width, height, radius }: Rect = ROW_RECT;
  const corner = radius / ROW_SCALE;
  return (
    <SwipeActionRow.Root>
      <SwipeActionRow.Item
        style={{
          width: width / ROW_SCALE,
          height: height / ROW_SCALE,
          borderRadius: corner,
        }}
      >
        <SwipeActionRow.Actions side="right">
          <SwipeActionRow.Action className="w-26 bg-[#2c5cff] text-sm text-white">
            <Archive className="size-5" />
            Archive
          </SwipeActionRow.Action>
          <SwipeActionRow.Action className="w-26 text-sm" variant="destructive">
            <Trash2 className="size-5" />
            Delete
          </SwipeActionRow.Action>
        </SwipeActionRow.Actions>
        <SwipeActionRow.Content
          className="flex h-full items-center gap-5 px-6"
          style={{ ...SURFACE, borderRadius: corner }}
        >
          <div className="size-14 rounded-full bg-[radial-gradient(circle_at_32%_26%,#cfe0ff,#4d7dff_48%,#2436b8)]" />
          <div>
            <div className="font-medium text-[22px] tracking-tight">
              Design review
            </div>
            <div className="mt-0.5 text-[17px] text-white/50">
              Changes direction the moment you do
            </div>
          </div>
        </SwipeActionRow.Content>
      </SwipeActionRow.Item>
    </SwipeActionRow.Root>
  );
}

const QUESTIONS = [
  {
    question: "What is Sona UI?",
    answer: "A library of animated React components that you copy and own.",
  },
  {
    question: "What is it built on?",
    answer: "React 19, Tailwind CSS 4 and Motion. Fully typed.",
  },
];

/** A cut lands slightly large and settles, so it hits on the beat. */
export const settle = (time: number, at: number) =>
  tween(time, at, at + 0.7, { start: 1.09, end: 1 });

/** Swings a surface upright as its shot arrives. */
export const lean = (time: number, at: number, degrees = 34) =>
  tween(time, at, at + 1.1, { start: degrees, end: 0 });

export function AccordionShot({ time }: { time: number }) {
  const open = BEAT.questions.filter((at) => time >= at).length;
  return (
    <Shot time={time} from={BEAT.accordion} to={BEAT.slider}>
      <Backlight />
      <Enlarged
        scale={2.15 * settle(time, BEAT.accordion)}
        tilt={lean(time, BEAT.accordion)}
        y={490}
      >
        <AccordionRoot
          className="w-[620px] text-white"
          value={open ? [QUESTIONS[open - 1].question] : []}
          variant="splitted"
        >
          {QUESTIONS.map(({ question, answer }) => (
            <AccordionItem
              key={question}
              className={styles.item}
              value={question}
            >
              <AccordionItemTrigger>
                <AccordionItemHeader className="py-5 text-[23px] tracking-tight">
                  {question}
                </AccordionItemHeader>
              </AccordionItemTrigger>
              <AccordionItemContent className="text-[18px] text-white/65">
                {answer}
              </AccordionItemContent>
            </AccordionItem>
          ))}
        </AccordionRoot>
      </Enlarged>
      <Tag
        name="Accordion"
        time={time}
        start={BEAT.accordion}
        end={BEAT.slider + 1}
      />
    </Shot>
  );
}

export function SliderShot({ time }: { time: number }) {
  const value =
    24 +
    ease.inOut(span(time, BEAT.slider + 0.1, BEAT.slider + 0.75)) * 62 -
    ease.inOut(span(time, BEAT.slider + 0.8, BEAT.shader - 0.15)) * 22;
  return (
    <Shot time={time} from={BEAT.slider} to={BEAT.shader}>
      <Backlight />
      <Words
        text="Tuned to feel right."
        time={time}
        start={BEAT.slider}
        top={250}
        step={0.012}
      />
      <Enlarged
        scale={2.7 * settle(time, BEAT.slider)}
        tilt={lean(time, BEAT.slider)}
        y={600}
      >
        <div className={`${styles.slider} w-[520px]`}>
          <FluidSlider
            className="max-w-none"
            formatValue={(next) => `${Math.round(next)}%`}
            label="Smoothness"
            step={0.01}
            value={value}
          />
        </div>
      </Enlarged>
      <Tag
        name="FluidSlider"
        time={time}
        start={BEAT.slider}
        end={BEAT.shader + 1}
      />
    </Shot>
  );
}

const DROP = 1900;
const PILLS = catalog.items.map(({ name, title }, index) => ({
  name,
  title,
  width: title.length * 17 + 72,
  x: 220 + seeded(index * 4.7 + 2) * 1480,
  y: DROP - 80 - index * 46,
  tone: index % 6 === 1 ? "blue" : index % 5 === 3 ? "white" : "dark",
}));

export function PhysicsShot({ time }: { time: number }) {
  return (
    <Shot drift={0} time={time} from={BEAT.physics} to={BEAT.agents}>
      <Backlight opacity={0.8} />
      {/* Every published component, in a real Sona UI physics scene. */}
      <PhysicsScene
        ariaLabel="Sona UI components"
        className="absolute inset-x-0 bottom-0 rounded-none border-0 bg-transparent"
        enableDrag={false}
        gravity={{ x: 0, y: 2.6 }}
        restitution={0.24}
        style={{ height: 1080 + DROP, position: "absolute" }}
      >
        {PILLS.map(({ name, title, tone, width, x, y }) => (
          <PhysicsRectangle
            key={name}
            className={`${styles.pill} ${styles[tone]}`}
            height={68}
            position={{ x, y }}
            width={width}
          >
            {title}
          </PhysicsRectangle>
        ))}
      </PhysicsScene>
      <Words
        text={`${PILLS.length} components.`}
        time={time}
        start={BEAT.physics + 1.05}
        top={130}
        size={150}
      />
      <Words
        className="text-white/65"
        text="One motion language."
        time={time}
        start={BEAT.physics + 1.5}
        top={318}
        size={64}
        step={0.016}
      />
    </Shot>
  );
}

const COMMAND = "npx shadcn@latest add @sona-ui/fluid-tabs";

export function InstallShot({ time }: { time: number }) {
  const typed = Math.floor(
    span(time, BEAT.install + 0.45, BEAT.typed) * COMMAND.length,
  );
  const done = ease.out(span(time, BEAT.typed + 0.3, BEAT.typed + 0.8));
  const caret = typed < COMMAND.length || Math.floor(time * 2.5) % 2 === 0;
  return (
    <Shot drift={0} time={time} from={BEAT.install} to={BEAT.logo}>
      <Backlight opacity={0.8} />
      <Words
        text="Copy it in. Own the code."
        time={time}
        start={BEAT.install + 0.1}
        top={230}
        step={0.018}
      />
      <div
        className="absolute"
        style={{
          ...SURFACE,
          left: 300,
          top: 480,
          width: 1320,
          height: 320,
          borderRadius: 40,
          padding: "62px 72px",
          fontFamily: "var(--font-geist-mono)",
          fontSize: 42,
          letterSpacing: "-0.02em",
          transform: `perspective(1800px) rotateX(${lean(time, BEAT.install)}deg) scale(${settle(time, BEAT.install)})`,
        }}
      >
        <div className="flex items-center whitespace-pre">
          <span className="text-[#7fa2ff]">$ </span>
          {COMMAND.slice(0, typed)}
          <span
            className="ml-1 inline-block h-[50px] w-[4px] bg-[#7fa2ff]"
            style={{ opacity: caret ? 1 : 0 }}
          />
        </div>
        <div
          className="mt-9 text-[34px] text-white/60"
          style={{
            opacity: done,
            transform: `translateY(${(1 - done) * 18}px)`,
          }}
        >
          <span className="text-[#6fe0a2]">✓ </span>
          components/ui/fluid-tabs/fluid-tabs.tsx
        </div>
      </div>
    </Shot>
  );
}

export function LogoShot({ time }: { time: number }) {
  const at = BEAT.logo;
  // The terminal lights up and closes back into the opening's point of light.
  const close = ease.inOut(span(time, at, at + 0.75));
  const lit = ease.soft(span(time, at + 0.05, at + 0.45));
  const gone = ease.soft(span(time, at + 0.6, at + 0.95));
  return (
    <Shot time={time} from={at} to={70}>
      <Backlight opacity={ease.soft(span(time, at + 0.5, at + 1.6)) * 0.75} />
      <div
        className="absolute overflow-hidden"
        style={{
          ...SURFACE,
          borderRadius: mix(40, 160, ease.out(span(time, at, at + 0.4))),
          width: mix(1320, 8, close),
          height: mix(320, 8, ease.inOut(span(time, at, at + 0.55))),
          left: 960,
          top: mix(640, 450, close),
          transform: "translate(-50%, -50%)",
          opacity: 1 - gone,
          boxShadow: `0 0 40px rgba(210,224,255,${lit * 0.9}), 0 0 140px rgba(120,155,255,${lit * 0.7})`,
        }}
      >
        <div className="absolute inset-0 bg-white" style={{ opacity: lit }} />
      </div>
      <Flare at={at + 0.35} time={time} y={450} />
      <Words
        className="font-bold! [font-family:var(--font-helvetica-neue)]!"
        text="Sona UI"
        time={time}
        start={at + 0.6}
        top={340}
        size={210}
        step={0.04}
      />
      <Words
        className="text-white/75"
        text="Animated React components you own."
        time={time}
        start={at + 1.05}
        top={620}
        size={62}
        step={0.01}
      />
      <Words
        className="text-[#8fafff]"
        text="sonaui.com"
        time={time}
        start={at + 1.45}
        top={735}
        size={46}
        step={0.015}
      />
    </Shot>
  );
}
