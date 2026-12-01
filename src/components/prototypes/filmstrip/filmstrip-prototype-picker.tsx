"use client";

import { type DialConfig, DialRoot, useDialKitController } from "dialkit";
import {
  type MotionValue,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react";
import { useTheme } from "next-themes";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import "dialkit/styles.css";

type FilmstripValues = {
  cardWidth: number;
  centerHeight: number;
  edgeHeight: number;
  skew: number;
  arcAngle: number;
  depth: number;
  perspective: number;
  gap: number;
  edgeFade: number;
};

const softArcDefaults: FilmstripValues = {
  cardWidth: 202,
  centerHeight: 324,
  edgeHeight: 112,
  skew: 2.5,
  arcAngle: 16,
  depth: 0.55,
  perspective: 1800,
  gap: 28,
  edgeFade: 0.82,
};

const cardIds = Array.from({ length: 11 }, (_, index) => `Frame ${index + 1}`);

function controls(defaults: FilmstripValues) {
  return {
    geometry: {
      cardWidth: [defaults.cardWidth, 140, 300, 1],
      centerHeight: [defaults.centerHeight, 220, 440, 1],
      edgeHeight: [defaults.edgeHeight, 0, 280, 1],
      skew: [defaults.skew, 0, 12, 0.25],
      arcAngle: [defaults.arcAngle, 10, 28, 0.25],
      depth: [defaults.depth, 0, 1.4, 0.01],
      perspective: [defaults.perspective, 900, 2200, 10],
      gap: [defaults.gap, 0, 64, 1],
      edgeFade: [defaults.edgeFade, 0.7, 0.95, 0.01],
    },
  } satisfies DialConfig;
}

export default function FilmstripPrototypePicker() {
  return <FilmstripPrototype />;
}

function FilmstripPrototype() {
  const config = useMemo(() => controls(softArcDefaults), []);
  const dial = useDialKitController("Filmstrip", config, {
    id: "sona-filmstrip-soft-arc",
    persist: true,
  });
  const { resolvedTheme } = useTheme();
  const values = dial.values.geometry as FilmstripValues;

  return (
    <div className="grid min-h-svh bg-[#f5f2ec] lg:grid-cols-[minmax(0,1fr)_20rem]">
      <section className="flex min-w-0 flex-col overflow-hidden border ">
        <FilmstripCanvas values={values} />
      </section>

      <aside className="border-t border-neutral-900/10 bg-white lg:border-t-0 lg:border-l">
        <div className="sticky top-0 min-h-svh">
          <div className="border-b border-neutral-900/10 px-5 py-5">
            <p className="text-sm font-medium text-neutral-950">Fine tune</p>
            <p className="mt-1 text-xs leading-5 text-neutral-500">
              Shape the real geometry, not the preview frame.
            </p>
          </div>
          <div className="min-h-[480px]">
            <DialRoot
              mode="inline"
              productionEnabled
              theme={resolvedTheme === "dark" ? "dark" : "light"}
            />
          </div>
        </div>
      </aside>
    </div>
  );
}

function FilmstripCanvas({ values }: { values: FilmstripValues }) {
  const track = useRef<HTMLElement>(null);
  const didInitialize = useRef(false);
  const inertiaFrame = useRef<number | null>(null);
  const drag = useRef({
    pointerId: null as number | null,
    lastTime: 0,
    lastX: 0,
    velocity: 0,
  });
  const scrollX = useMotionValue(0);
  const [viewportWidth, setViewportWidth] = useState(1);
  const cycleDistance = cardIds.length * (values.cardWidth + values.gap);

  const syncScrollPosition = useCallback(
    (element: HTMLElement) => {
      const lowerBound = cycleDistance * 0.5;
      const upperBound = cycleDistance * 1.5;

      if (element.scrollLeft < lowerBound) {
        element.scrollLeft += cycleDistance;
      } else if (element.scrollLeft > upperBound) {
        element.scrollLeft -= cycleDistance;
      }

      scrollX.set(element.scrollLeft);
    },
    [cycleDistance, scrollX],
  );

  const stopInertia = useCallback(() => {
    if (inertiaFrame.current === null) return;
    window.cancelAnimationFrame(inertiaFrame.current);
    inertiaFrame.current = null;
  }, []);

  const beginInertia = useCallback(
    (initialVelocity: number) => {
      const root = track.current;
      if (!root || Math.abs(initialVelocity) < 0.02) return;

      stopInertia();
      let velocity = initialVelocity;
      let previousTime = window.performance.now();

      const tick = (time: number) => {
        const element = track.current;
        if (!element) return;

        const elapsed = Math.min(time - previousTime, 32);
        previousTime = time;
        const previousScroll = element.scrollLeft;
        element.scrollLeft += velocity * elapsed;
        syncScrollPosition(element);
        velocity *= 0.92 ** (elapsed / 16.67);

        const reachedEdge = Math.abs(element.scrollLeft - previousScroll) < 0.1;
        if (Math.abs(velocity) < 0.02 || reachedEdge) {
          inertiaFrame.current = null;
          return;
        }
        inertiaFrame.current = window.requestAnimationFrame(tick);
      };

      inertiaFrame.current = window.requestAnimationFrame(tick);
    },
    [stopInertia, syncScrollPosition],
  );

  const syncLayout = useCallback(() => {
    const root = track.current;
    if (!root) return;
    const nextViewportWidth = Math.max(root.clientWidth, 1);
    setViewportWidth((current) =>
      Math.abs(current - nextViewportWidth) > 0.5 ? nextViewportWidth : current,
    );

    if (!didInitialize.current) {
      root.scrollLeft = cycleDistance;
      scrollX.set(root.scrollLeft);
      didInitialize.current = true;
    }
  }, [cycleDistance, scrollX]);

  useLayoutEffect(() => {
    const root = track.current;
    if (!root) return;
    syncLayout();
    const observer = new ResizeObserver(syncLayout);
    observer.observe(root);
    return () => observer.disconnect();
  }, [syncLayout]);

  useEffect(() => stopInertia, [stopInertia]);

  const virtualTrackWidth = viewportWidth + cycleDistance * 2;

  return (
    <div className="relative flex h-full items-center overflow-hidden py-10 sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-linear-to-r from-[#f5f2ec] to-transparent sm:w-24"
      />
      <section
        ref={track}
        aria-label="Filmstrip controls"
        className="no-scrollbar absolute inset-0 z-20 cursor-grab touch-pan-y select-none overflow-x-auto overscroll-x-contain active:cursor-grabbing [scrollbar-width:none]"
        onDragStart={(event) => event.preventDefault()}
        onPointerCancel={() => {
          drag.current.pointerId = null;
          drag.current.velocity = 0;
        }}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          stopInertia();
          drag.current = {
            pointerId: event.pointerId,
            lastTime: event.timeStamp,
            lastX: event.clientX,
            velocity: 0,
          };
          event.currentTarget.setPointerCapture(event.pointerId);
          event.preventDefault();
        }}
        onPointerMove={(event) => {
          if (drag.current.pointerId !== event.pointerId) return;
          const elapsed = Math.max(event.timeStamp - drag.current.lastTime, 1);
          const delta = drag.current.lastX - event.clientX;
          const element = event.currentTarget;

          element.scrollLeft += delta;
          syncScrollPosition(element);
          drag.current.lastTime = event.timeStamp;
          drag.current.lastX = event.clientX;
          drag.current.velocity = delta / elapsed;
        }}
        onPointerUp={(event) => {
          if (drag.current.pointerId !== event.pointerId) return;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
          drag.current.pointerId = null;
          beginInertia(drag.current.velocity);
          drag.current.velocity = 0;
        }}
        onScroll={(event) => syncScrollPosition(event.currentTarget)}
        style={{
          perspective: values.perspective,
          perspectiveOrigin: "50% 48%",
        }}
      >
        <div aria-hidden="true" style={{ width: virtualTrackWidth }} />
      </section>
      <ul
        aria-label="Filmstrip placeholder frames"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          perspective: values.perspective,
          perspectiveOrigin: "50% 48%",
          transformStyle: "preserve-3d",
        }}
      >
        {cardIds.map((label, index) => {
          return (
            <CylinderCard
              key={label}
              index={index}
              label={label}
              scrollX={scrollX}
              values={values}
              viewportWidth={viewportWidth}
            />
          );
        })}
      </ul>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-linear-to-l from-[#f5f2ec] to-transparent sm:w-24"
      />
    </div>
  );
}

function CylinderCard({
  index,
  label,
  scrollX,
  values,
  viewportWidth,
}: {
  index: number;
  label: string;
  scrollX: MotionValue<number>;
  values: FilmstripValues;
  viewportWidth: number;
}) {
  const getCylinderValues = useCallback(
    (currentScroll: number) => {
      const maxRadians = (values.arcAngle * Math.PI) / 180;
      const radius = Math.max(viewportWidth / (2 * Math.sin(maxRadians)), 1);
      const angleStep = (values.cardWidth + values.gap) / radius;
      const phase = currentScroll / radius;
      const cycleAngle = angleStep * cardIds.length;
      const rawAngle =
        ((((index * angleStep - phase + cycleAngle / 2) % cycleAngle) +
          cycleAngle) %
          cycleAngle) -
        cycleAngle / 2;
      const progress = rawAngle / maxRadians;
      const distance = Math.abs(progress);
      const curve = Math.min(distance, 1.2) ** 1.7;
      const circularX = Math.sin(rawAngle) * radius;
      const circularZ = (Math.cos(rawAngle) - 1) * radius * values.depth;
      const shear = -Math.sign(progress) * distance ** 1.15 * values.skew;
      const edgeFade = Number.isFinite(values.edgeFade)
        ? values.edgeFade
        : 0.82;
      const fadeStart = maxRadians * edgeFade;
      const fadeEnd = maxRadians * (edgeFade + 0.18);
      const opacity = Math.max(
        0,
        Math.min(1, (fadeEnd - Math.abs(rawAngle)) / (fadeEnd - fadeStart)),
      );

      return {
        curve,
        distance,
        opacity,
        transform: `translate3d(${circularX}px, 0px, ${circularZ}px) rotateY(${-rawAngle * (180 / Math.PI)}deg) skewY(${shear}deg)`,
      };
    },
    [index, values, viewportWidth],
  );
  const transform = useTransform(
    scrollX,
    (currentScroll) => getCylinderValues(currentScroll).transform,
  );
  const maximumHeight = values.centerHeight + values.edgeHeight * 1.2 ** 1.7;
  const scaleY = useTransform(scrollX, (currentScroll) => {
    const { curve } = getCylinderValues(currentScroll);
    return (values.centerHeight + values.edgeHeight * curve) / maximumHeight;
  });
  const zIndex = useTransform(scrollX, (currentScroll) => {
    const { distance } = getCylinderValues(currentScroll);
    return Math.round((1 - distance) * 10);
  });
  const opacity = useTransform(
    scrollX,
    (currentScroll) => getCylinderValues(currentScroll).opacity,
  );

  return (
    <motion.li
      aria-label={label}
      className="absolute top-1/2"
      style={{
        left: "50%",
        marginLeft: -values.cardWidth / 2,
        marginTop: -maximumHeight / 2,
        width: values.cardWidth,
        height: maximumHeight,
        opacity,
        transform,
        zIndex,
        backfaceVisibility: "hidden",
        transformStyle: "preserve-3d",
        willChange: "opacity, transform",
      }}
    >
      <span className="sr-only">{label}</span>
      <motion.div
        aria-hidden="true"
        className="h-full w-full rounded-[2rem] bg-black"
        style={{ scaleY, transformOrigin: "center" }}
      />
    </motion.li>
  );
}
