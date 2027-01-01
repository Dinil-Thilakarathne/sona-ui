"use client";

import { type ReactNode, useRef } from "react";

import Link from "@/components/common/link";
import { cn } from "@/lib/utils";
import ExpandingActionDemo from "@/registry/examples/expanding-action/expanding-action-demo";
import FluidSliderDemo from "@/registry/examples/fluid-slider/fluid-slider-demo";
import SwipeActionRowDemo from "@/registry/examples/swipe-action-row/swipe-action-row-demo";
import Marquee from "@/registry/sonaui/marquee/marquee";
import SplitText from "@/registry/sonaui/split-text/split-text";
import { library } from "./data";
import { starPath } from "./geometry";
import { MonthChart } from "./month-chart";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "./motion";

const headlineMotion = {
  yPercent: 55,
  rotate: 0,
  opacity: 0,
  duration: 1,
  stagger: 0.06,
  ease: "power4.out",
};

const half = Math.ceil(library.length / 2);
const rows = [library.slice(0, half), library.slice(half)];

export function Library() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const tiles = gsap.utils.toArray<HTMLElement>("[data-tile]");
        gsap.set(tiles, { opacity: 0, y: 72, scale: 0.97 });
        ScrollTrigger.batch(tiles, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1,
              stagger: 0.09,
              ease: "sona-enter",
              // Leftover transforms would trap menus and popovers in the tile.
              clearProps: "transform,opacity",
            }),
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      data-theme="light"
      aria-labelledby="library-title"
      className="relative overflow-x-clip bg-background py-[clamp(6rem,14vw,12rem)] text-foreground"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 sm:px-8">
        <div className="flex flex-col gap-7">
          <SplitText
            scrollTrigger
            mask={false}
            variant="words"
            animationProps={headlineMotion}
          >
            <h2
              id="library-title"
              className="max-w-[12ch] font-helvetica-neue font-medium text-[clamp(3rem,10.5vw,9.5rem)] leading-[0.95] tracking-[-0.045em]"
            >
              Ten components became 37.
            </h2>
          </SplitText>
          <p className="max-w-[40ch] text-pretty text-lg text-muted-foreground leading-relaxed sm:text-xl">
            These are the real ones, straight from the library. Drag, swipe and
            press them.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Tile
            className="lg:col-span-2"
            links={[
              ["Fluid Tabs", "fluid-tabs"],
              ["Animated Switch", "animated-switch"],
            ]}
          >
            <MonthChart />
          </Tile>
          <Tile
            className="lg:row-span-2"
            links={[["Swipe Action Row", "swipe-action-row"]]}
          >
            <SwipeActionRowDemo />
          </Tile>
          <Tile links={[["Fluid Slider", "fluid-slider"]]}>
            <FluidSliderDemo />
          </Tile>
          <Tile links={[["Expanding Action", "expanding-action"]]}>
            <ExpandingActionDemo />
          </Tile>
        </div>
      </div>

      <div className="mt-[clamp(5rem,11vw,9rem)] flex flex-col gap-2 font-helvetica-neue font-medium text-[clamp(2.25rem,6.5vw,6rem)] leading-[1.15] tracking-[-0.04em]">
        {rows.map((row, index) => (
          <Marquee
            key={row[0].name}
            direction={index === 0 ? "left" : "right"}
            speed={56}
            gap="0rem"
            scrollVelocity
            maxVelocity={4}
          >
            <ul className="flex whitespace-nowrap">
              {row.map(({ name, isNew }) => (
                <li key={name} className="flex items-center">
                  <span className={cn(!isNew && "text-muted-foreground")}>
                    {name}
                    {!isNew && <span className="sr-only"> (from 2025)</span>}
                  </span>
                  <svg
                    viewBox="-50 -50 100 100"
                    role="presentation"
                    className="mx-[0.35em] size-[0.42em] text-site-brand"
                  >
                    <path d={starPath(0, 0, 50, 50)} fill="currentColor" />
                  </svg>
                </li>
              ))}
            </ul>
          </Marquee>
        ))}
      </div>
      <p className="mt-8 px-5 text-muted-foreground text-sm sm:px-8">
        Gray names were already there in 2025.
      </p>
    </section>
  );
}

function Tile({
  links,
  className,
  children,
}: {
  /** Name and docs slug of each component in the tile. */
  links: [name: string, slug: string][];
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      data-tile
      className={cn(
        "flex min-h-64 min-w-0 flex-col justify-between gap-8 rounded-3xl border border-border bg-card p-5 text-card-foreground sm:p-8",
        className,
      )}
    >
      <div className="grid flex-1 place-items-center">{children}</div>
      <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {links.map(([name, slug]) => (
          <Link
            key={slug}
            href={`/docs/${slug}`}
            className="rounded-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-4"
          >
            {name}
          </Link>
        ))}
      </p>
    </div>
  );
}
