"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import type { ReactNode } from "react";

import { cn } from "@/lib/sona-utils";

/** Adds, updates and closes toasts from any component inside `ToastProvider`. */
export const useToast = ToastPrimitive.useToastManager;

/**
 * Creates a manager that can add toasts from outside React. Pass it to
 * `ToastProvider` as `toastManager`.
 */
export const createToastManager = ToastPrimitive.createToastManager;

export type ToastType = "success" | "error" | "loading";

export interface ToastProviderProps {
  /** Your application. Anything inside can call `useToast`. */
  children: ReactNode;
  /**
   * Milliseconds before a toast closes itself. Pauses while the stack is
   * hovered or focused. Use 0 to keep toasts until they are dismissed.
   * @default 5000
   */
  timeout?: number;
  /**
   * How many toasts are visible at once. Older ones wait behind the stack.
   * @default 3
   */
  limit?: number;
  /** A manager from `createToastManager`, for adding toasts outside React. */
  toastManager?: ReturnType<typeof ToastPrimitive.createToastManager>;
  /**
   * Accessible name of the button that closes a toast.
   * @default "Dismiss"
   */
  closeLabel?: string;
  /** Additional classes for the fixed area that holds the stack. */
  className?: string;
}

/**
 * Provides toasts and renders their stack. Older toasts tuck behind the
 * newest one, and the stack opens into a list while it is hovered or focused.
 */
export function ToastProvider({
  children,
  timeout = 5000,
  limit = 3,
  toastManager,
  closeLabel = "Dismiss",
  className,
}: ToastProviderProps) {
  return (
    <ToastPrimitive.Provider
      timeout={timeout}
      limit={limit}
      toastManager={toastManager}
    >
      {children}
      <ToastPrimitive.Portal>
        <ToastPrimitive.Viewport
          className={cn(
            "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-100 w-[calc(100vw-2rem)] outline-none",
            "sm:right-6 sm:bottom-6 sm:w-90",
            className,
          )}
        >
          <ToastStack closeLabel={closeLabel} />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  );
}

function ToastStack({ closeLabel }: { closeLabel: string }) {
  const { toasts } = ToastPrimitive.useToastManager();
  return toasts.map((toast) => (
    <ToastPrimitive.Root
      key={toast.id}
      toast={toast}
      className={cn(
        "[--gap:0.625rem] [--peek:0.625rem]",
        "[--scale:calc(max(0,1-(var(--toast-index,0)*0.06)))] [--shrink:calc(1-var(--scale,1))]",
        "[--height:var(--toast-frontmost-height,var(--toast-height,auto))]",
        "[--offset-y:calc(var(--toast-offset-y,0px)*-1-var(--toast-index,0)*var(--gap,0px)+var(--toast-swipe-movement-y,0px))]",
        "absolute right-0 bottom-0 z-[calc(100-var(--toast-index,0))] w-full origin-bottom select-none",
        "rounded-2xl border border-border/60 bg-popover text-popover-foreground shadow-lg",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        // Bridges the gap between expanded toasts so the pointer never leaves the stack.
        "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap,0px)+1px)] after:w-full after:content-['']",
        // Collapsed: each older toast peeks out above the one in front.
        "h-(--height) [transform:translateX(var(--toast-swipe-movement-x,0px))_translateY(calc(var(--toast-swipe-movement-y,0px)-var(--toast-index,0)*var(--peek,0px)-var(--shrink,0)*var(--height,0px)))_scale(var(--scale,1))]",
        // Expanded: a plain list at natural heights.
        "data-expanded:h-(--toast-height,auto) data-expanded:[transform:translateX(var(--toast-swipe-movement-x,0px))_translateY(var(--offset-y,0px))]",
        "[transition:transform_var(--sona-duration-toast,420ms)_var(--ease-sona-enter,cubic-bezier(0.23,1,0.32,1)),opacity_var(--sona-duration-toast,420ms),height_150ms]",
        "data-swiping:[transition:none] motion-reduce:[transition:opacity_120ms]",
        "data-limited:opacity-0 data-ending-style:opacity-0 motion-reduce:data-starting-style:opacity-0",
        // Enter and exit from below, unless the toast was swiped away.
        "motion-safe:data-starting-style:[transform:translateY(150%)]",
        "motion-safe:[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)]",
        "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y,0px)+150%))]",
        "data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x,0px)+150%))_translateY(var(--offset-y,0px))]",
      )}
    >
      <ToastPrimitive.Content
        className={cn(
          "flex items-start gap-3 overflow-hidden p-4",
          "transition-opacity duration-[var(--sona-duration-enter,180ms)] motion-reduce:transition-none",
          "data-behind:opacity-0 data-expanded:opacity-100",
        )}
      >
        <ToastIcon type={toast.type} />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <ToastPrimitive.Title className="font-medium text-sm leading-5" />
          <ToastPrimitive.Description className="break-words text-muted-foreground text-sm leading-5" />
          <ToastPrimitive.Action
            className={cn(
              "mt-2 min-h-8 self-start rounded-lg bg-secondary px-3 font-medium text-secondary-foreground text-xs",
              "hover:cursor-pointer hover:bg-accent pointer-coarse:min-h-11",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            )}
          />
        </div>
        <ToastPrimitive.Close
          aria-label={closeLabel}
          className={cn(
            "relative -m-1 grid size-7 shrink-0 place-items-center rounded-lg text-muted-foreground",
            "after:absolute after:-inset-2 after:content-['']",
            "hover:cursor-pointer hover:bg-accent hover:text-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          )}
        >
          <Glyph path="M6 6l12 12M18 6 6 18" />
        </ToastPrimitive.Close>
      </ToastPrimitive.Content>
    </ToastPrimitive.Root>
  ));
}

function Glyph({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path d={path} />
    </svg>
  );
}

/** The mark for the built-in types. Other types show no mark. */
function ToastIcon({ type }: { type: string | undefined }) {
  if (type === "loading")
    return (
      <span
        aria-hidden="true"
        data-slot="toast-loading"
        className="mt-0.5 size-4 shrink-0 animate-spin rounded-full border-2 border-border border-t-foreground motion-reduce:animate-pulse"
      />
    );
  if (type === "success")
    return (
      <span data-slot="toast-success" className="mt-0.5 shrink-0 text-primary">
        <Glyph path="M20 6 9 17l-5-5" />
      </span>
    );
  if (type === "error")
    return (
      <span
        data-slot="toast-error"
        className="mt-0.5 shrink-0 text-destructive"
      >
        <Glyph path="M12 7v6M12 17h.01M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20" />
      </span>
    );
  return null;
}

export default ToastProvider;
