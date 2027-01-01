"use client";

import * as SwipeActionsPrimitive from "@ncdai/react-swipe-actions";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import { Collapse } from "@/lib/sona-collapse";
import { cn } from "@/lib/sona-utils";

export type SwipeActionRowSide = SwipeActionsPrimitive.SwipeSide;
export type SwipeActionRowState = SwipeActionsPrimitive.SwipeState;

export interface SwipeActionRowRootProps
  extends ComponentProps<typeof SwipeActionsPrimitive.SwipeRoot> {
  /** Rows coordinated so only one can remain open. */
  children?: ReactNode;
}

export interface SwipeActionRowProps
  extends ComponentProps<typeof SwipeActionsPrimitive.SwipeItem> {
  /** Fraction of the action strip crossed before the row opens. @default 0.5 */
  threshold?: number;
  /** Seconds of release velocity projected onto the resting position. @default 0.2 */
  velocityFactor?: number;
  /** Fraction of row width crossed before a full-swipe action arms. @default 0.5 */
  fullSwipeThreshold?: number;
  /** Prevents pointer and keyboard gesture interaction. @default false */
  disabled?: boolean;
  /** Closes an open row when the page scrolls. @default false */
  closeOnScroll?: boolean;
  /** Called when the row becomes closed, left-open, or right-open. @default undefined */
  onOpenChange?: (state: SwipeActionRowState) => void;
}

export type SwipeActionRowItemProps = SwipeActionRowProps;

export interface SwipeActionRowActionsProps
  extends ComponentProps<typeof SwipeActionsPrimitive.SwipeActions> {
  /** Physical side where this action strip is revealed. */
  side: SwipeActionRowSide;
}

export interface SwipeActionRowActionProps
  extends ComponentProps<typeof SwipeActionsPrimitive.SwipeAction> {
  /** Action label, icon, or composed button content. */
  children?: ReactNode;
  /** Closes the row after the click handler runs. @default true */
  closeOnClick?: boolean;
  /** Runs this action when the row crosses its full-swipe threshold. @default false */
  fullSwipe?: boolean;
  /** Semantic visual treatment for the action. @default "default" */
  variant?: "default" | "destructive";
}

export interface SwipeActionRowContentProps
  extends ComponentProps<typeof SwipeActionsPrimitive.SwipeContent> {
  /** Opaque foreground content that moves to reveal the action strips. */
  children?: ReactNode;
}

/** Coordinates sibling rows so opening one closes the previously open row. */
export function SwipeActionRowRoot({
  className,
  ...props
}: SwipeActionRowRootProps) {
  return (
    <SwipeActionsPrimitive.SwipeRoot
      className={cn("relative", className)}
      {...props}
    />
  );
}

/** Owns the gesture, open state, keyboard behavior, and dismissal lifecycle. */
export function SwipeActionRowItem({
  className,
  ...props
}: SwipeActionRowItemProps) {
  return (
    <SwipeActionsPrimitive.SwipeItem
      className={cn("group/swipe-row", className)}
      {...props}
    />
  );
}

/** Positions and measures a strip of actions behind the row content. */
export function SwipeActionRowActions({
  className,
  ...props
}: SwipeActionRowActionsProps) {
  return (
    <SwipeActionsPrimitive.SwipeActions
      className={cn("items-stretch overflow-hidden", className)}
      {...props}
    />
  );
}

/** A contextual action that can optionally own the side's full swipe. */
export function SwipeActionRowAction({
  children,
  className,
  variant = "default",
  ...props
}: SwipeActionRowActionProps) {
  return (
    <SwipeActionsPrimitive.SwipeAction
      className={cn(
        "flex min-w-20 select-none flex-col items-center justify-center gap-1.5 whitespace-nowrap px-4 font-medium text-xs",
        "bg-secondary text-secondary-foreground transition-[filter] duration-[var(--sona-duration-exit,120ms)] ease-[var(--ease-sona-enter,cubic-bezier(0.23,1,0.32,1))]",
        "focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground",
        "data-armed:brightness-90 disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        variant === "destructive" &&
          "bg-destructive text-destructive-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </SwipeActionsPrimitive.SwipeAction>
  );
}

/** The opaque foreground surface that tracks pointer and touch movement. */
export function SwipeActionRowContent({
  className,
  ...props
}: SwipeActionRowContentProps) {
  return (
    <SwipeActionsPrimitive.SwipeContent
      className={cn("bg-background data-dragging:cursor-grabbing", className)}
      {...props}
    />
  );
}

export interface SwipeActionRowSlotProps
  extends Omit<ComponentProps<"div">, "children"> {
  /** The row (a SwipeActionRow.Item) that occupies this slot. */
  children: ReactNode;
  /** Whether the row has been removed. The consumer owns this state. @default false */
  removed?: boolean;
  /**
   * What replaces the row while it is removed, usually a short message and a
   * SwipeActionRow.Undo button. Announced politely when it appears.
   */
  undo?: ReactNode;
  /**
   * Milliseconds the undo placeholder stays before the removal is final. The
   * timer pauses while focus or the pointer is inside the placeholder and
   * restarts in full when it leaves. Use 0 to keep it until the consumer
   * decides. @default 5000
   */
  undoDuration?: number;
  /** Called when the undo window has passed and the removal is final. */
  onRemovalFinal?: () => void;
}

const FOCUSABLE =
  'button:not(:disabled), a[href], input:not(:disabled), [tabindex]:not([tabindex="-1"])';

/**
 * Holds one row's place in a list. When the row is removed it collapses and an
 * undo placeholder opens in the same position; undoing restores the row where
 * it was. The slot never decides that a removal succeeded: the consumer owns
 * `removed` and what "undo" means.
 */
export function SwipeActionRowSlot({
  children,
  removed = false,
  undo,
  undoDuration = 5000,
  onRemovalFinal,
  className,
  ...props
}: SwipeActionRowSlotProps) {
  const slotRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const placeholderRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef(onRemovalFinal);
  const previousRemoved = useRef(removed);
  const [engaged, setEngaged] = useState(false);

  useEffect(() => {
    finalRef.current = onRemovalFinal;
  });

  // Keep focus from being lost on the element that just collapsed.
  useEffect(() => {
    if (previousRemoved.current === removed) return;
    previousRemoved.current = removed;
    const focused = document.activeElement;
    // Only keyboard focus needs rescuing. Moving a pointer user's focus into
    // the placeholder would also pause the undo timer indefinitely.
    const keyboardFocus =
      focused instanceof HTMLElement && focused.matches(":focus-visible");
    const inRow = keyboardFocus && rowRef.current?.contains(focused);
    const inPlaceholder =
      keyboardFocus && placeholderRef.current?.contains(focused);
    if (removed && inRow) {
      // Wait for the placeholder to mount.
      requestAnimationFrame(() =>
        placeholderRef.current
          ?.querySelector<HTMLElement>(FOCUSABLE)
          ?.focus({ preventScroll: true }),
      );
    } else if (!removed && inPlaceholder) {
      requestAnimationFrame(() =>
        rowRef.current
          ?.querySelector<HTMLElement>(FOCUSABLE)
          ?.focus({ preventScroll: true }),
      );
    }
  }, [removed]);

  // The undo window: explicit, paused while the user is engaged with it.
  useEffect(() => {
    if (!removed || engaged || undoDuration <= 0) return;
    const timer = setTimeout(() => finalRef.current?.(), undoDuration);
    return () => clearTimeout(timer);
  }, [removed, engaged, undoDuration]);

  // Leaving removed state resets the engagement.
  useEffect(() => {
    if (!removed) setEngaged(false);
  }, [removed]);

  return (
    <div
      ref={slotRef}
      data-slot="swipe-action-row-slot"
      data-removed={removed || undefined}
      className={cn("relative", className)}
      {...props}
    >
      <Collapse open={!removed}>
        <div ref={rowRef}>{children}</div>
      </Collapse>
      <Collapse open={removed}>
        <div
          ref={placeholderRef}
          role="status"
          data-slot="swipe-action-row-undo-slot"
          onFocus={() => setEngaged(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setEngaged(false);
          }}
          onPointerEnter={() => setEngaged(true)}
          onPointerLeave={() => setEngaged(false)}
          className="flex min-h-12 items-center justify-between gap-3 px-4 text-muted-foreground text-sm"
        >
          {undo}
        </div>
      </Collapse>
    </div>
  );
}

/** A button for the undo placeholder. The consumer restores the row. */
export function SwipeActionRowUndo({
  className,
  children = "Undo",
  ...props
}: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={cn(
        "shrink-0 rounded-md px-2 py-1 font-medium text-foreground text-sm underline-offset-4 hover:cursor-pointer hover:underline",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export const SwipeActionRow = {
  Root: SwipeActionRowRoot,
  Item: SwipeActionRowItem,
  Actions: SwipeActionRowActions,
  Action: SwipeActionRowAction,
  Content: SwipeActionRowContent,
  Slot: SwipeActionRowSlot,
  Undo: SwipeActionRowUndo,
};

export default SwipeActionRow;
