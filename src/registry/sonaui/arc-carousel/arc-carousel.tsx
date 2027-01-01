"use client";

import { motion, useSpring, useTransform } from "motion/react";
import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/sona-utils";

export interface ArcCarouselItem {
  /** Stable identifier used when images repeat. */
  id?: string;
  /** The image URL shown in the focal circle and on the arc. */
  image: string;
  /** Accessible description for the image. */
  alt: string;
  /** Accessible name for the item's button. Falls back to `alt`. @default undefined */
  label?: string;
}

export interface ArcCarouselProps {
  /** Items shown in the focal circle and along the arc. @default [] */
  items: ArcCarouselItem[];
  /** Controlled index of the focused item. @default undefined */
  value?: number;
  /** Initial focused index when uncontrolled. @default 0 */
  defaultValue?: number;
  /** Called with the new index when the focused item changes. @default undefined */
  onValueChange?: (index: number) => void;
  /** Advance automatically. Never runs under reduced motion. @default false */
  autoplay?: boolean;
  /** Milliseconds between automatic advances. @default 4000 */
  interval?: number;
  /** Pause autoplay while the pointer or focus is inside. @default true */
  pauseOnHover?: boolean;
  /** Number of thumbnails shown on the arc. Extra items wait out of sight. @default 3 */
  visibleCount?: number;
  /** Which side of the focal circle the arc sits on. @default "right" */
  side?: "left" | "right";
  /** Accessible label for the carousel. @default "Image carousel" */
  label?: string;
  /** Spring stiffness for item travel. @default 170 */
  stiffness?: number;
  /** Spring damping for item travel. @default 26 */
  damping?: number;
  /** Additional classes for the root. @default undefined */
  className?: string;
}

/* Geometry lives in a 100 x 140 box that scales with the container width. */
const HEIGHT = 140;
const CENTER = { x: 44, y: 70 };
const RADIUS = 46;
const SPAN = 56; // degrees of arc either side of the horizontal
const FOCAL = 54;
const THUMB = 17;
const END_PAD = 7; // the track extends a little past the outermost slot

function slotAngle(slot: number, visible: number) {
  return SPAN - (2 * SPAN * (slot + 1)) / (visible + 1);
}

function point(angle: number, mirror: boolean) {
  const rad = (angle * Math.PI) / 180;
  const x = CENTER.x + RADIUS * Math.cos(rad);
  return {
    x: mirror ? 100 - x : x,
    y: CENTER.y + RADIUS * Math.sin(rad),
  };
}

function ArcItem({
  item,
  rel,
  visible,
  mirror,
  instant,
  stiffness,
  damping,
  onSelect,
}: {
  item: ArcCarouselItem;
  rel: number;
  visible: number;
  mirror: boolean;
  instant: boolean;
  stiffness: number;
  damping: number;
  onSelect: () => void;
}) {
  const focused = rel === 0;
  const shown = focused || rel <= visible;
  const targetAngle = focused
    ? slotAngle(0, visible)
    : shown
      ? slotAngle(rel - 1, visible)
      : -(SPAN + END_PAD);
  const targetFocus = focused ? 1 : 0;

  const spring = { stiffness, damping, mass: 1 };
  const angle = useSpring(targetAngle, spring);
  const focus = useSpring(targetFocus, spring);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (instant) {
      angle.jump(targetAngle);
      focus.jump(targetFocus);
    } else {
      angle.set(targetAngle);
      focus.set(targetFocus);
    }
  }, [angle, focus, instant, targetAngle, targetFocus]);

  const centerX = mirror ? 100 - CENTER.x : CENTER.x;
  const position = (a: number, f: number) => {
    const p = point(a, mirror);
    return {
      x: p.x + (centerX - p.x) * f,
      y: p.y + (CENTER.y - p.y) * f,
    };
  };
  const left = useTransform([angle, focus], ([a, f]: number[]) => {
    return `${position(a, f).x}%`;
  });
  const top = useTransform([angle, focus], ([a, f]: number[]) => {
    return `${(position(a, f).y / HEIGHT) * 100}%`;
  });
  const width = useTransform(focus, (f) => `${THUMB + (FOCAL - THUMB) * f}%`);
  const opacity = useTransform(focus, (f) => (shown || f > 0.02 ? 1 : 0));

  return (
    <motion.button
      type="button"
      data-arc-item
      data-focused={focused ? "true" : undefined}
      aria-label={item.label ?? item.alt}
      aria-current={focused ? "true" : undefined}
      tabIndex={shown ? 0 : -1}
      onClick={focused ? undefined : onSelect}
      style={{
        left,
        top,
        width,
        opacity,
        zIndex: focused ? 1 : 2,
        pointerEvents: shown ? "auto" : "none",
      }}
      className={cn(
        "absolute aspect-square -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-0 bg-muted p-0 outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        focused ? "cursor-default" : "cursor-pointer",
      )}
    >
      <img
        src={item.image}
        alt={item.alt}
        draggable={false}
        className="size-full object-cover"
      />
    </motion.button>
  );
}

export function ArcCarousel({
  items,
  value,
  defaultValue = 0,
  onValueChange,
  autoplay = false,
  interval = 4000,
  pauseOnHover = true,
  visibleCount = 3,
  side = "right",
  label = "Image carousel",
  stiffness = 170,
  damping = 26,
  className,
}: ArcCarouselProps) {
  const reduce = useReducedMotion() ?? false;
  const rootRef = useRef<HTMLElement>(null);
  const [inner, setInner] = useState(defaultValue);
  const [inside, setInside] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const count = items.length;
  const controlled = value !== undefined;
  const raw = controlled ? value : inner;
  const active = count === 0 ? 0 : ((raw % count) + count) % count;
  const visible = Math.max(1, Math.min(visibleCount, Math.max(count - 1, 1)));
  const mirror = side === "left";

  const select = useCallback(
    (index: number) => {
      if (count === 0) return;
      const next = ((index % count) + count) % count;
      if (next === active) return;
      if (!controlled) setInner(next);
      onValueChange?.(next);
    },
    [active, controlled, count, onValueChange],
  );

  const playing =
    autoplay &&
    !reduce &&
    !userPaused &&
    !(pauseOnHover && inside) &&
    count > 1;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => select(active + 1), interval);
    return () => window.clearTimeout(id);
  }, [active, interval, playing, select]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: count - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key]);
    requestAnimationFrame(() => {
      rootRef.current
        ?.querySelector<HTMLElement>('[data-focused="true"]')
        ?.focus();
    });
  };

  if (count === 0) return null;

  const endTop = point(-(SPAN + END_PAD), mirror);
  const endBottom = point(SPAN + END_PAD, mirror);
  const arcStart = point(-(SPAN + END_PAD + 6), mirror);
  const arcEnd = point(SPAN + END_PAD + 6, mirror);
  const sweep = mirror ? 0 : 1;
  const path = `M ${arcStart.x} ${arcStart.y} A ${RADIUS} ${RADIUS} 0 0 ${sweep} ${arcEnd.x} ${arcEnd.y}`;

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("relative mx-auto aspect-[5/7] w-full max-w-sm", className)}
      onKeyDown={handleKeyDown}
      onPointerEnter={() => setInside(true)}
      onPointerLeave={() => setInside(false)}
      onFocusCapture={() => setInside(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setInside(false);
      }}
    >
      <svg
        aria-hidden="true"
        viewBox={`0 0 100 ${HEIGHT}`}
        className="pointer-events-none absolute inset-0 size-full text-foreground"
      >
        <path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.3"
          strokeWidth="0.35"
        />
        <circle cx={endTop.x} cy={endTop.y} r="1.7" fill="currentColor" />
        <circle cx={endBottom.x} cy={endBottom.y} r="1.7" fill="currentColor" />
      </svg>

      {items.map((item, index) => (
        <ArcItem
          key={item.id ?? `${item.alt}-${item.image}`}
          item={item}
          rel={(index - active + count) % count}
          visible={visible}
          mirror={mirror}
          instant={reduce}
          stiffness={stiffness}
          damping={damping}
          onSelect={() => select(index)}
        />
      ))}

      {autoplay && !reduce ? (
        <button
          type="button"
          aria-pressed={userPaused}
          onClick={() => setUserPaused((paused) => !paused)}
          className="absolute bottom-0 left-0 rounded-full px-3 py-1 text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          {userPaused ? "Play" : "Pause"}
        </button>
      ) : null}

      <p aria-live={playing ? "off" : "polite"} className="sr-only">
        {items[active].label ?? items[active].alt}
      </p>
    </section>
  );
}

export default ArcCarousel;
