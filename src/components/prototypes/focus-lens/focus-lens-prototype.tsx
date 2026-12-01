"use client";

import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Circle,
  Focus,
  ListFilter,
  Sparkles,
} from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/sona-utils";

type RecordItem = {
  id: string;
  title: string;
  detail: string;
  owner: string;
  tone: string;
  status: string;
};

const ITEMS: RecordItem[] = [
  {
    id: "research",
    title: "Customer research synthesis",
    detail: "12 interview patterns grouped into four product opportunities.",
    owner: "AM",
    tone: "#7657e8",
    status: "Ready to review",
  },
  {
    id: "launch",
    title: "Launch sequence",
    detail: "Coordinate email, product update, and customer success messaging.",
    owner: "JR",
    tone: "#32a37f",
    status: "In progress",
  },
  {
    id: "prototype",
    title: "Prototype validation",
    detail: "Five participants completed the new workflow without assistance.",
    owner: "SK",
    tone: "#df7d65",
    status: "Evidence ready",
  },
  {
    id: "pricing",
    title: "Pricing narrative",
    detail: "Refine the comparison language for the growth plan.",
    owner: "CS",
    tone: "#4d93df",
    status: "Needs input",
  },
];

const spring = { type: "spring", bounce: 0, duration: 0.4 } as const;

export default function FocusLensPrototype() {
  const [focusedId, setFocusedId] = useState(ITEMS[1].id);
  const shouldReduceMotion = useReducedMotion();
  const focusedIndex = ITEMS.findIndex((item) => item.id === focusedId);

  const moveFocus = (direction: -1 | 1) => {
    const index = Math.min(
      Math.max(focusedIndex + direction, 0),
      ITEMS.length - 1,
    );
    setFocusedId(ITEMS[index].id);
  };

  return (
    <main className="min-h-screen bg-[#f5f3f2] px-5 py-8 text-[#24212b] sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between border-b border-black/[.07] pb-5">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-[#24212b] text-white">
              <Focus className="size-4" />
            </span>
            <div>
              <p className="font-semibold text-sm">Sona UI</p>
              <p className="text-[11px] text-black/48">Focus Lens study</p>
            </div>
          </div>
          <span className="rounded-full bg-white/75 px-3 py-1.5 text-[11px] text-black/52 shadow-sm ring-1 ring-black/[.06]">
            Collection density follows attention
          </span>
        </header>

        <section className="grid gap-10 pt-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:pt-20">
          <div className="max-w-md">
            <p className="mb-4 font-semibold text-[11px] uppercase tracking-[.17em] text-[#7055e9]">
              Attention as layout
            </p>
            <h1 className="font-semibold text-4xl tracking-[-.065em] sm:text-5xl">
              Read one thing without leaving the list.
            </h1>
            <p className="mt-5 text-[15px] leading-7 text-black/56">
              Focus Lens gives a selected record more breath while nearby items
              tighten into readable context. The list keeps its place and its
              hierarchy.
            </p>
            <div className="mt-7 flex gap-2">
              <button
                type="button"
                onClick={() => moveFocus(-1)}
                disabled={focusedIndex === 0}
                aria-label="Focus previous item"
                className="grid size-9 place-items-center rounded-full border border-black/[.08] bg-white disabled:opacity-30"
              >
                <ArrowUp className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => moveFocus(1)}
                disabled={focusedIndex === ITEMS.length - 1}
                aria-label="Focus next item"
                className="grid size-9 place-items-center rounded-full border border-black/[.08] bg-white disabled:opacity-30"
              >
                <ArrowDown className="size-4" />
              </button>
              <span className="ml-2 self-center text-xs text-black/45">
                Move the lens through the queue
              </span>
            </div>
          </div>

          <LayoutGroup id="focus-lens">
            <section className="overflow-hidden rounded-[2rem] border border-white/85 bg-[radial-gradient(circle_at_82%_13%,rgba(236,170,184,.22),transparent_30%),radial-gradient(circle_at_14%_84%,rgba(154,130,255,.2),transparent_34%),rgba(255,255,255,.6)] p-5 shadow-[0_28px_80px_rgba(64,47,88,.13)] sm:p-7">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs text-black/48">
                  <ListFilter className="size-4" /> Product decisions
                </span>
                <span className="rounded-full bg-white/75 px-2.5 py-1 text-[10px] font-semibold text-black/45">
                  4 active items
                </span>
              </div>
              <ul className="mt-5 rounded-[1.4rem] border border-white/80 bg-white/76 p-2 shadow-sm backdrop-blur-xl">
                {ITEMS.map((item) => {
                  const focused = item.id === focusedId;
                  return (
                    <motion.li
                      key={item.id}
                      layout="position"
                      transition={
                        shouldReduceMotion ? { duration: 0.01 } : spring
                      }
                    >
                      <button
                        type="button"
                        onClick={() => setFocusedId(item.id)}
                        aria-pressed={focused}
                        className={cn(
                          "relative block w-full overflow-hidden rounded-[1.05rem] p-3 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#7055e9]",
                          focused
                            ? "bg-[#f8f6ff] shadow-[0_10px_24px_rgba(83,61,136,.1)]"
                            : "hover:bg-black/[.025]",
                        )}
                      >
                        {focused ? (
                          <motion.span
                            layoutId="lens-rail"
                            className="absolute top-3 bottom-3 left-0 w-1 rounded-r-full"
                            style={{ backgroundColor: item.tone }}
                            transition={
                              shouldReduceMotion ? { duration: 0.01 } : spring
                            }
                          />
                        ) : null}
                        <div className="flex items-start gap-3">
                          <span
                            className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl text-[10px] font-semibold"
                            style={{
                              backgroundColor: `${item.tone}1c`,
                              color: item.tone,
                            }}
                          >
                            {focused ? (
                              <Sparkles className="size-3.5" />
                            ) : (
                              item.owner
                            )}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-3">
                              <p
                                className={cn(
                                  "font-semibold tracking-[-.025em]",
                                  focused ? "text-[15px]" : "text-[13px]",
                                )}
                              >
                                {item.title}
                              </p>
                              {focused ? (
                                <CheckCircle2
                                  className="size-4 shrink-0"
                                  style={{ color: item.tone }}
                                />
                              ) : (
                                <Circle className="size-3.5 shrink-0 text-black/18" />
                              )}
                            </div>
                            <motion.p
                              animate={{ opacity: focused ? 1 : 0.58 }}
                              className={cn(
                                "text-black/50",
                                focused
                                  ? "mt-2 text-xs leading-5"
                                  : "mt-0.5 truncate text-[11px]",
                              )}
                            >
                              {item.detail}
                            </motion.p>
                            {focused ? (
                              <motion.div
                                initial={
                                  shouldReduceMotion
                                    ? false
                                    : { opacity: 0, y: 4 }
                                }
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.2 }}
                                className="mt-3 flex items-center justify-between border-t border-black/[.06] pt-2.5"
                              >
                                <span
                                  className="text-[10px] font-medium"
                                  style={{ color: item.tone }}
                                >
                                  {item.status}
                                </span>
                                <span className="text-[10px] text-black/40">
                                  Owner {item.owner}
                                </span>
                              </motion.div>
                            ) : null}
                          </div>
                        </div>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </section>
          </LayoutGroup>
        </section>
      </div>
    </main>
  );
}
