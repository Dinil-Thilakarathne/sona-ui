"use client";

import { motion } from "motion/react";
import { useId, useState } from "react";

import { motionTransition } from "@/lib/sona-motion";
import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/utils";
import AnimatedSwitch from "@/registry/sonaui/animated-switch/animated-switch";
import FluidTabs from "@/registry/sonaui/fluid-tabs/fluid-tabs";
import { MONTHS, monthly } from "./data";

const metrics = {
  commits: { title: "Commits", one: "commit", many: "commits" },
  releases: { title: "Releases", one: "release", many: "releases" },
  stars: { title: "Stars", one: "new star", many: "new stars" },
} as const;

type Metric = keyof typeof metrics;

const SEPTEMBER = 8;

/** The year by month. Fluid Tabs picks the measure, Animated Switch drops the outlier. */
export function MonthChart() {
  const [metric, setMetric] = useState<Metric>("stars");
  const [hideSeptember, setHideSeptember] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const panelId = useId();
  const switchId = useId();

  const values = monthly[metric].map((value, month) =>
    hideSeptember && month === SEPTEMBER ? null : value,
  );
  const max = Math.max(...values.map((value) => value ?? 0));
  const month = hovered ?? values.indexOf(max);
  const value = values[month];
  const { one, many } = metrics[metric];

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <FluidTabs
          ariaLabel="Measure"
          value={metric}
          onValueChange={(next) => setMetric(next as Metric)}
          tabs={Object.entries(metrics).map(([key, { title }]) => ({
            value: key,
            title,
            ariaControls: panelId,
          }))}
        />
        <span className="flex items-center gap-3 text-sm">
          <span id={switchId}>Leave out September</span>
          <AnimatedSwitch
            aria-labelledby={switchId}
            checked={hideSeptember}
            onCheckedChange={setHideSeptember}
          />
        </span>
      </div>

      <div id={panelId} role="tabpanel" aria-label={metrics[metric].title}>
        <p
          aria-hidden="true"
          className="font-helvetica-neue font-medium text-2xl tracking-[-0.03em] sm:text-3xl"
        >
          {value === null ? "Left out" : `${value} ${value === 1 ? one : many}`}{" "}
          <span className="text-muted-foreground">in {MONTHS[month]}</span>
        </p>
        <div
          aria-hidden="true"
          className="mt-6 grid h-56 grid-cols-12 sm:h-72"
          onPointerLeave={() => setHovered(null)}
        >
          {values.map((count, index) => (
            <div
              key={MONTHS[index]}
              className="flex h-full min-w-0 flex-col items-center gap-2"
              onPointerEnter={() => setHovered(index)}
              onPointerDown={() => setHovered(index)}
            >
              <div className="relative w-full flex-1 border-border border-b">
                <div className="absolute bottom-0 left-1/2 h-full w-[clamp(0.5rem,42%,1.5rem)] -translate-x-1/2 overflow-clip">
                  {/* Moves instead of stretching, so the rounded end keeps its shape. */}
                  <motion.div
                    className={cn(
                      "size-full rounded-t-sm bg-site-brand transition-opacity duration-200",
                      index !== month && "opacity-45",
                    )}
                    initial={false}
                    animate={{
                      y: `${100 - ((count ?? 0) / max) * 100}%`,
                    }}
                    transition={
                      reduceMotion
                        ? motionTransition.instant
                        : {
                            ...motionTransition.expressive,
                            duration: 0.55,
                            delay: index * 0.018,
                          }
                    }
                  />
                </div>
              </div>
              <span
                className={cn(
                  "text-xs transition-colors",
                  index === month ? "text-foreground" : "text-muted-foreground",
                )}
              >
                <span className="sm:hidden">{MONTHS[index][0]}</span>
                <span className="max-sm:hidden">
                  {MONTHS[index].slice(0, 3)}
                </span>
              </span>
            </div>
          ))}
        </div>
        <table className="sr-only">
          <caption>{metrics[metric].title} by month in 2026</caption>
          <tbody>
            {monthly[metric].map((count, index) => (
              <tr key={MONTHS[index]}>
                <th scope="row">{MONTHS[index]}</th>
                <td>{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
