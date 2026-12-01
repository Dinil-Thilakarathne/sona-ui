"use client";

import {
  AnimatePresence,
  MotionConfig,
  type Transition,
  useReducedMotion,
} from "motion/react";
import * as m from "motion/react-m";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { cn } from "@/lib/sona-utils";

export interface DockMenuItem {
  /** Display label shown on the item pill. */
  label: string;
  /** Icon component (e.g. from lucide-react). */
  icon: React.ComponentType<{
    className?: string;
    strokeWidth?: number;
    "aria-hidden"?: boolean | "true" | "false";
  }>;
  /** Called when the item is selected. */
  onSelect?: () => void;
}

export interface CircularDockMenuProps {
  /**
   * Items rendered as arc pills when the menu is open.
   */
  items?: DockMenuItem[];
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state for uncontrolled usage. @default false */
  defaultOpen?: boolean;
  /** Called when the menu opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /**
   * Spring stiffness for the open/close animation.
   * @default 420
   */
  stiffness?: number;
  /**
   * Spring damping for the open/close animation.
   * @default 32
   */
  damping?: number;
  /** Additional CSS classes for the root container. */
  className?: string;
}

const DEFAULT_ITEMS: DockMenuItem[] = [];

function getArcPosition(index: number, total: number) {
  const progress = total <= 1 ? 0 : index / (total - 1);
  const radius = 500 - progress * 270;
  const angle = (-140 + progress * 36) * (Math.PI / 180);
  return {
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
    rotate: -12 + progress * 9,
  };
}

export default function CircularDockMenu({
  items = DEFAULT_ITEMS,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  stiffness = 420,
  damping = 32,
  className,
}: CircularDockMenuProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const springConfig: Transition = useMemo(
    () => ({ type: "spring", stiffness, damping, mass: 0.8 }),
    [stiffness, damping],
  );
  const resolvedTransition: Transition = shouldReduceMotion
    ? { duration: 0 }
    : springConfig;

  const setOpen = useCallback(
    (nextOpen: boolean) => {
      if (!isControlled) setInternalOpen(nextOpen);
      onOpenChange?.(nextOpen);
    },
    [isControlled, onOpenChange],
  );

  const positionedItems = useMemo(
    () =>
      items.map((item, index) => ({
        ...item,
        ...getArcPosition(index, items.length),
      })),
    [items],
  );

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen, setOpen]);

  // Escape closes the menu from the trigger or any item and returns focus.
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <MotionConfig transition={resolvedTransition}>
      <div
        className={cn(
          "flex min-h-[520px] w-full items-center justify-center overflow-hidden px-4 py-10",
          className,
        )}
      >
        {/* biome-ignore lint/a11y/noStaticElementInteractions: delegates Escape from the interactive trigger and items inside it */}
        <div
          ref={rootRef}
          className="relative h-[440px] max-w-[520px] w-full"
          onKeyDown={handleKeyDown}
        >
          {/* The trigger comes first in the DOM so Tab moves from it into the
              items. Visual stacking is handled by z-index. */}
          <m.button
            ref={triggerRef}
            type="button"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!isOpen)}
            className={cn(
              "absolute bottom-12 left-1/2 z-20 flex size-24 -translate-x-1/2 items-center justify-center rounded-full border",
              "border-border bg-background text-foreground shadow-lg",
              "hover:border-border/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            )}
            whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.94 }}
          >
            <m.span
              className="block relative size-9"
              animate={isOpen ? "open" : "closed"}
              initial={false}
            >
              <m.span
                className="absolute left-0 top-1/2 h-1 w-full bg-foreground rounded-full -translate-y-1/2"
                variants={{ closed: { rotate: 0 }, open: { rotate: 45 } }}
              />
              <m.span
                className="absolute left-0 top-1/2 h-1 w-full bg-foreground rounded-full -translate-y-1/2"
                variants={{ closed: { rotate: 90 }, open: { rotate: -45 } }}
              />
            </m.span>
          </m.button>

          <AnimatePresence initial={false}>
            {isOpen &&
              positionedItems.map(
                ({ label, icon: Icon, onSelect, x, y, rotate }, index) => (
                  <m.div
                    key={label}
                    className="absolute bottom-12 left-1/2 z-10"
                    initial={
                      shouldReduceMotion
                        ? false
                        : {
                            x: 0,
                            y: 0,
                            opacity: 0,
                            scale: 0.56,
                            rotate: 8,
                            filter: "blur(10px)",
                          }
                    }
                    animate={{
                      x,
                      y,
                      opacity: 1,
                      scale: 1,
                      rotate,
                      filter: "blur(0px)",
                      transition: {
                        ...(shouldReduceMotion
                          ? { duration: 0 }
                          : springConfig),
                        delay: shouldReduceMotion
                          ? 0
                          : (items.length - index - 1) * 0.045,
                      },
                    }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0, transition: { duration: 0 } }
                        : {
                            x: 0,
                            y: 0,
                            opacity: 0,
                            scale: 0.48,
                            rotate: 10,
                            filter: "blur(10px)",
                            transition: {
                              duration: 0.2,
                              ease: "easeInOut",
                              delay: index * 0.025,
                            },
                          }
                    }
                  >
                    <m.button
                      type="button"
                      className={cn(
                        "relative flex h-14 -translate-x-1/2 items-center gap-3 rounded-full border px-5",
                        "border-border bg-background text-foreground shadow-lg",
                        "cursor-pointer text-lg font-semibold whitespace-nowrap",
                        "hover:border-border/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                      )}
                      onClick={() => {
                        onSelect?.();
                        setOpen(false);
                      }}
                      whileHover={
                        shouldReduceMotion ? {} : { scale: 1.05, zIndex: 20 }
                      }
                      whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
                    >
                      <Icon
                        aria-hidden="true"
                        className="size-6 text-muted-foreground"
                        strokeWidth={2}
                      />
                      <span>{label}</span>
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
