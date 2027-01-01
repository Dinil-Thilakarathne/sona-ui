"use client";

import { Drawer } from "@base-ui/react/drawer";
import { createContext, type ReactNode, useContext, useState } from "react";

import { cn } from "@/lib/sona-utils";

export type SnapSheetPoint = Drawer.Root.SnapPoint;

export interface SnapSheetProps {
  /**
   * Resting heights from smallest to largest. Numbers up to 1 are fractions of
   * the viewport, larger numbers are pixels, and strings use `px` or `rem`.
   * @default [0.45, 1]
   */
  snapPoints?: SnapSheetPoint[];
  /** The current resting height in controlled mode. */
  snapPoint?: SnapSheetPoint | null;
  /** The height the sheet first opens to. Defaults to the smallest. */
  defaultSnapPoint?: SnapSheetPoint;
  /** Called when the sheet settles at another height. */
  onSnapPointChange?: (snapPoint: SnapSheetPoint | null) => void;
  /** Controlled open state. */
  open?: boolean;
  /**
   * Initial open state for uncontrolled usage.
   * @default false
   */
  defaultOpen?: boolean;
  /** Called when the sheet opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /**
   * Whether the page behind is blocked. Use `false` to keep a map or list
   * behind the sheet usable.
   * @default true
   */
  modal?: boolean;
  /** A `SnapSheetTrigger` and a `SnapSheetContent`. */
  children: ReactNode;
}

type SheetContextValue = {
  expanded: boolean;
  modal: boolean;
  step: () => void;
};

const SheetContext = createContext<SheetContextValue | null>(null);

/** A bottom sheet that rests at the heights you choose. */
export function SnapSheet({
  snapPoints = [0.45, 1],
  snapPoint,
  defaultSnapPoint,
  onSnapPointChange,
  open,
  defaultOpen,
  onOpenChange,
  modal = true,
  children,
}: SnapSheetProps) {
  const first = defaultSnapPoint ?? snapPoints[0] ?? 1;
  const [inner, setInner] = useState<SnapSheetPoint | null>(first);
  const current = snapPoint === undefined ? inner : snapPoint;
  const index = current === null ? -1 : snapPoints.indexOf(current);
  const expanded = index === snapPoints.length - 1;

  const change = (next: SnapSheetPoint | null) => {
    if (snapPoint === undefined) setInner(next);
    onSnapPointChange?.(next);
  };

  return (
    <SheetContext.Provider
      value={{
        expanded,
        modal,
        // One button for people who cannot drag: up a step at a time, then back.
        step: () =>
          change((expanded ? snapPoints[0] : snapPoints[index + 1]) ?? null),
      }}
    >
      <Drawer.Root
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={(next) => onOpenChange?.(next)}
        onOpenChangeComplete={(next) => {
          // Reopen at the starting height, not wherever it was dismissed from.
          if (!next && snapPoint === undefined) setInner(first);
        }}
        modal={modal}
        disablePointerDismissal={!modal}
        snapPoints={snapPoints}
        snapPoint={current}
        onSnapPointChange={(next) => change(next)}
        swipeDirection="down"
      >
        {children}
      </Drawer.Root>
    </SheetContext.Provider>
  );
}

/** The button that opens the sheet. */
export function SnapSheetTrigger({
  className,
  ...props
}: Drawer.Trigger.Props) {
  return (
    <Drawer.Trigger
      className={cn(
        "inline-flex min-h-10 items-center justify-center rounded-lg border border-border bg-secondary px-4 text-secondary-foreground text-sm pointer-coarse:min-h-11",
        "hover:cursor-pointer hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      {...props}
    />
  );
}

/** A button inside the sheet that closes it. */
export function SnapSheetClose({ className, ...props }: Drawer.Close.Props) {
  return (
    <Drawer.Close
      className={cn(
        "inline-flex min-h-10 items-center justify-center rounded-lg bg-secondary px-4 text-secondary-foreground text-sm pointer-coarse:min-h-11",
        "hover:cursor-pointer hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      {...props}
    />
  );
}

export interface SnapSheetContentProps {
  /** Heading of the sheet and its accessible name. */
  title: ReactNode;
  /** A line under the title that stays visible at every height. */
  description?: ReactNode;
  /** Scrollable content. Put what matters first, so the smallest height shows it. */
  children: ReactNode;
  /**
   * Accessible name of the handle while the sheet can grow.
   * @default "Expand sheet"
   */
  expandLabel?: string;
  /**
   * Accessible name of the handle at full height.
   * @default "Collapse sheet"
   */
  collapseLabel?: string;
  /** Additional classes for the sheet surface. */
  className?: string;
}

const settle =
  "duration-[var(--sona-duration-sheet,450ms)] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:duration-0";

/** The sheet itself: a handle, a heading and a scrolling body. */
export function SnapSheetContent({
  title,
  description,
  children,
  expandLabel = "Expand sheet",
  collapseLabel = "Collapse sheet",
  className,
}: SnapSheetContentProps) {
  const sheet = useContext(SheetContext);
  if (!sheet)
    throw new Error("SnapSheetContent must be used within SnapSheet.");

  return (
    <Drawer.VirtualKeyboardProvider>
      <Drawer.Portal>
        {sheet.modal ? (
          <Drawer.Backdrop
            className={cn(
              "fixed inset-0 z-50 min-h-dvh bg-foreground/20 transition-opacity",
              "opacity-[calc(1-var(--drawer-swipe-progress,0))]",
              "data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0",
              "supports-[-webkit-touch-callout:none]:absolute",
              settle,
            )}
          />
        ) : null}
        <Drawer.Viewport
          className={cn(
            "fixed inset-0 z-50 flex touch-none items-end justify-center",
            !sheet.modal && "pointer-events-none",
          )}
        >
          <Drawer.Popup
            className={cn(
              "pointer-events-auto relative flex max-h-[calc(100dvh-1rem)] min-h-0 w-full max-w-xl touch-none flex-col rounded-t-3xl border border-border/60 border-b-0",
              "bg-popover text-popover-foreground shadow-lg outline-none",
              // Fills the gap below while the sheet is pulled past its top.
              "after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-12 after:bg-popover after:content-['']",
              // The part below the fold becomes padding, so the end of the content is reachable at every height.
              "[padding-bottom:max(0px,calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)))]",
              "[transform:translateY(calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)))] transition-transform",
              "data-swiping:select-none data-swiping:duration-0",
              "data-starting-style:[padding-bottom:0] data-starting-style:[transform:translateY(calc(100%+2px))]",
              "data-ending-style:[padding-bottom:0] data-ending-style:[transform:translateY(calc(100%+2px))]",
              settle,
              "motion-safe:data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*400ms)]",
              className,
            )}
          >
            <button
              type="button"
              aria-expanded={sheet.expanded}
              aria-label={sheet.expanded ? collapseLabel : expandLabel}
              onClick={sheet.step}
              data-slot="snap-sheet-handle"
              className={cn(
                "group mx-auto grid h-7 w-20 shrink-0 cursor-grab place-items-center rounded-full active:cursor-grabbing pointer-coarse:h-11",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
              )}
            >
              <span
                aria-hidden="true"
                className="h-1 w-9 rounded-full bg-border transition-colors group-hover:bg-muted-foreground motion-reduce:transition-none"
              />
            </button>
            <div className="shrink-0 px-5 pb-3">
              <Drawer.Title className="font-semibold text-base">
                {title}
              </Drawer.Title>
              {description ? (
                <Drawer.Description className="text-muted-foreground text-sm">
                  {description}
                </Drawer.Description>
              ) : null}
            </div>
            <Drawer.Content className="min-h-0 flex-1 touch-auto overflow-y-auto overscroll-contain px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              {children}
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.VirtualKeyboardProvider>
  );
}

export default SnapSheet;
