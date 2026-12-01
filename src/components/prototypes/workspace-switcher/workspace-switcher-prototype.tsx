"use client";

import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Command,
  Layers3,
  MoreHorizontal,
  Plus,
  Users,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";

import { cn } from "@/lib/sona-utils";

type Workspace = {
  id: string;
  name: string;
  subtitle: string;
  progress: number;
  metric: string;
  accent: string;
  accentSoft: string;
  image: string;
  avatars: string[];
};

const WORKSPACES: Workspace[] = [
  {
    id: "northstar",
    name: "Northstar",
    subtitle: "Product launch",
    progress: 72,
    metric: "14 open decisions",
    accent: "#7055e9",
    accentSoft: "#edeaff",
    image: "from-indigo-700 via-violet-600 to-indigo-300",
    avatars: ["AM", "RJ", "SK"],
  },
  {
    id: "atlas",
    name: "Atlas",
    subtitle: "Research synthesis",
    progress: 46,
    metric: "8 interviews tagged",
    accent: "#32a27d",
    accentSoft: "#ddf8ee",
    image: "from-emerald-700 via-teal-500 to-emerald-200",
    avatars: ["CS", "TK", "NM"],
  },
  {
    id: "daylight",
    name: "Daylight",
    subtitle: "Brand system",
    progress: 88,
    metric: "3 reviews remaining",
    accent: "#df8069",
    accentSoft: "#fff0ec",
    image: "from-orange-500 via-rose-400 to-amber-200",
    avatars: ["LA", "DR", "PH"],
  },
  {
    id: "summit",
    name: "Summit",
    subtitle: "Growth planning",
    progress: 31,
    metric: "Next check-in Friday",
    accent: "#5792de",
    accentSoft: "#e9f2ff",
    image: "from-sky-700 via-blue-500 to-cyan-200",
    avatars: ["OM", "EA", "NW"],
  },
];

const spring = { type: "spring", bounce: 0, duration: 0.46 } as const;

function WorkspaceArt({ workspace }: { workspace: Workspace }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative h-24 overflow-hidden rounded-2xl bg-gradient-to-br",
        workspace.image,
      )}
    >
      <span className="absolute -right-4 -bottom-9 size-28 rounded-full bg-white/18 blur-[1px]" />
      <span className="absolute top-4 left-4 size-8 rounded-full border border-white/30 bg-white/12" />
      <span className="absolute right-4 bottom-4 h-1.5 w-16 rounded-full bg-white/46" />
      <span className="absolute right-4 bottom-8 h-1.5 w-10 rounded-full bg-white/22" />
    </div>
  );
}

function AvatarStack({ workspace }: { workspace: Workspace }) {
  return (
    <div
      aria-label={`${workspace.avatars.length} collaborators`}
      className="flex"
      role="img"
    >
      {workspace.avatars.map((avatar, index) => (
        <span
          className="grid size-7 place-items-center rounded-full border-2 border-white bg-foreground font-semibold text-[9px] text-background shadow-sm"
          key={avatar}
          style={{ marginLeft: index === 0 ? 0 : -8 }}
        >
          {avatar}
        </span>
      ))}
    </div>
  );
}

export default function WorkspaceSwitcherPrototype() {
  const [activeId, setActiveId] = useState(WORKSPACES[0].id);
  const shouldReduceMotion = useReducedMotion();
  const activeIndex = WORKSPACES.findIndex(
    (workspace) => workspace.id === activeId,
  );
  const ordered = useMemo(
    () => [
      ...WORKSPACES.slice(activeIndex),
      ...WORKSPACES.slice(0, activeIndex),
    ],
    [activeIndex],
  );
  const active = ordered[0];

  const move = (direction: -1 | 1) => {
    const nextIndex =
      (activeIndex + direction + WORKSPACES.length) % WORKSPACES.length;
    setActiveId(WORKSPACES[nextIndex].id);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f3f1f0] px-5 py-8 text-[#24212b] sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between gap-5 border-b border-black/[0.07] pb-5">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-[#24212b] text-white shadow-sm">
              <Command aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="font-semibold text-sm tracking-[-0.02em]">
                Sona UI
              </p>
              <p className="text-[11px] text-black/48">Interaction study</p>
            </div>
          </div>
          <span className="rounded-full border border-black/[0.08] bg-white/70 px-3 py-1.5 font-medium text-[11px] text-black/55 shadow-sm">
            Spatial workspace switcher
          </span>
        </header>

        <section className="grid gap-10 pt-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:pt-20">
          <div className="max-w-xl">
            <p className="mb-4 font-semibold text-[11px] uppercase tracking-[0.17em] text-[#7055e9]">
              Persistent object study
            </p>
            <h1 className="max-w-lg font-semibold text-4xl tracking-[-0.065em] sm:text-5xl">
              Workspaces switch by coming forward.
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-7 text-black/56">
              The selected workspace stays tangible. Nearby spaces remain in
              view, so changing context feels like moving through an object
              instead of opening a menu.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-xs text-black/56">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-2 shadow-sm ring-1 ring-black/[0.05]">
                <Layers3
                  aria-hidden="true"
                  className="size-3.5 text-[#7055e9]"
                />
                Shared card geometry
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-2 shadow-sm ring-1 ring-black/[0.05]">
                <ArrowLeft
                  aria-hidden="true"
                  className="size-3.5 text-[#7055e9]"
                />
                Drag or use arrow keys
              </span>
            </div>
          </div>

          <section
            aria-label="Workspace switcher"
            className="relative isolate min-h-[470px] rounded-[2rem] border border-white/70 bg-[radial-gradient(circle_at_64%_16%,rgba(124,91,235,.18),transparent_34%),radial-gradient(circle_at_25%_82%,rgba(245,168,150,.18),transparent_28%),rgba(255,255,255,.54)] p-5 shadow-[0_30px_80px_rgba(57,43,89,.14)] backdrop-blur-xl sm:p-7"
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                move(-1);
              }
              if (event.key === "ArrowRight") {
                event.preventDefault();
                move(1);
              }
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-black/48">
                <span className="grid size-7 place-items-center rounded-lg bg-white/78 shadow-sm">
                  <Layers3 aria-hidden="true" className="size-3.5" />
                </span>
                <span>Switch workspace</span>
              </div>
              <div className="flex gap-1.5">
                <button
                  aria-label="Previous workspace"
                  className="grid size-8 place-items-center rounded-full bg-white/74 text-black/60 shadow-sm ring-1 ring-black/[0.05] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7055e9]"
                  onClick={() => move(-1)}
                  type="button"
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                </button>
                <button
                  aria-label="Next workspace"
                  className="grid size-8 place-items-center rounded-full bg-white/74 text-black/60 shadow-sm ring-1 ring-black/[0.05] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7055e9]"
                  onClick={() => move(1)}
                  type="button"
                >
                  <ChevronRight aria-hidden="true" className="size-4" />
                </button>
              </div>
            </div>

            <div
              className="relative mx-auto mt-4 h-[366px] max-w-[510px]"
              role="tablist"
            >
              {ordered.map((workspace, index) => {
                const isActive = index === 0;
                const fanOffsets = [0, -142, 156, -204];
                const fanRotations = [0, -7, 8, -11];

                return (
                  <motion.button
                    animate={{
                      filter: isActive ? "blur(0px)" : "blur(0.25px)",
                      opacity: isActive ? 1 : 0.78 - index * 0.1,
                      rotate: fanRotations[index],
                      scale: isActive ? 1 : 1 - index * 0.065,
                      x: fanOffsets[index],
                      y: isActive ? 28 : 43 + index * 18,
                    }}
                    aria-controls="workspace-details"
                    aria-selected={isActive}
                    className={cn(
                      "absolute inset-x-0 top-0 mx-auto w-[min(100%,330px)] cursor-grab rounded-[26px] border bg-white p-4 text-left shadow-[0_18px_42px_rgba(60,46,88,.16)] outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-[#7055e9] focus-visible:ring-offset-4",
                      isActive
                        ? "border-[#7055e9]/35"
                        : "border-white/90 hover:border-black/10",
                    )}
                    drag={shouldReduceMotion ? false : "x"}
                    dragConstraints={{ left: -80, right: 80 }}
                    dragElastic={0.11}
                    key={workspace.id}
                    onClick={() => setActiveId(workspace.id)}
                    onDragEnd={(_, info) => {
                      if (
                        Math.abs(info.offset.x) > 42 ||
                        Math.abs(info.velocity.x) > 420
                      ) {
                        move(info.offset.x < 0 ? 1 : -1);
                        return;
                      }
                      setActiveId(workspace.id);
                    }}
                    role="tab"
                    style={{
                      borderColor: isActive
                        ? `${workspace.accent}66`
                        : `${workspace.accent}55`,
                      boxShadow: isActive
                        ? "0 24px 54px rgba(60,46,88,.2)"
                        : "0 16px 34px rgba(60,46,88,.12)",
                      transformOrigin: "50% 100%",
                      zIndex: WORKSPACES.length - index,
                    }}
                    transition={
                      shouldReduceMotion ? { duration: 0.01 } : spring
                    }
                    whileTap={
                      shouldReduceMotion
                        ? undefined
                        : { scale: isActive ? 0.985 : 0.965 }
                    }
                  >
                    <WorkspaceArt workspace={workspace} />
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-[17px] tracking-[-0.04em]">
                          {workspace.name}
                        </p>
                        <p className="mt-1 text-[11px] text-black/48">
                          {workspace.subtitle}
                        </p>
                      </div>
                      <div
                        aria-label={`${workspace.progress}% complete`}
                        className="grid size-9 place-items-center rounded-full text-[10px] font-semibold"
                        role="progressbar"
                        style={{
                          background: `conic-gradient(${workspace.accent} ${workspace.progress * 3.6}deg, ${workspace.accentSoft} 0deg)`,
                        }}
                        aria-valuemax={100}
                        aria-valuemin={0}
                        aria-valuenow={workspace.progress}
                      >
                        <span className="grid size-6 place-items-center rounded-full bg-white text-[8px] text-black/62">
                          {workspace.progress}%
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-black/[0.06] pt-3">
                      <AvatarStack workspace={workspace} />
                      {isActive ? (
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2 py-1 font-semibold text-[9px]"
                          style={{
                            backgroundColor: workspace.accentSoft,
                            color: workspace.accent,
                          }}
                        >
                          <Check aria-hidden="true" className="size-3" /> Active
                        </span>
                      ) : (
                        <span className="text-[10px] text-black/42">
                          Bring forward
                        </span>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/80 bg-white/72 p-3 shadow-sm backdrop-blur-md sm:right-7 sm:bottom-7 sm:left-7"
              id="workspace-details"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              role="tabpanel"
              transition={
                shouldReduceMotion
                  ? { duration: 0.01 }
                  : { duration: 0.22, ease: "easeOut" }
              }
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="grid size-8 shrink-0 place-items-center rounded-xl"
                    style={{
                      backgroundColor: active.accentSoft,
                      color: active.accent,
                    }}
                  >
                    <Users aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[12px]">
                      {active.name}
                    </p>
                    <p className="truncate text-[10px] text-black/48">
                      {active.metric}
                    </p>
                  </div>
                </div>
                <button
                  aria-label={`Open ${active.name} actions`}
                  className="grid size-8 shrink-0 place-items-center rounded-lg text-black/48 transition-colors hover:bg-black/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7055e9]"
                  type="button"
                >
                  <MoreHorizontal aria-hidden="true" className="size-4" />
                </button>
              </div>
            </motion.div>
          </section>
        </section>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.07] pt-5 text-[11px] text-black/44">
          <span>
            Click a rear workspace, drag the active card, or use the arrow
            controls.
          </span>
          <button
            className="inline-flex items-center gap-1.5 rounded-full bg-black px-3 py-2 font-medium text-white transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7055e9] focus-visible:ring-offset-2"
            onClick={() => setActiveId(WORKSPACES[0].id)}
            type="button"
          >
            <Plus aria-hidden="true" className="size-3.5" /> Reset stack
          </button>
        </footer>
      </div>
    </main>
  );
}
