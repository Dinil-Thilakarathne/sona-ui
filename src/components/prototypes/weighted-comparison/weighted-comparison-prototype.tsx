"use client";

import { type DialConfig, DialRoot, useDialKitController } from "dialkit";
import { Ban, Milk } from "lucide-react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef } from "react";
import "dialkit/styles.css";

type ComparisonValues = {
  split: number;
  gap: number;
  height: number;
  radius: number;
  leftColor: string;
  rightColor: string;
};

const defaults: ComparisonValues = {
  split: 60,
  gap: 24,
  height: 232,
  radius: 28,
  leftColor: "#ffa16b",
  rightColor: "#615758",
};

const controls = {
  composition: {
    split: [defaults.split, 0, 100, 1],
    gap: [defaults.gap, 8, 40, 1],
    height: [defaults.height, 160, 320, 1],
    radius: [defaults.radius, 12, 42, 1],
  },
  color: {
    leftColor: { type: "color", default: defaults.leftColor },
    rightColor: { type: "color", default: defaults.rightColor },
  },
} satisfies DialConfig;

function rubberband(overshoot: number) {
  const deadZone = 8;
  const maximumStretch = 18;
  const cursorRange = 200;
  const direction = Math.sign(overshoot);
  const distancePastEdge = Math.max(0, Math.abs(overshoot) - deadZone);

  return (
    direction *
    maximumStretch *
    Math.sqrt(Math.min(distancePastEdge / cursorRange, 1))
  );
}

export default function WeightedComparisonPrototype() {
  const dial = useDialKitController("Weighted Comparison", controls, {
    id: "sona-weighted-comparison-prototype",
    persist: true,
  });
  const { resolvedTheme } = useTheme();
  const values: ComparisonValues = {
    ...(dial.values.composition as Omit<
      ComparisonValues,
      "leftColor" | "rightColor"
    >),
    ...(dial.values.color as Pick<
      ComparisonValues,
      "leftColor" | "rightColor"
    >),
  };

  return (
    <main className="grid min-h-svh bg-[#faf9f7] text-[#1b1918] lg:grid-cols-[minmax(0,1fr)_20rem]">
      <section className="flex min-w-0 items-center justify-center px-6 py-16 sm:px-12">
        <div className="w-full max-w-6xl">
          <div className="mb-10 max-w-md">
            <p className="font-medium text-[11px] uppercase tracking-[0.2em] text-black/42">
              Direct manipulation study
            </p>
            <h1 className="mt-3 font-medium text-3xl tracking-[-0.055em] sm:text-4xl">
              Make the comparison tangible.
            </h1>
            <p className="mt-3 text-sm leading-6 text-black/50">
              Drag the central handle to give either side more room. The split
              is also available through the keyboard.
            </p>
          </div>

          <ComparisonSlider
            left={{ min: 0, max: 100 }}
            onSplitChange={(split) => dial.setValue("composition.split", split)}
            right={{ min: 0, max: 100 }}
            values={values}
          />
        </div>
      </section>

      <aside className="border-t border-black/[0.08] bg-white lg:border-t-0 lg:border-l">
        <div className="sticky top-0 min-h-svh">
          <div className="border-b border-black/[0.08] px-5 py-5">
            <p className="font-medium text-sm">Fine tune</p>
            <p className="mt-1 text-xs leading-5 text-black/48">
              Adjust the live split, geometry, and panel colours.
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

type ComparisonStripBounds = {
  min?: number;
  max?: number;
};

export function ComparisonSlider({
  values,
  onSplitChange,
  left,
  right,
}: {
  values: ComparisonValues;
  onSplitChange: (split: number) => void;
  left: ComparisonStripBounds;
  right: ComparisonStripBounds;
}) {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const pointerId = useRef<number | null>(null);
  const settleAnimation = useRef<ReturnType<typeof animate> | null>(null);
  const previousPointer = useRef({ x: 0, time: 0 });
  const pointerVelocity = useRef(0);
  const overshoot = useMotionValue(0);
  const leftMinimum = Math.min(100, Math.max(0, left.min ?? 0));
  const leftMaximum = Math.min(100, Math.max(leftMinimum, left.max ?? 100));
  const rightMinimum = Math.min(100, Math.max(0, right.min ?? 0));
  const rightMaximum = Math.min(100, Math.max(rightMinimum, right.max ?? 100));
  const minimumSplit = Math.max(leftMinimum, 100 - rightMaximum);
  const maximumSplit = Math.min(leftMaximum, 100 - rightMinimum);
  const split = Math.min(
    Math.max(values.split, minimumSplit),
    Math.max(minimumSplit, maximumSplit),
  );
  const isLeftCollapsed = split === 0;
  const isRightCollapsed = split === 100;
  const handleGap = isLeftCollapsed || isRightCollapsed ? 0 : values.gap;
  const leftWidth = useTransform(overshoot, (stretch) => {
    return stretch < 0 ? `calc(100% + ${stretch}px)` : "100%";
  });
  const rightWidth = useTransform(overshoot, (stretch) => {
    return stretch > 0 ? `calc(100% - ${stretch}px)` : "100%";
  });

  useEffect(
    () => () => {
      settleAnimation.current?.stop();
    },
    [],
  );

  const setSplitFromClientX = useCallback(
    (clientX: number) => {
      const root = rootRef.current;
      if (!root) return;
      const bounds = root.getBoundingClientRect();
      const rawSplit = ((clientX - bounds.left) / bounds.width) * 100;
      const nextSplit = Math.min(
        Math.max(minimumSplit, maximumSplit),
        Math.max(minimumSplit, rawSplit),
      );
      const rawOvershoot = ((rawSplit - nextSplit) / 100) * bounds.width;

      onSplitChange(Math.round(nextSplit));
      overshoot.set(reduceMotion ? 0 : rubberband(rawOvershoot));
    },
    [maximumSplit, minimumSplit, onSplitChange, overshoot, reduceMotion],
  );

  const settleOvershoot = useCallback(() => {
    pointerId.current = null;
    if (overshoot.get() === 0) return;
    settleAnimation.current?.stop();

    if (reduceMotion) {
      overshoot.set(0);
      return;
    }

    settleAnimation.current = animate(overshoot, 0, {
      type: "spring",
      stiffness: 520,
      damping: 42,
      mass: 0.65,
      velocity: pointerVelocity.current,
    });
  }, [overshoot, reduceMotion]);

  return (
    <div
      ref={rootRef}
      className="grid w-full items-center"
      style={{
        gridTemplateColumns: `minmax(0, ${split}fr) ${handleGap}px minmax(0, ${100 - split}fr)`,
      }}
    >
      <motion.section
        animate={{ opacity: 1 }}
        aria-hidden={isLeftCollapsed}
        aria-label="Coffee shot comparison panel"
        className="flex items-center justify-between gap-5 overflow-hidden px-7 sm:px-10"
        initial={reduceMotion ? false : { opacity: 0.85 }}
        style={{
          backgroundColor: values.leftColor,
          borderRadius: values.radius,
          height: values.height,
          opacity: isLeftCollapsed ? 0 : 1,
          justifySelf: "start",
          width: leftWidth,
        }}
        transition={reduceMotion ? { duration: 0.01 } : { duration: 0.22 }}
      >
        <Ban
          aria-hidden="true"
          className="size-8 shrink-0 sm:size-10"
          strokeWidth={1.75}
        />
        <span className="whitespace-nowrap font-semibold text-lg tracking-[-0.045em] sm:text-2xl">
          Coffee Shot 3mg
        </span>
      </motion.section>

      <div className="relative flex h-full min-w-0 items-center justify-center">
        <motion.button
          aria-label="Adjust comparison balance"
          aria-orientation="horizontal"
          aria-valuemax={maximumSplit}
          aria-valuemin={minimumSplit}
          aria-valuenow={split}
          aria-valuetext={`${split}% coffee shot, ${100 - split}% milk`}
          className="group relative flex h-full w-11 touch-none cursor-ew-resize items-center justify-center focus-visible:outline-none"
          onKeyDown={(event) => {
            const amount = event.shiftKey ? 10 : 1;
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              onSplitChange(Math.max(minimumSplit, split - amount));
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              onSplitChange(Math.min(maximumSplit, split + amount));
            }
            if (event.key === "Home") {
              event.preventDefault();
              onSplitChange(minimumSplit);
            }
            if (event.key === "End") {
              event.preventDefault();
              onSplitChange(maximumSplit);
            }
          }}
          onPointerCancel={() => {
            settleOvershoot();
          }}
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            settleAnimation.current?.stop();
            pointerId.current = event.pointerId;
            pointerVelocity.current = 0;
            previousPointer.current = {
              x: event.clientX,
              time: event.timeStamp,
            };
            event.currentTarget.setPointerCapture(event.pointerId);
            setSplitFromClientX(event.clientX);
          }}
          onPointerMove={(event) => {
            if (pointerId.current !== event.pointerId) return;
            const previous = previousPointer.current;
            const elapsed = Math.max(event.timeStamp - previous.time, 1);
            pointerVelocity.current =
              ((event.clientX - previous.x) / elapsed) * 1000;
            previousPointer.current = {
              x: event.clientX,
              time: event.timeStamp,
            };
            setSplitFromClientX(event.clientX);
          }}
          onPointerUp={(event) => {
            if (pointerId.current !== event.pointerId) return;
            if (event.currentTarget.hasPointerCapture(event.pointerId)) {
              event.currentTarget.releasePointerCapture(event.pointerId);
            }
            settleOvershoot();
          }}
          role="slider"
          style={{ x: overshoot }}
          type="button"
        >
          <span className="h-20 w-1 rounded-full bg-[#1b1918] transition-transform duration-150 group-focus-visible:scale-y-110" />
        </motion.button>
      </div>

      <motion.section
        animate={{ opacity: 1 }}
        aria-hidden={isRightCollapsed}
        aria-label="Milk comparison panel"
        className="flex items-center justify-between gap-5 overflow-hidden px-7 text-white sm:px-10"
        initial={reduceMotion ? false : { opacity: 0.85 }}
        style={{
          backgroundColor: values.rightColor,
          borderRadius: values.radius,
          height: values.height,
          opacity: isRightCollapsed ? 0 : 1,
          justifySelf: "end",
          width: rightWidth,
        }}
        transition={reduceMotion ? { duration: 0.01 } : { duration: 0.22 }}
      >
        <Milk
          aria-hidden="true"
          className="size-8 shrink-0 sm:size-10"
          strokeWidth={1.75}
        />
        <span className="whitespace-nowrap font-semibold text-lg tracking-[-0.045em] sm:text-2xl">
          Milk 11%
        </span>
      </motion.section>
    </div>
  );
}
