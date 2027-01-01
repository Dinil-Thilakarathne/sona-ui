"use client";

import { useRef } from "react";

import { clamp } from "./geometry";
import { gsap, MOTION_OK, useGSAP } from "./motion";
import november30 from "./november-30.json";
import styles from "./recap.module.css";

const TOTAL = november30.length;
const commitLines = november30.map((subject, index) => {
  const split = subject.indexOf(": ");
  return {
    key: `${index}-${subject}`,
    scope: subject.slice(0, split),
    message: subject.slice(split + 2),
  };
});

/** All 75 commit messages from November 30, read one at a time as you scroll. */
export function November() {
  const rootRef = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const frame = windowRef.current;
        const list = listRef.current;
        const count = countRef.current;
        if (!frame || !list || !count) return;
        const lines = Array.from(list.children) as HTMLElement[];

        let centers: number[] = [];
        let middle = 0;
        const measure = () => {
          centers = lines.map((line) => line.offsetTop + line.offsetHeight / 2);
          middle = frame.clientHeight / 2;
        };
        measure();

        let current = -1;
        const reading = { position: 0 };
        const moveList = gsap.quickSetter(list, "y", "px");
        const render = () => {
          const position = clamp(reading.position, 0, TOTAL - 1);
          const index = Math.floor(position);
          const next = Math.min(index + 1, TOTAL - 1);
          const y =
            centers[index] +
            (centers[next] - centers[index]) * (position - index);
          moveList(middle - y);

          const nearest = Math.round(position);
          if (nearest === current) return;
          lines[current]?.removeAttribute("data-current");
          lines[nearest].dataset.current = "true";
          current = nearest;
          count.textContent = String(nearest + 1);
        };

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.35,
              onRefresh: () => {
                measure();
                render();
              },
            },
          })
          .to(reading, {
            position: TOTAL - 1,
            duration: 0.94,
            // Starts readable, speeds up through the middle, settles on the last one.
            ease: "sine.inOut",
            onUpdate: render,
          })
          .to({}, { duration: 0.06 });
        render();

        return () => {
          gsap.set(list, { clearProps: "transform" });
          lines[current]?.removeAttribute("data-current");
          count.textContent = String(TOTAL);
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      data-theme="dark"
      aria-labelledby="november-title"
      className="relative bg-background text-foreground motion-safe:h-[420vh]"
    >
      <div className="motion-safe:sticky motion-safe:top-0 motion-safe:h-lvh">
        <div className="grid grid-rows-[auto_minmax(0,1fr)] gap-x-12 px-5 motion-safe:h-svh motion-reduce:gap-y-10 motion-reduce:py-24 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-1">
          <div className="flex flex-col justify-center pt-10 lg:pt-0">
            <h2
              id="november-title"
              className="font-helvetica-neue font-medium text-[clamp(1.5rem,2.9vw,2.75rem)] leading-[1.05] tracking-[-0.03em]"
            >
              <span className="sr-only">{TOTAL} </span>
              <span
                ref={countRef}
                aria-hidden="true"
                className="-ml-[0.04em] block text-[clamp(7rem,27vw,25rem)] leading-[0.82] tracking-[-0.055em]"
              >
                {TOTAL}
              </span>
              <span className="mt-4 block lg:mt-8">
                commits in one day, November 30.
              </span>
            </h2>
            <p className="mt-3 max-w-[34ch] text-pretty text-muted-foreground leading-relaxed">
              Two weeks later, v3.0.0 shipped.
            </p>
          </div>
          <div
            ref={windowRef}
            className={`relative min-h-0 motion-safe:overflow-clip ${styles.commits}`}
          >
            <ol
              ref={listRef}
              className="font-helvetica-neue text-[clamp(1.05rem,1.75vw,1.65rem)] leading-snug tracking-[-0.015em] motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-0 motion-safe:will-change-transform"
            >
              {commitLines.map(({ key, scope, message }) => (
                <li key={key} className={`py-2.5 sm:py-3 ${styles.commit}`}>
                  <span className="block text-muted-foreground text-sm tracking-normal">
                    {scope}
                  </span>
                  {message}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
