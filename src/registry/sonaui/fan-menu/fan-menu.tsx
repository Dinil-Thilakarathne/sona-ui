"use client";

import { AnimatePresence, MotionConfig, type Transition } from "motion/react";
import * as m from "motion/react-m";
import {
  type ComponentType,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/sona-utils";

export interface FanMenuItem {
  /** Display label shown on the item. */
  label: string;
  /** Optional icon component (for example from lucide-react), shown in the arc layout. */
  icon?: ComponentType<{
    className?: string;
    strokeWidth?: number;
    "aria-hidden"?: boolean | "true" | "false";
  }>;
  /**
   * Width of the item in pixels in the fan layout.
   * @default 160
   */
  width?: number;
  /** Called when the item is selected. */
  onSelect?: () => void;
}

export interface FanMenuProps {
  /** Items spread out from the trigger when the menu is open. */
  items?: FanMenuItem[];
  /**
   * How items are arranged. `arc` curves them up and to the left with an icon
   * and label; `fan` spreads compact cards around the trigger. The arc needs
   * room, so it falls back to the fan when the container is narrow.
   * @default "arc"
   */
  layout?: "arc" | "fan";
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state for uncontrolled usage. @default false */
  defaultOpen?: boolean;
  /** Called when the menu opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /**
   * Press the trigger, slide onto an item and release to choose it. A quick
   * tap still opens the menu for pointer, touch and keyboard users.
   * @default true
   */
  pressToSelect?: boolean;
  /**
   * Name of what the trigger opens, used in its accessible label ("Open menu").
   * @default "menu"
   */
  label?: string;
  /**
   * Spring stiffness for the open and close animation.
   * @default 420
   */
  stiffness?: number;
  /**
   * Spring damping for the open and close animation.
   * @default 32
   */
  damping?: number;
  /** Additional CSS classes for the root container. */
  className?: string;
}

const DEFAULT_ITEMS: FanMenuItem[] = [];
/** Below this container width the arc would run off screen, so the fan is used. */
const ARC_MIN_WIDTH = 560;
const FAN_REFERENCE_WIDTH = 420;
/** A press shorter than this, without sliding onto an item, counts as a tap. */
const TAP_MS = 250;
const SLIDE_THRESHOLD = 6;

function getArcPosition(index: number, total: number) {
  const progress = total <= 1 ? 0 : index / (total - 1);
  const radius = 500 - progress * 270;
  const angle = (-140 + progress * 36) * (Math.PI / 180);
  return {
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
    rotate: -12 + progress * 9,
    zIndex: 10,
  };
}

function getFanPosition(index: number, total: number, scale: number) {
  const progress = total <= 1 ? 0 : index / (total - 1);
  const angle = (progress - 0.5) * 80 * (Math.PI / 180);
  const radius = 190 * scale;
  return {
    x: Math.sin(angle) * radius,
    y: -(Math.cos(angle) * radius * 0.65 + 110),
    rotate: (progress - 0.5) * 28,
    zIndex: total - index,
  };
}

export default function FanMenu({
  items = DEFAULT_ITEMS,
  layout = "arc",
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  pressToSelect = true,
  label = "menu",
  stiffness = 420,
  damping = 32,
  className,
}: FanMenuProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;
  const [width, setWidth] = useState(0);
  const [highlighted, setHighlighted] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const press = useRef<{
    pointerId: number;
    startedAt: number;
    startedOpen: boolean;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);
  const suppressClick = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  // Narrow containers cannot hold the arc, so it falls back to the fan.
  const effectiveLayout =
    layout === "arc" && width > 0 && width < ARC_MIN_WIDTH ? "fan" : layout;
  const fanScale =
    width > 0 ? Math.min(1, Math.max(0.6, width / FAN_REFERENCE_WIDTH)) : 1;

  const springConfig: Transition = useMemo(
    () => ({
      type: "spring",
      stiffness,
      damping,
      mass: effectiveLayout === "arc" ? 0.8 : 0.95,
    }),
    [stiffness, damping, effectiveLayout],
  );
  const resolvedTransition: Transition = shouldReduceMotion
    ? { duration: 0 }
    : springConfig;

  const setOpen = useCallback(
    (nextOpen: boolean) => {
      if (!isControlled) setInternalOpen(nextOpen);
      onOpenChange?.(nextOpen);
      if (!nextOpen) setHighlighted(null);
    },
    [isControlled, onOpenChange],
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const update = () => setWidth(container.getBoundingClientRect().width);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const positionedItems = useMemo(
    () =>
      items.map((item, index) => ({
        ...item,
        ...(effectiveLayout === "arc"
          ? getArcPosition(index, items.length)
          : getFanPosition(index, items.length, fanScale)),
      })),
    [items, effectiveLayout, fanScale],
  );

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen, setOpen]);

  const itemElements = () =>
    Array.from(
      rootRef.current?.querySelectorAll<HTMLButtonElement>("[data-fan-item]") ??
        [],
    );

  const selectItem = (index: number) => {
    items[index]?.onSelect?.();
    setOpen(false);
  };

  // Escape closes from anywhere inside; arrows move between the items.
  const handleKeyDown = (event: KeyboardEvent) => {
    if (!isOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }
    const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
    const backward = event.key === "ArrowUp" || event.key === "ArrowLeft";
    if (!forward && !backward) return;
    const elements = itemElements();
    if (elements.length === 0) return;
    event.preventDefault();
    const current = elements.indexOf(
      document.activeElement as HTMLButtonElement,
    );
    const next =
      current === -1
        ? forward
          ? 0
          : elements.length - 1
        : (current + (forward ? 1 : -1) + elements.length) % elements.length;
    elements[next]?.focus();
  };

  const indexAtPoint = (x: number, y: number) => {
    const element = document.elementFromPoint(x, y)?.closest("[data-fan-item]");
    if (!element) return null;
    const index = itemElements().indexOf(element as HTMLButtonElement);
    return index === -1 ? null : index;
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    suppressClick.current = false;
    if (!pressToSelect || event.button !== 0 || !event.isPrimary) return;
    press.current = {
      pointerId: event.pointerId,
      startedAt: event.timeStamp,
      startedOpen: isOpen,
      originX: event.clientX,
      originY: event.clientY,
      moved: false,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
    // Opening on press is what lets the same gesture slide onto an item.
    if (!isOpen) setOpen(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const current = press.current;
    if (!current || current.pointerId !== event.pointerId) return;
    if (
      Math.hypot(
        event.clientX - current.originX,
        event.clientY - current.originY,
      ) > SLIDE_THRESHOLD
    ) {
      current.moved = true;
    }
    if (current.moved)
      setHighlighted(indexAtPoint(event.clientX, event.clientY));
  };

  const finishPress = (
    event: ReactPointerEvent<HTMLButtonElement>,
    cancelled: boolean,
  ) => {
    const current = press.current;
    if (!current || current.pointerId !== event.pointerId) return;
    press.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    suppressClick.current = true;
    if (cancelled) {
      if (!current.startedOpen) setOpen(false);
      return;
    }
    const target = current.moved
      ? indexAtPoint(event.clientX, event.clientY)
      : null;
    if (target !== null) {
      selectItem(target);
      return;
    }
    const held = event.timeStamp - current.startedAt;
    if (current.startedOpen) {
      // A press on an already open menu is a click on the trigger.
      if (!current.moved && held < TAP_MS) setOpen(false);
      setHighlighted(null);
    } else if (current.moved || held >= TAP_MS) {
      // Held, slid, and released on nothing: dismiss.
      setOpen(false);
    }
    // A quick tap leaves the menu open.
  };

  const arc = effectiveLayout === "arc";

  return (
    <MotionConfig transition={resolvedTransition}>
      <div
        ref={containerRef}
        className={cn(
          "flex w-full justify-center overflow-hidden px-4",
          arc
            ? "min-h-[520px] items-center py-10"
            : "min-h-[420px] items-end pb-16 pt-8",
          className,
        )}
      >
        {/* biome-ignore lint/a11y/noStaticElementInteractions: delegates Escape and arrow keys from the interactive trigger and items inside it */}
        <div
          ref={rootRef}
          data-layout={effectiveLayout}
          onKeyDown={handleKeyDown}
          className={cn(
            "relative",
            arc
              ? "h-[440px] w-full max-w-[520px]"
              : "flex items-end justify-center",
          )}
        >
          {/* The trigger comes first in the DOM so Tab moves from it into the
              items. Visual stacking is handled by z-index. */}
          <m.button
            ref={triggerRef}
            type="button"
            aria-expanded={isOpen}
            aria-label={isOpen ? `Close ${label}` : `Open ${label}`}
            onClick={() => {
              if (suppressClick.current) {
                suppressClick.current = false;
                return;
              }
              setOpen(!isOpen);
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={(event) => finishPress(event, false)}
            onPointerCancel={(event) => finishPress(event, true)}
            className={cn(
              "z-20 flex items-center justify-center rounded-full border touch-none",
              "border-border bg-background text-foreground shadow-lg",
              "hover:border-border/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              arc
                ? "absolute bottom-12 left-1/2 size-24 -translate-x-1/2"
                : "relative size-16",
            )}
            whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.94 }}
          >
            <m.span
              className={cn("relative block", arc ? "size-9" : "size-8")}
              animate={isOpen ? "open" : "closed"}
              initial={false}
            >
              <m.span
                className="absolute left-0 top-1/2 h-1 w-full -translate-y-1/2 rounded-full bg-foreground"
                variants={{ closed: { rotate: 0 }, open: { rotate: 45 } }}
              />
              <m.span
                className="absolute left-0 top-1/2 h-1 w-full -translate-y-1/2 rounded-full bg-foreground"
                variants={{ closed: { rotate: 90 }, open: { rotate: -45 } }}
              />
            </m.span>
          </m.button>

          <AnimatePresence initial={false}>
            {isOpen &&
              positionedItems.map(
                (
                  {
                    label: itemLabel,
                    icon: Icon,
                    width: itemWidth = 160,
                    onSelect,
                    x,
                    y,
                    rotate,
                    zIndex,
                  },
                  index,
                ) => (
                  <m.div
                    key={itemLabel}
                    className={cn(
                      "absolute left-1/2",
                      arc ? "bottom-12" : "bottom-0",
                    )}
                    style={{ zIndex }}
                    initial={
                      shouldReduceMotion
                        ? false
                        : {
                            x: 0,
                            y: 0,
                            opacity: 0,
                            scale: arc ? 0.56 : 0.55,
                            rotate: arc ? 8 : 0,
                            filter: "blur(10px)",
                          }
                    }
                    animate={{
                      x,
                      y,
                      opacity: 1,
                      scale: highlighted === index ? 1.08 : 1,
                      rotate,
                      filter: "blur(0px)",
                      transition: {
                        ...(shouldReduceMotion
                          ? { duration: 0 }
                          : springConfig),
                        delay: shouldReduceMotion
                          ? 0
                          : arc
                            ? (items.length - index - 1) * 0.045
                            : index * 0.04,
                      },
                    }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0, transition: { duration: 0 } }
                        : {
                            x: 0,
                            y: 0,
                            opacity: 0,
                            scale: arc ? 0.48 : 0.45,
                            rotate: arc ? 10 : 0,
                            filter: "blur(10px)",
                            transition: {
                              duration: arc ? 0.2 : 0.18,
                              ease: "easeInOut",
                              delay: arc
                                ? index * 0.025
                                : (items.length - index - 1) * 0.025,
                            },
                          }
                    }
                  >
                    <m.button
                      type="button"
                      data-fan-item=""
                      data-highlighted={highlighted === index || undefined}
                      title={itemLabel}
                      aria-label={arc ? undefined : itemLabel}
                      style={arc ? undefined : { width: itemWidth }}
                      className={cn(
                        "-translate-x-1/2 cursor-pointer whitespace-nowrap",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                        arc
                          ? "relative flex h-14 items-center gap-3 rounded-full border border-border bg-background px-5 text-lg font-semibold text-foreground shadow-lg hover:border-border/80"
                          : "block rounded-xl",
                      )}
                      onClick={() => {
                        onSelect?.();
                        setOpen(false);
                      }}
                      whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                      whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
                    >
                      {arc ? (
                        <>
                          {Icon ? (
                            <Icon
                              aria-hidden="true"
                              className="size-6 text-muted-foreground"
                              strokeWidth={2}
                            />
                          ) : null}
                          <span>{itemLabel}</span>
                        </>
                      ) : (
                        <span className="flex h-12 w-full items-center justify-center rounded-xl border border-border bg-foreground px-5 text-[17px] font-medium text-background shadow-sm">
                          {itemLabel}
                        </span>
                      )}
                    </m.button>
                  </m.div>
                ),
              )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}

export { FanMenu };
