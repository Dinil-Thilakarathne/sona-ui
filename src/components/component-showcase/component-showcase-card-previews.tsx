"use client";

import { motion } from "motion/react";
import { type ComponentType, useEffect, useRef, useState } from "react";

import { useReducedMotion } from "@/lib/sona-reduced-motion";
import {
  PhysicsBody,
  PhysicsScene,
} from "@/registry/sonaui/physics-scene/physics-scene";

/**
 * Card previews for components whose live example does not fit a card: the
 * example is a full list with hidden actions, or sizes itself from a parent
 * that a card does not provide. They are small fixed-size pictures of the
 * component, not the component itself.
 */

const ACTION_WIDTH = 64;
const REST_X = -ACTION_WIDTH;

function PreviewRow({ name, line }: { name: string; line: string }) {
  return (
    <>
      <span className="size-7 shrink-0 rounded-full bg-muted" />
      <span className="flex min-w-0 flex-col gap-0.5 text-left">
        <span className="truncate font-medium text-foreground text-xs">
          {name}
        </span>
        <span className="truncate text-[11px] text-muted-foreground">
          {line}
        </span>
      </span>
    </>
  );
}

/** A row resting half open, nudging toward the second action on a loop. */
export function SwipeActionRowCardPreview() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-60 max-w-full overflow-clip rounded-xl border border-border bg-background"
    >
      <div className="flex h-12 items-center gap-2.5 px-3">
        <PreviewRow name="Noah Williams" line="Updated project timeline" />
      </div>
      <div className="relative h-12 overflow-clip border-border border-y">
        <div className="absolute inset-y-0 right-0 flex">
          <span className="flex w-16 items-center justify-center bg-amber-500 font-medium text-amber-950 text-xs">
            Flag
          </span>
          <span className="flex w-16 items-center justify-center bg-destructive font-medium text-destructive-foreground text-xs">
            Delete
          </span>
        </div>
        <motion.div
          className="absolute inset-0 flex items-center gap-2.5 bg-background px-3"
          initial={false}
          animate={
            reduce
              ? { x: REST_X }
              : { x: [REST_X, REST_X, -ACTION_WIDTH * 1.6, REST_X, REST_X] }
          }
          transition={
            reduce
              ? { duration: 0 }
              : {
                  duration: 3.2,
                  times: [0, 0.35, 0.55, 0.75, 1],
                  ease: "easeInOut",
                  repeat: Number.POSITIVE_INFINITY,
                }
          }
        >
          <PreviewRow name="Maya Chen" line="Reviewing the motion pass" />
        </motion.div>
      </div>
      <div className="flex h-12 items-center gap-2.5 px-3">
        <PreviewRow name="Ava Patel" line="Notes from yesterday" />
      </div>
    </div>
  );
}

const stickers = [
  {
    shape: "circle",
    size: 46,
    x: 44,
    y: 30,
    image: "OSS%20Sticker%20Next%20Dark.svg",
  },
  {
    shape: "circle",
    size: 48,
    x: 112,
    y: 26,
    image: "OSS%20Sticker%20Nitro.svg",
  },
  {
    shape: "rectangle",
    size: 0,
    width: 58,
    height: 42,
    x: 184,
    y: 30,
    image: "OSS%20Sticker%20Nuxt.svg",
  },
  {
    shape: "rectangle",
    size: 0,
    width: 38,
    height: 46,
    x: 76,
    y: 82,
    image: "OSS%20Sticker%20Svelte.svg",
  },
  {
    shape: "polygon",
    size: 50,
    x: 146,
    y: 84,
    image: "OSS%20Sticker%20Turborepo.svg",
  },
] as const;

/**
 * A fixed-size scene with small stickers. A card gives its preview no width,
 * so the full demo's `w-full` scene would have none. It only runs while it is
 * on screen.
 */
export function PhysicsSceneCardPreview() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(Boolean(entry?.isIntersecting)),
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef}>
      <PhysicsScene
        className="h-36 min-h-0 w-60 rounded-xl"
        ariaLabel="Physics scene preview"
        enableDrag={false}
        paused={!visible}
        gravity={{ x: 0, y: 0.6 }}
      >
        {stickers.map((sticker) => (
          <PhysicsBody
            key={sticker.image}
            aria-hidden="true"
            shape={sticker.shape}
            size={sticker.size || undefined}
            width={"width" in sticker ? sticker.width : undefined}
            height={"height" in sticker ? sticker.height : undefined}
            position={{ x: sticker.x, y: sticker.y }}
            className="bg-contain bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('/assets/physics-scence/${sticker.image}')`,
            }}
          />
        ))}
      </PhysicsScene>
    </div>
  );
}

/** Per-slug card previews. Slugs not listed here show their last registry example. */
export const componentShowcaseCardPreviews: Partial<
  Record<string, ComponentType>
> = {
  "swipe-action-row": SwipeActionRowCardPreview,
  "physics-scene": PhysicsSceneCardPreview,
};
