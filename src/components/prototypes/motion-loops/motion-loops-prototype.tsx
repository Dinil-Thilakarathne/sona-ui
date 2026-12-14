"use client";

import {
  type DialConfig,
  DialRoot,
  type TransitionConfig,
  useDialKitController,
} from "dialkit";
import {
  AnimatePresence,
  motion,
  type Transition,
  useReducedMotion,
} from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useState } from "react";
import "dialkit/styles.css";

type MotionLoopItem = {
  id: string;
};

type MotionLoopValues = {
  visibleCards: number;
  cardWidth: number;
  cardHeight: number;
  stackOffset: number;
  scaleStep: number;
  entryOffset: number;
  entryScaleDrop: number;
  interval: number;
  motion: TransitionConfig;
  autoPlay: boolean;
};

type StackValues = Pick<
  MotionLoopValues,
  | "visibleCards"
  | "cardWidth"
  | "cardHeight"
  | "stackOffset"
  | "scaleStep"
  | "entryOffset"
  | "entryScaleDrop"
>;

type PlaybackValues = Pick<
  MotionLoopValues,
  "interval" | "motion" | "autoPlay"
>;

type MotionLoopProps<T extends MotionLoopItem> = {
  items: T[];
  children: (item: T, index: number) => React.ReactNode;
  values: MotionLoopValues;
};

const items = [
  { id: "loop-card-1", color: "#a7b7d7" },
  { id: "loop-card-2", color: "#d8b19a" },
  { id: "loop-card-3", color: "#a9c8b1" },
  { id: "loop-card-4", color: "#c4afd3" },
  { id: "loop-card-5", color: "#d2c28f" },
  { id: "loop-card-6", color: "#a7c7c6" },
];

const defaults: MotionLoopValues = {
  visibleCards: 4,
  cardWidth: 286,
  cardHeight: 356,
  stackOffset: 30,
  scaleStep: 0.045,
  entryOffset: 24,
  entryScaleDrop: 0.16,
  interval: 2800,
  motion: {
    type: "spring",
    stiffness: 261,
    damping: 23,
    mass: 1,
  },
  autoPlay: true,
};

function controls(values: MotionLoopValues) {
  return {
    stack: {
      visibleCards: [values.visibleCards, 2, 5, 1],
      cardWidth: [values.cardWidth, 210, 360, 1],
      cardHeight: [values.cardHeight, 250, 440, 1],
      stackOffset: [values.stackOffset, 8, 42, 1],
      scaleStep: [values.scaleStep, 0.015, 0.09, 0.005],
      entryOffset: [values.entryOffset, 24, 120, 1],
      entryScaleDrop: [values.entryScaleDrop, 0.02, 0.16, 0.005],
    },
    playback: {
      interval: [values.interval, 1200, 5000, 100],
      motion: values.motion,
      autoPlay: values.autoPlay,
    },
  } satisfies DialConfig;
}

export default function MotionLoopsPrototype() {
  const config = useMemo(() => controls(defaults), []);
  const dial = useDialKitController("Motion Loops", config, {
    id: "sona-motion-loops-prototype-v5",
    persist: true,
  });
  const { resolvedTheme } = useTheme();
  const values: MotionLoopValues = {
    ...(dial.values.stack as StackValues),
    ...(dial.values.playback as PlaybackValues),
  };

  return (
    <main className="grid min-h-svh bg-[#f6f5f2] text-[#191918] lg:grid-cols-[minmax(0,1fr)_20rem]">
      <section className="relative flex min-w-0 items-center justify-center overflow-hidden px-6 py-16 sm:px-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_47%,rgba(255,255,255,0.96),transparent_37%),radial-gradient(circle_at_50%_47%,rgba(25,25,24,0.055),transparent_68%)]" />
        <div className="relative flex w-full max-w-xl flex-col items-center">
          <p className="font-medium text-[11px] uppercase tracking-[0.2em] text-black/42">
            Motion loop study
          </p>
          <h1 className="mt-3 text-center font-medium text-3xl tracking-[-0.055em] sm:text-4xl">
            A stack that recirculates.
          </h1>
          <p className="mt-3 max-w-sm text-center text-sm leading-6 text-black/48">
            A new rear card rises from below and grows into the stack.
          </p>

          <MotionLoop items={items} values={values}>
            {(item, index) => (
              <div
                aria-hidden="true"
                className="size-full rounded-[1.6rem]"
                data-card={index + 1}
                data-item-id={item.id}
                style={{ backgroundColor: item.color }}
              />
            )}
          </MotionLoop>

          <p className="mt-11 font-medium text-[11px] text-black/38">
            {items.length} cards in the loop ·{" "}
            {Math.min(values.visibleCards, items.length)} visible layers
          </p>
        </div>
      </section>

      <aside className="border-t border-black/[0.08] bg-white lg:border-t-0 lg:border-l">
        <div className="sticky top-0 min-h-svh">
          <div className="border-b border-black/[0.08] px-5 py-5">
            <p className="font-medium text-sm">Fine tune</p>
            <p className="mt-1 text-xs leading-5 text-black/48">
              Adjust the stack geometry and its continuous loop.
            </p>
          </div>
          <div className="motion-lab-dialkit min-h-[500px]">
            <DialRoot
              mode="inline"
              productionEnabled
              theme={resolvedTheme === "dark" ? "dark" : "light"}
            />
          </div>
        </div>
      </aside>
    </main>
  );
}

function MotionLoop<T extends MotionLoopItem>({
  items,
  children,
  values,
}: MotionLoopProps<T>) {
  const reduceMotion = useReducedMotion();
  const [frontIndex, setFrontIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const visibleCards = Math.min(Math.max(values.visibleCards, 1), items.length);
  const visibleItems = Array.from({ length: visibleCards }, (_, offset) => {
    const index = (frontIndex + offset) % items.length;
    return { item: items[index], index, offset };
  });

  useEffect(() => {
    if (!values.autoPlay || isPaused || reduceMotion || items.length < 2)
      return;

    const timer = window.setInterval(() => {
      setFrontIndex((current) => (current + 1) % items.length);
    }, values.interval);

    return () => window.clearInterval(timer);
  }, [isPaused, items.length, reduceMotion, values.autoPlay, values.interval]);

  return (
    <section
      aria-label="Motion loop preview"
      className="relative mt-16 outline-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{
        height: values.cardHeight + 16,
        width: values.cardWidth,
      }}
    >
      <ul aria-hidden="true" className="absolute inset-0 list-none">
        <AnimatePresence initial={false}>
          {visibleItems.map(({ item, index, offset }) => {
            const scale = 1 - offset * values.scaleStep;
            const y = -offset * values.stackOffset;

            return (
              <motion.li
                animate={{
                  opacity: 1 - offset * 0.12,
                  scale,
                  y,
                }}
                className="absolute left-0 top-0 origin-bottom"
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 1 - visibleCards * values.scaleStep,
                        y: 0,
                      }
                }
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        scale:
                          1 -
                          (visibleCards - 1) * values.scaleStep -
                          values.entryScaleDrop,
                        y: values.entryOffset,
                      }
                }
                key={item.id}
                style={{
                  height: values.cardHeight,
                  width: values.cardWidth,
                  zIndex: visibleCards - offset,
                }}
                transition={{
                  ...(reduceMotion
                    ? { duration: 0.16 }
                    : (values.motion as Transition)),
                }}
              >
                {children(item, index)}
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </section>
  );
}
