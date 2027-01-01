"use client";

import { type CSSProperties, useRef } from "react";

import Link from "@/components/common/link";
import { cn } from "@/lib/utils";
import { coverRadius, lerp, starPath, zoom } from "./geometry";
import { gsap, MOTION_OK, useGSAP } from "./motion";
import styles from "./recap.module.css";

const order = (index: number) => ({ "--i": index }) as CSSProperties;

/**
 * The year, with the star standing in for its zero. Scrolling grows that same
 * star until it is the page, and the first sentence is already inside it.
 */
export function Opening() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(MOTION_OK, () => {
        const root = rootRef.current;
        const stage = stageRef.current;
        const star = starRef.current;
        const path = pathRef.current;
        if (!root || !stage || !star || !path) return;

        const flood = { progress: 0 };
        const lean = { x: 0, y: 0, grow: 0 };

        const measure = () => {
          const glyph = star.getBoundingClientRect();
          const frame = stage.getBoundingClientRect();
          const aspect = glyph.height / glyph.width;
          return {
            width: glyph.width,
            height: glyph.height,
            // Measured against the stage, so scroll position does not matter.
            toCenterX:
              frame.width / 2 - (glyph.left - frame.left) - glyph.width / 2,
            toCenterY:
              frame.height / 2 - (glyph.top - frame.top) - glyph.height / 2,
            frameWidth: frame.width,
            cover:
              coverRadius(frame.width / 2, frame.height / 2, aspect) * 1.04,
          };
        };
        let size = measure();

        // The path is redrawn instead of the SVG being scaled, so its edge
        // stays sharp at any size. Units are hundredths of the glyph's box.
        const draw = () => {
          if (size.width === 0 || size.height === 0) return;
          const { progress } = flood;
          const rest = 1 - progress;
          const radius =
            zoom(50, (size.cover / size.width) * 100, progress) *
            (1 + lean.grow * rest);
          path.setAttribute(
            "d",
            starPath(
              ((lerp(0, size.toCenterX, progress) + lean.x * rest) /
                size.width) *
                100,
              ((lerp(0, size.toCenterY, progress) + lean.y * rest) /
                size.height) *
                100,
              radius,
              radius,
            ),
          );
        };

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
            invalidateOnRefresh: true,
            onRefresh: () => {
              size = measure();
              draw();
            },
          },
        });

        timeline
          .to("[data-opening='meta']", { opacity: 0, duration: 0.1 }, 0)
          .to(
            flood,
            { progress: 1, duration: 0.56, ease: "power1.in", onUpdate: draw },
            0.02,
          )
          .to(
            "[data-opening='before']",
            {
              x: () => -size.frameWidth * 0.5,
              duration: 0.5,
              ease: "power2.in",
            },
            0.02,
          )
          .to(
            "[data-opening='after']",
            {
              x: () => size.frameWidth * 0.5,
              duration: 0.5,
              ease: "power2.in",
            },
            0.02,
          )
          .set("[data-opening='statement']", { autoAlpha: 1 }, 0.5)
          .fromTo(
            "[data-opening='line']",
            { yPercent: 125 },
            {
              yPercent: 0,
              duration: 0.18,
              stagger: 0.035,
              ease: "power3.out",
            },
            0.56,
          )
          .fromTo(
            "[data-opening='note']",
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.14, ease: "power2.out" },
            0.7,
          )
          .to({}, { duration: 0.14 }, 0.86);

        // The star notices the pointer: it leans over and opens up a little.
        const follow = (event: PointerEvent) => {
          if (event.pointerType !== "mouse" || flood.progress > 0.02) return;
          const box = star.getBoundingClientRect();
          const dx = event.clientX - (box.left + box.width / 2);
          const dy = event.clientY - (box.top + box.height / 2);
          const near = Math.exp(
            -((Math.hypot(dx, dy) / (box.height * 0.9)) ** 2),
          );
          gsap.to(lean, {
            x: dx * 0.16 * near,
            y: dy * 0.16 * near,
            grow: 0.16 * near,
            duration: 0.7,
            ease: "power3.out",
            overwrite: true,
            onUpdate: draw,
          });
        };
        const settle = () => {
          gsap.to(lean, {
            x: 0,
            y: 0,
            grow: 0,
            duration: 0.9,
            ease: "power3.out",
            overwrite: true,
            onUpdate: draw,
          });
        };
        stage.addEventListener("pointermove", follow);
        stage.addEventListener("pointerleave", settle);

        return () => {
          stage.removeEventListener("pointermove", follow);
          stage.removeEventListener("pointerleave", settle);
          gsap.killTweensOf(lean);
          path.setAttribute("d", starPath(0, 0, 50, 50));
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      data-theme="light"
      aria-labelledby="recap-title"
      className="relative bg-site-brand motion-safe:h-[300vh]"
    >
      <div
        ref={stageRef}
        className="relative overflow-clip motion-safe:sticky motion-safe:top-0 motion-safe:h-lvh"
      >
        <div className="relative flex h-svh flex-col justify-between px-5 py-5 text-background sm:px-8 sm:py-7">
          <div
            data-opening="meta"
            className="flex items-center justify-between font-helvetica-neue font-medium text-base sm:text-lg"
          >
            <Link
              href="/"
              className="rounded-sm py-2 outline-offset-4 focus-visible:outline-2 focus-visible:outline-background"
            >
              Sona UI
            </Link>
            <a
              href="#card"
              className="rounded-sm py-2 outline-offset-4 focus-visible:outline-2 focus-visible:outline-background"
            >
              Skip to the card
            </a>
          </div>

          <h1
            id="recap-title"
            className="text-center font-helvetica-neue font-medium text-[min(38vw,72svh)] leading-[0.8] tracking-[-0.045em]"
          >
            <span className="sr-only">Sona UI in 2026</span>
            <span aria-hidden="true" className="whitespace-nowrap">
              <span data-opening="before" className="inline-block">
                <span className={cn("inline-block", styles.rise)}>2</span>
              </span>
              {/* As tall as a digit (0.714em) and standing on the same baseline. */}
              <svg
                ref={starRef}
                viewBox="-50 -50 100 100"
                preserveAspectRatio="none"
                className="mr-[0.018em] ml-[0.06em] inline-block h-[0.714em] w-[0.55em] overflow-visible align-baseline"
                role="presentation"
              >
                <g className={styles.spark}>
                  <path
                    ref={pathRef}
                    d={starPath(0, 0, 50, 50)}
                    fill="currentColor"
                  />
                </g>
              </svg>
              <span data-opening="after" className="mr-[0.05em] inline-block">
                <span
                  className={cn("inline-block", styles.rise)}
                  style={order(1)}
                >
                  2
                </span>
                <span
                  className={cn("inline-block", styles.rise)}
                  style={order(2)}
                >
                  6
                </span>
              </span>
            </span>
          </h1>

          <div
            data-opening="meta"
            className="flex items-end justify-between gap-8 text-base leading-snug sm:text-lg"
          >
            <p
              className={cn("max-w-[26ch] text-pretty", styles.rise)}
              style={order(5)}
            >
              One year of an open source library, told by its commits, releases
              and stars.
            </p>
            <p
              className={cn("motion-reduce:hidden", styles.rise)}
              style={order(6)}
            >
              Scroll
            </p>
          </div>
        </div>

        <div
          data-opening="statement"
          className="grid place-items-center px-5 text-foreground motion-safe:invisible motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-0 motion-safe:h-svh motion-reduce:bg-background motion-reduce:py-32 sm:px-8"
        >
          <div className="flex w-full max-w-5xl flex-col gap-8">
            <h2 className="font-helvetica-neue font-medium text-[clamp(3rem,10.5vw,9.5rem)] leading-[0.95] tracking-[-0.045em]">
              <span className={styles.mask}>
                <span data-opening="line" className="block">
                  It was not
                </span>
              </span>
              <span className={styles.mask}>
                <span data-opening="line" className="block">
                  a steady year.
                </span>
              </span>
            </h2>
            <p
              data-opening="note"
              className="max-w-[38ch] text-pretty text-lg text-muted-foreground leading-relaxed sm:text-xl"
            >
              Sona UI shipped 37 releases in 2026. Between February and July,
              144 days passed without one.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
