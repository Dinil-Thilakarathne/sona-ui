"use client";

import {
  Activity,
  ChevronDown,
  CircleAlert,
  CloudOff,
  Footprints,
  Minus,
  MoreHorizontal,
  Pause,
  Plus,
  RotateCcw,
  Sparkles,
  Wifi,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";

import { cn } from "@/lib/sona-utils";

type PulseState = "on-track" | "at-risk" | "paused" | "unavailable";

type StateDefinition = {
  label: string;
  value: number | null;
  description: string;
  icon: typeof Sparkles;
  messageTone: string;
};

const SEGMENTS = Array.from({ length: 32 }, (_, index) => `segment-${index}`);
const GOAL = 10_000;

const STATES: Record<PulseState, StateDefinition> = {
  "on-track": {
    label: "On track",
    value: 5450,
    description: "You can still hit the goal. You have until 9:00 PM.",
    icon: Sparkles,
    messageTone: "text-[#5e5970]",
  },
  "at-risk": {
    label: "At risk",
    value: 3920,
    description: "A short walk now keeps your daily rhythm within reach.",
    icon: CircleAlert,
    messageTone: "text-[#9e5a33]",
  },
  paused: {
    label: "Paused",
    value: 5450,
    description: "Tracking is paused. Resume when you are ready to continue.",
    icon: Pause,
    messageTone: "text-[#6a6571]",
  },
  unavailable: {
    label: "Offline",
    value: null,
    description: "Couldn’t connect to your watch. Try connecting again.",
    icon: CloudOff,
    messageTone: "text-[#ba4a52]",
  },
};

const spring = { type: "spring", bounce: 0, duration: 0.42 } as const;

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export default function GoalPulsePrototype() {
  const [state, setState] = useState<PulseState>("on-track");
  const [steps, setSteps] = useState(5450);
  const shouldReduceMotion = useReducedMotion();
  const definition = STATES[state];
  const currentValue =
    definition.value === null
      ? null
      : state === "on-track"
        ? steps
        : definition.value;
  const progress = currentValue === null ? 0 : Math.min(currentValue / GOAL, 1);
  const filledSegments = Math.round(progress * SEGMENTS.length);
  const percent = Math.round(progress * 100);

  const activeSegmentIndexes = useMemo(
    () => new Set(SEGMENTS.slice(0, filledSegments)),
    [filledSegments],
  );

  const updateSteps = (amount: number) => {
    setState("on-track");
    setSteps((current) => Math.max(0, Math.min(GOAL, current + amount)));
  };

  return (
    <main className="min-h-screen bg-[#f6f4f5] px-5 py-8 text-[#201d25] sm:px-8 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between gap-4 border-b border-black/[0.07] pb-5">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-[#201d25] text-white shadow-sm">
              <Activity aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="font-semibold text-sm tracking-[-0.02em]">
                Sona UI
              </p>
              <p className="text-[11px] text-black/48">Goal Pulse study</p>
            </div>
          </div>
          <span className="rounded-full border border-black/[0.08] bg-white/70 px-3 py-1.5 font-medium text-[11px] text-black/55 shadow-sm">
            Stateful metric surface
          </span>
        </header>

        <section className="grid gap-10 pt-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:pt-20">
          <div className="max-w-md">
            <p className="mb-4 font-semibold text-[11px] uppercase tracking-[0.17em] text-[#7055e9]">
              Segmented measurement
            </p>
            <h1 className="font-semibold text-4xl tracking-[-0.065em] sm:text-5xl">
              Progress with a visible heartbeat.
            </h1>
            <p className="mt-5 text-[15px] leading-7 text-black/56">
              Goal Pulse makes a changing metric readable at a glance. The rail
              keeps its shape across success, risk, pause, and connection
              states.
            </p>

            <fieldset className="mt-8 grid gap-2.5">
              <legend className="sr-only">Preview state</legend>
              {(Object.keys(STATES) as PulseState[]).map((stateKey) => {
                const item = STATES[stateKey];
                const Icon = item.icon;
                const selected = state === stateKey;

                return (
                  <button
                    aria-pressed={selected}
                    className={cn(
                      "flex h-10 items-center justify-between rounded-xl border px-3.5 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7055e9]",
                      selected
                        ? "border-[#7055e9]/25 bg-[#ece8ff] text-[#4f3aa8]"
                        : "border-black/[0.06] bg-white/64 text-black/56 hover:bg-white",
                    )}
                    key={stateKey}
                    onClick={() => setState(stateKey)}
                    type="button"
                  >
                    <span className="flex items-center gap-2">
                      <Icon aria-hidden="true" className="size-3.5" />
                      {item.label}
                    </span>
                    {selected ? (
                      <span className="size-1.5 rounded-full bg-current" />
                    ) : null}
                  </button>
                );
              })}
            </fieldset>
          </div>

          <section
            aria-label="Goal Pulse widget"
            className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-[radial-gradient(circle_at_88%_8%,rgba(249,182,194,.28),transparent_32%),radial-gradient(circle_at_14%_92%,rgba(139,207,255,.25),transparent_35%),white] p-5 shadow-[0_28px_80px_rgba(64,47,88,.13)] sm:p-7"
          >
            <div className="rounded-[1.55rem] border border-black/[0.06] bg-white/84 p-5 shadow-[0_8px_24px_rgba(37,27,58,.05)] backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-xl bg-[#f0edff] text-[#6c50d5]">
                    <Footprints aria-hidden="true" className="size-[19px]" />
                  </span>
                  <span className="font-medium text-[17px] tracking-[-0.03em]">
                    Steps
                  </span>
                </div>
                <button
                  aria-label="Open step goal menu"
                  className="grid size-9 place-items-center rounded-full text-black/46 transition-colors hover:bg-black/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7055e9]"
                  type="button"
                >
                  <MoreHorizontal aria-hidden="true" className="size-5" />
                </button>
              </div>

              <div className="mt-12 flex items-end justify-between gap-4">
                <div className="flex min-w-0 items-baseline gap-2.5">
                  {currentValue === null ? (
                    <motion.span
                      animate={{ opacity: 1, y: 0 }}
                      className="font-semibold text-5xl tracking-[-0.075em] sm:text-6xl"
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 8 }
                      }
                      transition={
                        shouldReduceMotion ? { duration: 0.01 } : spring
                      }
                    >
                      −
                    </motion.span>
                  ) : (
                    <motion.span
                      animate={{ opacity: 1, y: 0 }}
                      className="font-semibold text-5xl tracking-[-0.075em] sm:text-6xl"
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 8 }
                      }
                      key={currentValue}
                      transition={
                        shouldReduceMotion ? { duration: 0.01 } : spring
                      }
                    >
                      {formatNumber(currentValue)}
                    </motion.span>
                  )}
                  <span className="whitespace-nowrap font-medium text-2xl tracking-[-0.05em] text-black/46 sm:text-3xl">
                    / {formatNumber(GOAL)}
                  </span>
                </div>
                <motion.span
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-full bg-black/[0.045] px-3 py-1.5 font-semibold text-lg tracking-[-0.04em] text-black/54"
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }
                  }
                  key={state}
                  transition={shouldReduceMotion ? { duration: 0.01 } : spring}
                >
                  {currentValue === null ? "—" : `${percent}%`}
                </motion.span>
              </div>

              <div
                aria-label={
                  currentValue === null
                    ? "Step data unavailable"
                    : `${percent}% of daily step goal`
                }
                aria-valuemax={GOAL}
                aria-valuemin={0}
                aria-valuenow={currentValue ?? undefined}
                className="relative mt-9 flex h-16 items-center gap-1 overflow-hidden"
                role="progressbar"
              >
                {SEGMENTS.map((segment, index) => {
                  const filled = activeSegmentIndexes.has(segment);
                  const isFrontier = index === filledSegments - 1;
                  const disabled = currentValue === null || state === "paused";

                  return (
                    <motion.span
                      animate={{
                        opacity: disabled ? 0.3 : filled ? 1 : 0.42,
                        scaleY: isFrontier && !disabled ? [1, 1.3, 1] : 1,
                      }}
                      className="relative h-10 min-w-0 flex-1 rounded-full bg-black/[0.11]"
                      key={segment}
                      style={{ transformOrigin: "50% 50%" }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.01 }
                          : {
                              delay: Math.min(index * 0.012, 0.2),
                              duration: isFrontier ? 1.1 : 0.3,
                              ease: "easeOut",
                              repeat: isFrontier ? Number.POSITIVE_INFINITY : 0,
                              repeatDelay: 1.6,
                            }
                      }
                    >
                      {filled && !disabled ? (
                        <span
                          className="absolute inset-0 rounded-full"
                          style={{
                            background:
                              "linear-gradient(180deg,#5fc8f2 0%,#6087ef 44%,#ab72e5 72%,#f28a92 100%)",
                          }}
                        />
                      ) : null}
                    </motion.span>
                  );
                })}
              </div>

              <motion.p
                aria-live="polite"
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "mt-7 text-[15px] leading-6",
                  definition.messageTone,
                )}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                key={state}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.01 }
                    : { duration: 0.2, ease: "easeOut" }
                }
              >
                {definition.description}
              </motion.p>

              <div className="mt-6 flex items-center justify-between border-t border-black/[0.06] pt-4">
                <span className="inline-flex items-center gap-1.5 font-medium text-[11px] text-black/43">
                  {state === "unavailable" ? (
                    <CloudOff aria-hidden="true" className="size-3.5" />
                  ) : state === "paused" ? (
                    <Pause aria-hidden="true" className="size-3.5" />
                  ) : (
                    <Wifi
                      aria-hidden="true"
                      className="size-3.5 text-[#38a67f]"
                    />
                  )}
                  {state === "unavailable"
                    ? "Waiting for watch"
                    : "Updated just now"}
                </span>
                {state === "unavailable" ? (
                  <button
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#201d25] px-2.5 py-1.5 font-semibold text-[11px] text-white transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7055e9] focus-visible:ring-offset-2"
                    onClick={() => setState("on-track")}
                    type="button"
                  >
                    <RotateCcw aria-hidden="true" className="size-3" />{" "}
                    Reconnect
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] text-black/36">
                    Daily goal{" "}
                    <ChevronDown aria-hidden="true" className="size-3" />
                  </span>
                )}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2.5">
              <button
                aria-label="Subtract 250 steps"
                className="grid size-9 place-items-center rounded-full border border-black/[0.08] bg-white/78 text-black/58 shadow-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7055e9]"
                onClick={() => updateSteps(-250)}
                type="button"
              >
                <Minus aria-hidden="true" className="size-4" />
              </button>
              <span className="min-w-28 text-center text-[11px] text-black/46">
                Simulate step data
              </span>
              <button
                aria-label="Add 250 steps"
                className="grid size-9 place-items-center rounded-full border border-black/[0.08] bg-white/78 text-black/58 shadow-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7055e9]"
                onClick={() => updateSteps(250)}
                type="button"
              >
                <Plus aria-hidden="true" className="size-4" />
              </button>
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
