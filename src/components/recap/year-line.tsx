"use client";

import { useRef } from "react";

import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/utils";
import {
  chapters,
  commits,
  commitsSoFar,
  DAYS_IN_YEAR,
  formatDay,
  MONTH_STARTS,
  MONTHS,
  releases,
  releasesSoFar,
  stars,
  starsSoFar,
  totals,
} from "./data";
import {
  clamp,
  createWarp,
  lerp,
  smoothstep,
  starPath,
  zoom,
} from "./geometry";
import { gsap, ScrollTrigger, useGSAP } from "./motion";
import styles from "./recap.module.css";
import { WALK_END, yearWarpPoints, ZOOM_END } from "./year-line-timing";

const warp = createWarp(yearWarpPoints);
const LAST_DAY = DAYS_IN_YEAR - 1;
const MAX_UP = Math.max(...commits);
const MAX_DOWN = Math.max(...stars);
const NOV_30 = commits.indexOf(MAX_UP);
const SEP_3 = stars.indexOf(MAX_DOWN);

/** What the scene shows at a scroll position: the day, and how far it has pulled back. */
function sceneAt(progress: number) {
  return {
    day: warp.at(clamp(progress / WALK_END, 0, 1)),
    pullBack: smoothstep(WALK_END, ZOOM_END, progress),
  };
}

const plural = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;

function describeDay(day: number) {
  const parts = [
    commits[day] && plural(commits[day], "commit"),
    releases[day] && plural(releases[day], "release"),
    stars[day] && plural(stars[day], "star"),
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : "A quiet day";
}

export function YearLine() {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const brandRef = useRef<HTMLSpanElement>(null);
  const dateRef = useRef<HTMLParagraphElement>(null);
  const detailRef = useRef<HTMLParagraphElement>(null);
  const commitsRef = useRef<HTMLElement>(null);
  const releasesRef = useRef<HTMLElement>(null);
  const starsRef = useRef<HTMLElement>(null);
  const chaptersRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();

  useGSAP(
    () => {
      const root = rootRef.current;
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      if (!root || !canvas || !context || !brandRef.current) return;

      const ink = getComputedStyle(canvas).color;
      const brand = getComputedStyle(brandRef.current).color;
      const fontFamily = getComputedStyle(canvas).fontFamily;
      const chapterItems = Array.from(
        chaptersRef.current?.querySelectorAll("li") ?? [],
      );

      let width = 0;
      let height = 0;
      let target = reduceMotion ? 1 : 0;
      let shown = target;
      let stale = true;
      let hoverX: number | null = null;
      let shownDay = -1;
      let shownChapter = -1;
      /** Set while a drag or its glide leads and the page scroll follows. */
      let leading = false;

      const scaleOf = (pullBack: number) => {
        const near = clamp(width / 90, 9, 16);
        const far = (width * 0.92) / DAYS_IN_YEAR;
        return zoom(near, far, pullBack);
      };

      const setReadout = (day: number, pullBack: number, hovering: boolean) => {
        const key = pullBack > 0.5 && !hovering ? DAYS_IN_YEAR : day;
        if (key !== shownDay) {
          shownDay = key;
          const whole = key === DAYS_IN_YEAR;
          const index = whole ? LAST_DAY : day;
          if (dateRef.current)
            dateRef.current.textContent = whole ? "2026" : formatDay(day);
          if (detailRef.current)
            detailRef.current.textContent = whole
              ? "The whole year on one line"
              : describeDay(day);
          if (commitsRef.current)
            commitsRef.current.textContent = String(commitsSoFar[index]);
          if (releasesRef.current)
            releasesRef.current.textContent = String(releasesSoFar[index]);
          if (starsRef.current)
            starsRef.current.textContent = String(starsSoFar[index]);
        }

        let chapter = 0;
        while (
          chapter + 1 < chapters.length &&
          chapters[chapter + 1].day <= day
        )
          chapter += 1;
        if (chapter !== shownChapter) {
          shownChapter = chapter;
          for (const [index, item] of chapterItems.entries()) {
            item.dataset.state =
              index === chapter ? "current" : index < chapter ? "past" : "next";
          }
        }
      };

      const render = (progress: number) => {
        if (width === 0 || height === 0) return;
        const { day, pullBack } = sceneAt(progress);
        const perDay = scaleOf(pullBack);
        const camera = lerp(day, DAYS_IN_YEAR / 2, pullBack);
        const xOf = (value: number) => width / 2 + (value - camera) * perDay;

        // One scale for both directions: a commit up is as tall as a star down.
        const top = 34;
        const bottom = 44;
        const gap = 7;
        const unit = (height - top - bottom - gap * 2) / (MAX_UP + MAX_DOWN);
        const baseline = top + MAX_UP * unit + gap;

        context.clearRect(0, 0, width, height);
        context.font = `500 13px ${fontFamily}`;
        context.textBaseline = "alphabetic";

        const canHover = pullBack > 0.9 && hoverX !== null;
        const readDay = canHover
          ? clamp(
              Math.floor(
                (hoverX as number) / perDay + camera - width / 2 / perDay,
              ),
              0,
              LAST_DAY,
            )
          : clamp(Math.floor(day), 0, LAST_DAY);

        const spread = width < 640 ? 34 : 62;
        const first = Math.max(0, Math.floor(camera - width / 2 / perDay) - 1);
        const last = Math.min(
          LAST_DAY,
          Math.ceil(camera + width / 2 / perDay) + 1,
        );

        for (let index = first; index <= last; index += 1) {
          const x = xOf(index + 0.5);
          // Bars stand up as the day arrives, and lie down again on the way back.
          const rise = smoothstep(index - 0.6, index + 0.9, day);
          const focus =
            (1 - pullBack) * Math.exp(-(((x - width / 2) / spread) ** 2));
          const bar =
            Math.max(1, Math.min(perDay * 0.5, 6)) * (1 + focus * 0.6);
          const dimmed = canHover && index !== readDay ? 0.35 : 1;

          if (rise < 1 || (commits[index] === 0 && stars[index] === 0)) {
            context.globalAlpha = 0.2 + focus * 0.3;
            context.fillStyle = ink;
            context.fillRect(x - 0.75, baseline - 1, 1.5, 2);
          }
          if (rise === 0) continue;

          context.globalAlpha = dimmed;
          let peak = baseline - gap;
          if (commits[index] > 0) {
            const length = Math.max(2, commits[index] * unit * rise);
            peak -= length;
            const corner = Math.min(bar / 2, 4);
            context.fillStyle = ink;
            context.beginPath();
            context.roundRect(x - bar / 2, peak, bar, length, [
              corner,
              corner,
              0,
              0,
            ]);
            context.fill();
          }

          if (releases[index] > 0 && pullBack < 1) {
            context.strokeStyle = ink;
            context.lineWidth = 1.5;
            context.globalAlpha = rise * (1 - pullBack) * dimmed;
            for (let i = 0; i < releases[index]; i += 1) {
              context.beginPath();
              context.arc(x, peak - 9 - i * 9, 2.75 * rise, 0, Math.PI * 2);
              context.stroke();
            }
          }

          if (stars[index] > 0) {
            const length = Math.max(2, stars[index] * unit * rise);
            const from = baseline + gap;
            context.globalAlpha = dimmed;
            context.fillStyle = brand;
            context.fillRect(x - bar / 2, from, bar, length);
            const tip = lerp(6.5, 3, pullBack) * (1 + focus * 0.9) * rise;
            context.fill(
              new Path2D(starPath(x, from + length, tip, tip * 1.3)),
            );
          }
        }

        context.fillStyle = ink;
        context.textAlign = "left";
        const monthWidth = 30 * perDay;
        for (const [month, start] of MONTH_STARTS.entries()) {
          const x = xOf(start);
          if (x < -monthWidth || x > width + 8) continue;
          const label =
            monthWidth < 38
              ? MONTHS[month][0]
              : monthWidth < 90
                ? MONTHS[month].slice(0, 3)
                : MONTHS[month];
          context.globalAlpha = 0.62;
          context.fillText(label, x, height - 10);
        }

        if (pullBack > 0) {
          context.globalAlpha = canHover ? 0 : pullBack;
          context.textAlign = "right";
          const edge = xOf(NOV_30) - 8;
          context.fillText(`${MAX_UP} commits, Nov 30`, edge, top + gap + 4);
          context.fillText(
            `${MAX_DOWN} stars, Sep 3`,
            xOf(SEP_3) - 8,
            baseline + gap + MAX_DOWN * unit,
          );
        }

        const headAlpha = canHover ? 0.5 : 0.5 * (1 - pullBack);
        if (headAlpha > 0) {
          const headX = canHover ? xOf(readDay + 0.5) : width / 2;
          context.globalAlpha = headAlpha * 0.5;
          context.fillRect(headX - 0.5, 0, 1, height - 28);
        }
        context.globalAlpha = 1;

        setReadout(readDay, pullBack, canHover);
      };

      const resize = new ResizeObserver(([entry]) => {
        width = entry.contentRect.width;
        height = entry.contentRect.height;
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        stale = true;
      });
      resize.observe(canvas);

      // Follows the scroll position closely, and a dragging finger exactly.
      const tick = (_time: number, delta: number) => {
        const distance = target - shown;
        if (distance === 0 && !stale) return;
        shown =
          leading || Math.abs(distance) < 0.00002
            ? target
            : shown + distance * (1 - Math.exp(-delta / 80));
        stale = false;
        render(shown);
      };
      gsap.ticker.add(tick);

      const hover = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        hoverX = event.clientX - canvas.getBoundingClientRect().left;
        stale = true;
      };
      const unhover = () => {
        hoverX = null;
        stale = true;
      };
      canvas.addEventListener("pointermove", hover);
      canvas.addEventListener("pointerleave", unhover);

      const cleanups = [
        () => resize.disconnect(),
        () => gsap.ticker.remove(tick),
        () => canvas.removeEventListener("pointermove", hover),
        () => canvas.removeEventListener("pointerleave", unhover),
      ];

      if (!reduceMotion) {
        const trigger = ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            if (!leading) target = self.progress;
          },
          onRefresh: (self) => {
            if (!leading) target = self.progress;
          },
        });

        let drag: {
          id: number;
          x: number;
          day: number;
          samples: { x: number; time: number }[];
        } | null = null;
        let glide: gsap.core.Tween | undefined;

        const goToDay = (day: number) => {
          target = warp.invert(clamp(day, 0, DAYS_IN_YEAR)) * WALK_END;
          window.scrollTo({
            top: trigger.start + target * (trigger.end - trigger.start),
            behavior: "instant",
          });
        };
        const letGo = () => {
          glide?.kill();
          glide = undefined;
          leading = false;
          target = trigger.progress;
        };

        const grab = (event: PointerEvent) => {
          if (event.button !== 0) return;
          const { day, pullBack } = sceneAt(shown);
          if (pullBack > 0.05) return;
          glide?.kill();
          leading = true;
          target = shown;
          canvas.setPointerCapture(event.pointerId);
          drag = {
            id: event.pointerId,
            x: event.clientX,
            day,
            samples: [{ x: event.clientX, time: event.timeStamp }],
          };
        };
        const move = (event: PointerEvent) => {
          if (drag?.id !== event.pointerId) return;
          goToDay(drag.day - (event.clientX - drag.x) / scaleOf(0));
          drag.samples.push({ x: event.clientX, time: event.timeStamp });
          if (drag.samples.length > 6) drag.samples.shift();
        };
        const release = (event: PointerEvent) => {
          if (drag?.id !== event.pointerId) return;
          const oldest = drag.samples[0];
          const held = event.timeStamp - (drag.samples.at(-1)?.time ?? 0);
          const elapsed = event.timeStamp - oldest.time;
          const perDay = scaleOf(0);
          // Carry the flick on from the finger's own speed.
          const velocity =
            held > 80 || elapsed <= 0
              ? 0
              : (oldest.x - event.clientX) / elapsed / perDay;
          const from = sceneAt(target).day;
          drag = null;
          if (Math.abs(velocity) < 0.005) {
            letGo();
            return;
          }
          const state = { day: from };
          const duration = 1.1;
          // power3.out leaves at 4x its average speed, so this distance makes
          // the first frame of the glide match the last frame of the drag.
          const distance = (velocity * duration * 1000) / 4;
          glide = gsap.to(state, {
            day: clamp(from + distance, 0, DAYS_IN_YEAR),
            duration,
            ease: "power3.out",
            onUpdate: () => goToDay(state.day),
            onComplete: letGo,
          });
        };
        const cancel = (event: PointerEvent) => {
          if (drag?.id !== event.pointerId) return;
          drag = null;
          letGo();
        };
        const interrupt = () => {
          if (glide && !drag) letGo();
        };

        canvas.addEventListener("pointerdown", grab);
        canvas.addEventListener("pointermove", move);
        canvas.addEventListener("pointerup", release);
        canvas.addEventListener("pointercancel", cancel);
        window.addEventListener("wheel", interrupt, { passive: true });
        window.addEventListener("touchstart", interrupt, { passive: true });
        window.addEventListener("keydown", interrupt);
        cleanups.push(() => {
          glide?.kill();
          trigger.kill();
          canvas.removeEventListener("pointerdown", grab);
          canvas.removeEventListener("pointermove", move);
          canvas.removeEventListener("pointerup", release);
          canvas.removeEventListener("pointercancel", cancel);
          window.removeEventListener("wheel", interrupt);
          window.removeEventListener("touchstart", interrupt);
          window.removeEventListener("keydown", interrupt);
        });
      }

      return () => {
        for (const cleanup of cleanups) cleanup();
      };
    },
    { scope: rootRef, dependencies: [reduceMotion], revertOnUpdate: true },
  );

  return (
    <section
      ref={rootRef}
      data-theme="light"
      aria-labelledby="year-title"
      className="relative bg-background text-foreground motion-safe:h-[620vh]"
    >
      <div className="motion-safe:sticky motion-safe:top-0 motion-safe:h-lvh">
        <div className="flex h-svh flex-col pt-6 md:pt-10 motion-reduce:h-auto">
          <h2 id="year-title" className="sr-only">
            The year, day by day
          </h2>
          <div className="flex flex-col gap-x-10 gap-y-5 px-5 sm:px-8 landscape:flex-row landscape:items-start landscape:justify-between">
            <div className="min-w-0 flex-1">
              <p
                ref={dateRef}
                aria-hidden="true"
                className="whitespace-nowrap font-helvetica-neue font-medium text-[min(21vw,24svh,13rem)] landscape:text-[min(16vw,24svh,13rem)] leading-[0.95] tracking-[-0.045em]"
              >
                Jan 1
              </p>
              <ol
                ref={chaptersRef}
                className="relative mt-3 h-[3.9em] max-w-[40ch] font-helvetica-neue font-medium text-[clamp(1.25rem,2.1vw,1.9rem)] leading-tight tracking-[-0.02em] motion-reduce:flex motion-reduce:h-auto motion-reduce:flex-col motion-reduce:gap-3 sm:h-[2.6em]"
              >
                {chapters.map((chapter, index) => (
                  <li
                    key={chapter.day}
                    data-state={index === 0 ? "current" : "next"}
                    className={cn(
                      "text-balance motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-0",
                      styles.chapter,
                    )}
                  >
                    <span className="sr-only motion-reduce:not-sr-only">
                      {formatDay(chapter.day)}:{" "}
                    </span>
                    {chapter.text}
                  </li>
                ))}
              </ol>
            </div>

            <dl className="grid shrink-0 grid-cols-3 gap-x-6 lg:min-w-96 landscape:pt-2">
              <Count
                label="Commits"
                valueRef={commitsRef}
                total={totals.commits}
              >
                <span className="h-3.5 w-1 rounded-t-full bg-foreground" />
              </Count>
              <Count
                label="Releases"
                valueRef={releasesRef}
                total={totals.releases}
              >
                <span className="size-2.5 rounded-full border-[1.5px] border-foreground" />
              </Count>
              <Count label="Stars" valueRef={starsRef} total={totals.stars}>
                <svg
                  viewBox="-50 -50 100 100"
                  className="size-4 text-site-brand"
                  role="presentation"
                >
                  <path d={starPath(0, 0, 50, 50)} fill="currentColor" />
                </svg>
              </Count>
            </dl>
          </div>

          <p
            ref={detailRef}
            aria-hidden="true"
            className="mt-3 px-5 text-center text-muted-foreground text-sm sm:px-8 landscape:mt-0"
          >
            A quiet day
          </p>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={`Commits rise above the line and GitHub stars hang below it, one mark per day. The tallest day is November 30 with ${MAX_UP} commits. September 3 brought ${MAX_DOWN} stars.`}
            className="min-h-36 w-full flex-1 cursor-grab touch-pan-y select-none font-helvetica-neue active:cursor-grabbing motion-reduce:h-96 motion-reduce:flex-none motion-reduce:cursor-default"
          />
          <span ref={brandRef} className="hidden text-site-brand" />
        </div>
      </div>
    </section>
  );
}

function Count({
  label,
  total,
  valueRef,
  children,
}: {
  label: string;
  total: number;
  valueRef: React.RefObject<HTMLElement | null>;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col-reverse justify-end">
      <dt className="flex items-center gap-2 text-muted-foreground text-sm">
        <span aria-hidden="true" className="grid size-4 place-items-center">
          {children}
        </span>
        {label}
      </dt>
      <dd className="font-helvetica-neue font-medium text-[clamp(1.75rem,3.4vw,3rem)] leading-tight tracking-[-0.03em]">
        <span className="sr-only">{total}</span>
        <span
          aria-hidden="true"
          ref={valueRef as React.RefObject<HTMLSpanElement | null>}
        >
          {total}
        </span>
      </dd>
    </div>
  );
}
