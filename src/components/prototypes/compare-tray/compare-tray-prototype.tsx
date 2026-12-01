"use client";

import {
  ArrowLeftRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers3,
  Plus,
  X,
} from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";

import { cn } from "@/lib/sona-utils";

type Option = {
  id: string;
  name: string;
  type: string;
  score: number;
  tone: string;
  art: string;
};

const OPTIONS: Option[] = [
  {
    id: "orbit",
    name: "Orbit",
    type: "Customer research",
    score: 92,
    tone: "#7558e8",
    art: "from-violet-700 via-indigo-500 to-sky-200",
  },
  {
    id: "grove",
    name: "Grove",
    type: "Lifecycle concept",
    score: 86,
    tone: "#299a78",
    art: "from-emerald-700 via-teal-500 to-lime-200",
  },
  {
    id: "drift",
    name: "Drift",
    type: "Brand direction",
    score: 78,
    tone: "#df7e65",
    art: "from-orange-500 via-rose-400 to-amber-200",
  },
  {
    id: "north",
    name: "North",
    type: "Market narrative",
    score: 83,
    tone: "#4a91df",
    art: "from-sky-700 via-blue-500 to-cyan-200",
  },
];

const spring = { type: "spring", bounce: 0, duration: 0.38 } as const;

export default function CompareTrayPrototype() {
  const [selected, setSelected] = useState(["orbit", "grove"]);
  const shouldReduceMotion = useReducedMotion();
  const selectedOptions = useMemo(
    () =>
      selected
        .map((id) => OPTIONS.find((option) => option.id === id))
        .filter(Boolean) as Option[],
    [selected],
  );

  const toggle = (id: string) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id].slice(-3),
    );
  };

  const move = (id: string, direction: -1 | 1) => {
    setSelected((current) => {
      const index = current.indexOf(id);
      const target = index + direction;
      if (index < 0 || target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  return (
    <main className="min-h-screen bg-[#f4f2f1] px-5 py-8 text-[#24212b] sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between border-b border-black/[0.07] pb-5">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-[#24212b] text-white">
              <ArrowLeftRight className="size-4" />
            </span>
            <div>
              <p className="font-semibold text-sm">Sona UI</p>
              <p className="text-[11px] text-black/48">Compare Tray study</p>
            </div>
          </div>
          <span className="rounded-full bg-white/75 px-3 py-1.5 text-[11px] text-black/52 shadow-sm ring-1 ring-black/[0.06]">
            Selection becomes a surface
          </span>
        </header>

        <section className="grid gap-10 pt-12 lg:grid-cols-[.84fr_1.16fr] lg:items-center lg:pt-20">
          <div className="max-w-md">
            <p className="mb-4 font-semibold text-[11px] uppercase tracking-[.17em] text-[#7055e9]">
              Decision workspace
            </p>
            <h1 className="font-semibold text-4xl tracking-[-.065em] sm:text-5xl">
              Gather choices without losing the page.
            </h1>
            <p className="mt-5 text-[15px] leading-7 text-black/56">
              Compare Tray turns selected things into a shared object. Add
              options, rearrange their priority, then hand off a compact
              decision set.
            </p>
            <p className="mt-6 text-xs text-black/45">
              Choose up to three options. Use the tray arrows to reorder them.
            </p>
          </div>

          <LayoutGroup id="compare-tray">
            <section className="overflow-hidden rounded-[2rem] border border-white/85 bg-[radial-gradient(circle_at_15%_6%,rgba(144,116,255,.16),transparent_32%),radial-gradient(circle_at_92%_86%,rgba(255,176,153,.2),transparent_30%),rgba(255,255,255,.58)] p-5 shadow-[0_28px_80px_rgba(64,47,88,.13)] sm:p-7">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs text-black/48">
                  <Layers3 className="size-4" /> Explore directions
                </span>
                <span className="rounded-full bg-white/75 px-2.5 py-1 text-[10px] font-semibold text-black/45">
                  {selected.length}/3 selected
                </span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {OPTIONS.map((option) => {
                  const isSelected = selected.includes(option.id);
                  return (
                    <motion.button
                      key={option.id}
                      layout="position"
                      transition={
                        shouldReduceMotion ? { duration: 0.01 } : spring
                      }
                      onClick={() => toggle(option.id)}
                      type="button"
                      aria-pressed={isSelected}
                      className={cn(
                        "rounded-2xl border bg-white p-3 text-left shadow-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#7055e9]",
                        isSelected
                          ? "border-[#7055e9]/35"
                          : "border-black/[0.06] hover:border-black/[0.14]",
                      )}
                    >
                      <div
                        className={cn(
                          "h-20 rounded-xl bg-gradient-to-br",
                          option.art,
                        )}
                      />
                      <div className="mt-3 flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-sm tracking-[-.02em]">
                            {option.name}
                          </p>
                          <p className="mt-0.5 text-[10px] text-black/45">
                            {option.type}
                          </p>
                        </div>
                        <span
                          className="grid size-6 place-items-center rounded-full text-[10px] font-semibold"
                          style={{
                            backgroundColor: `${option.tone}1c`,
                            color: option.tone,
                          }}
                        >
                          {isSelected ? (
                            <Check className="size-3" />
                          ) : (
                            option.score
                          )}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-[1.4rem] border border-white/90 bg-[#272331] p-3 shadow-[0_16px_38px_rgba(35,27,54,.2)]">
                <div className="flex items-center justify-between px-1 pb-3 text-[11px] text-white/58">
                  <span className="inline-flex items-center gap-1.5">
                    <ArrowLeftRight className="size-3.5" /> Compare tray
                  </span>
                  <span>
                    {selectedOptions.length
                      ? "Drag intent, ordered priority"
                      : "Choose directions above"}
                  </span>
                </div>
                <div className="flex min-h-28 items-end gap-2 overflow-x-auto px-1 pb-1">
                  {selectedOptions.length ? (
                    selectedOptions.map((option, index) => (
                      <motion.article
                        key={option.id}
                        layout
                        layoutId={`tray-${option.id}`}
                        transition={
                          shouldReduceMotion ? { duration: 0.01 } : spring
                        }
                        className="relative min-w-40 flex-1 rounded-xl bg-white p-3 text-[#24212b] shadow-lg"
                      >
                        <button
                          type="button"
                          aria-label={`Remove ${option.name}`}
                          onClick={() => toggle(option.id)}
                          className="absolute top-2 right-2 grid size-5 place-items-center rounded-full bg-black/[.05] text-black/45 hover:bg-black/[.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7055e9]"
                        >
                          <X className="size-3" />
                        </button>
                        <div
                          className={cn(
                            "h-9 rounded-lg bg-gradient-to-r",
                            option.art,
                          )}
                        />
                        <p className="mt-2 font-semibold text-xs">
                          {option.name}
                        </p>
                        <p className="text-[10px] text-black/45">
                          Priority {index + 1}
                        </p>
                        <div className="mt-2 flex gap-1">
                          <button
                            type="button"
                            onClick={() => move(option.id, -1)}
                            disabled={index === 0}
                            aria-label={`Move ${option.name} earlier`}
                            className="grid size-6 place-items-center rounded-md bg-black/[.05] disabled:opacity-25"
                          >
                            <ChevronLeft className="size-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => move(option.id, 1)}
                            disabled={index === selectedOptions.length - 1}
                            aria-label={`Move ${option.name} later`}
                            className="grid size-6 place-items-center rounded-md bg-black/[.05] disabled:opacity-25"
                          >
                            <ChevronRight className="size-3" />
                          </button>
                        </div>
                      </motion.article>
                    ))
                  ) : (
                    <div className="grid w-full place-items-center py-7 text-center text-xs text-white/45">
                      <Plus className="mb-1 size-4" /> Add a direction to begin
                      comparing
                    </div>
                  )}
                </div>
              </div>
            </section>
          </LayoutGroup>
        </section>
      </div>
    </main>
  );
}
