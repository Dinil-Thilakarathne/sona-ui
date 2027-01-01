"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";

import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/utils";
import Button from "@/registry/sonaui/button/button";
import {
  PhysicsCircle,
  PhysicsScene,
} from "@/registry/sonaui/physics-scene/physics-scene";
import { dayOfYear, monthly, stars } from "./data";
import { clamp, gridCenters, starPath } from "./geometry";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "./motion";
import styles from "./recap.module.css";

const COUNT = monthly.stars[8];
const SEP_3 = dayOfYear("09-03");

/** One entry per star given in September, in order: was it given on the 3rd? */
const septemberStars = stars
  .slice(dayOfYear("09-01"), dayOfYear("10-01"))
  .flatMap((count, index) =>
    Array.from({ length: count }, () => dayOfYear("09-01") + index === SEP_3),
  );
const ON_SEP_3 = septemberStars.filter(Boolean).length;

const HOLD_BEFORE_DROP = 420;

type Layout = {
  width: number;
  size: number;
  centers: { x: number; y: number }[];
};

function Star({ solid, className }: { solid: boolean; className?: string }) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      role="presentation"
      className={cn("text-background", !solid && "opacity-40", className)}
    >
      <path d={starPath(0, 0, 50, 50)} fill="currentColor" />
    </svg>
  );
}

/**
 * Every star September brought, one body each. They line up in the order they
 * were given, then the scene lets go and they can be thrown around.
 */
export function September() {
  const rootRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [layout, setLayout] = useState<Layout | null>(null);
  const [lit, setLit] = useState(false);
  const [released, setReleased] = useState(false);
  const [told, setTold] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [round, setRound] = useState(0);
  const [canThrow, setCanThrow] = useState(false);
  const dropTimer = useRef<number | undefined>(undefined);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const scene = sceneRef.current;
        if (!scene) return;

        // Dragging a body blocks touch scrolling, so touch gets the drop only.
        setCanThrow(window.matchMedia("(pointer: fine)").matches);

        const arrange = () => {
          const { width, height } = scene.getBoundingClientRect();
          if (width === 0 || height === 0) return;
          const { cell, centers } = gridCenters(COUNT, width, height);
          const size = Math.round(
            Math.min(clamp(width * 0.033 + 17, 28, 68), cell * 0.92),
          );
          // Height alone changes when a phone hides its toolbar; ignore that.
          setLayout((current) =>
            current?.width === width ? current : { width, size, centers },
          );
        };
        const resize = new ResizeObserver(arrange);

        const trigger = rootRef.current;
        ScrollTrigger.create({
          trigger,
          start: "top bottom+=60%",
          once: true,
          onEnter: () => resize.observe(scene),
        });
        ScrollTrigger.create({
          trigger,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => setOnScreen(self.isActive),
        });
        ScrollTrigger.create({
          trigger,
          start: "top 55%",
          onEnter: () => setLit(true),
        });
        ScrollTrigger.create({
          trigger,
          start: () => `top top-=${Math.round(window.innerHeight * 0.3)}`,
          onEnter: () => {
            setReleased(true);
            setTold(true);
          },
        });

        return () => resize.disconnect();
      });
    },
    { scope: rootRef },
  );

  useEffect(() => () => window.clearTimeout(dropTimer.current), []);

  const dropAgain = () => {
    window.clearTimeout(dropTimer.current);
    setReleased(false);
    setRound((current) => current + 1);
    dropTimer.current = window.setTimeout(
      () => setReleased(true),
      HOLD_BEFORE_DROP,
    );
  };

  return (
    <section
      ref={rootRef}
      data-theme="light"
      aria-labelledby="september-title"
      className="relative bg-site-brand text-background motion-safe:h-[230vh]"
    >
      <div className="motion-safe:sticky motion-safe:top-0 motion-safe:h-lvh">
        <div
          className="relative motion-safe:h-svh"
          data-lit={lit}
          data-shown={told}
        >
          <div ref={sceneRef} className="absolute inset-0">
            {layout && !reduceMotion && (
              <PhysicsScene
                key={layout.width}
                resetKey={round}
                paused={!released || !onScreen}
                enableDrag={canThrow}
                gravity={{ x: 0, y: 1 }}
                friction={0.04}
                restitution={0.38}
                ariaLabel={`${COUNT} stars, one for each person who starred the repo in September`}
                className="size-full min-h-0 rounded-none border-0 bg-transparent"
              >
                {septemberStars.map((solid, index) => (
                  <PhysicsCircle
                    // biome-ignore lint/suspicious/noArrayIndexKey: the list is fixed and its order is the data
                    key={index}
                    size={layout.size}
                    position={layout.centers[index]}
                    className={cn(
                      canThrow && "cursor-grab active:cursor-grabbing",
                    )}
                  >
                    <span
                      className={cn("absolute inset-[-16%]", styles.star)}
                      style={{ "--i": index } as CSSProperties}
                    >
                      <Star solid={solid} className="size-full" />
                    </span>
                  </PhysicsCircle>
                ))}
              </PhysicsScene>
            )}
          </div>

          <div className="pointer-events-none relative z-10 flex flex-col items-start gap-6 px-5 pt-16 sm:px-8 sm:pt-20 motion-reduce:pb-20">
            <h2
              id="september-title"
              className="font-helvetica-neue font-medium text-[clamp(3rem,min(10.5vw,17svh),9.5rem)] leading-[0.95] tracking-[-0.045em]"
            >
              <span className={styles.mask}>
                <span className={styles.line}>{COUNT} stars</span>
              </span>
              <span className={styles.mask}>
                <span
                  className={styles.line}
                  style={{ "--i": 1 } as CSSProperties}
                >
                  in September.
                </span>
              </span>
            </h2>
            <div
              className={cn(
                "flex flex-col items-start gap-6 motion-safe:transition-[opacity,translate] motion-safe:delay-200 motion-safe:duration-700",
                !told &&
                  "motion-safe:invisible motion-safe:translate-y-6 motion-safe:opacity-0",
              )}
            >
              <p className="max-w-[40ch] text-pretty text-lg leading-relaxed sm:text-xl">
                More than every other month since the project began, combined.
                The {ON_SEP_3} solid ones all came on September 3.
              </p>
              <Button
                size="lg"
                onClick={dropAgain}
                className="pointer-events-auto motion-reduce:hidden"
              >
                Drop them again
              </Button>
            </div>
            <div
              aria-hidden="true"
              className="flex flex-wrap gap-2 motion-safe:hidden"
            >
              {septemberStars.map((solid, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: the list is fixed and its order is the data
                <Star key={index} solid={solid} className="size-10" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
