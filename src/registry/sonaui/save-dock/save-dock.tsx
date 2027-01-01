"use client";

import { AnimatePresence, motion } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { motionTransition } from "@/lib/sona-motion";
import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/sona-utils";

export type SaveDockStatus = "clean" | "dirty" | "saving" | "saved" | "error";

export interface SaveDockProps {
  /**
   * The state of the form. The consumer owns it: the dock never decides that a
   * save succeeded. It is hidden while `clean`.
   */
  status: SaveDockStatus;
  /** Called by the save button, and by the retry button after an error. */
  onSave: () => void;
  /** Called by the discard button. Leave it out to hide that button. */
  onDiscard?: () => void;
  /**
   * Shown while there are unsaved changes.
   * @default "Unsaved changes"
   */
  message?: ReactNode;
  /**
   * Shown after a failed save. Say what happened and that edits are kept.
   * @default "Couldn't save. Your changes are still here."
   */
  errorMessage?: ReactNode;
  /**
   * Milliseconds the confirmation stays before the dock leaves.
   * @default 1600
   */
  savedDuration?: number;
  /**
   * `"fixed"` floats at the bottom of the window. `"absolute"` floats at the
   * bottom of the nearest positioned parent.
   * @default "fixed"
   */
  position?: "fixed" | "absolute";
  /** Button and progress text. */
  labels?: Partial<
    Record<"save" | "discard" | "saving" | "saved" | "retry", string>
  >;
  /** Additional classes for the floating surface. */
  className?: string;
}

const defaultLabels = {
  save: "Save",
  discard: "Discard",
  saving: "Saving…",
  saved: "Saved",
  retry: "Try again",
};

const buttonClass = cn(
  "inline-flex h-8 shrink-0 items-center rounded-full px-3 font-medium text-sm pointer-coarse:h-11",
  "hover:cursor-pointer aria-disabled:cursor-default",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
);

/**
 * A floating bar that appears when there is something to save and stays one
 * object through saving, saved and failed.
 */
export function SaveDock({
  status,
  onSave,
  onDiscard,
  message = "Unsaved changes",
  errorMessage = "Couldn't save. Your changes are still here.",
  savedDuration = 1600,
  position = "fixed",
  labels: labelOverrides,
  className,
}: SaveDockProps) {
  const labels = { ...defaultLabels, ...labelOverrides };
  const reduce = useReducedMotion();
  const [expired, setExpired] = useState(false);
  const surface = useRef<HTMLDivElement>(null);
  const cameFrom = useRef<HTMLElement | null>(null);
  const visible = status !== "clean" && !(status === "saved" && expired);

  useEffect(() => {
    setExpired(false);
    if (status !== "saved") return;
    const timer = setTimeout(() => setExpired(true), savedDuration);
    return () => clearTimeout(timer);
  }, [status, savedDuration]);

  // The dock takes its buttons with it. Return keyboard focus to the field it
  // came from so the next Tab continues from there.
  useEffect(() => {
    if (visible) return;
    if (surface.current?.contains(document.activeElement))
      cameFrom.current?.focus({ preventScroll: true });
  }, [visible]);

  const saving = status === "saving";
  const saved = status === "saved";
  const failed = status === "error";
  const text = saving
    ? labels.saving
    : saved
      ? labels.saved
      : failed
        ? errorMessage
        : message;
  const transition = reduce
    ? motionTransition.instant
    : motionTransition.spatial;

  return (
    <div
      data-slot="save-dock"
      className={cn(
        "pointer-events-none inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))]",
        position === "fixed" ? "fixed" : "absolute",
      )}
    >
      <span role="status" className="sr-only">
        {visible ? text : ""}
      </span>
      <AnimatePresence>
        {visible ? (
          <motion.div
            key="dock"
            ref={surface}
            layout={!reduce}
            data-status={status}
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduce
                ? { opacity: 0, transition: motionTransition.instant }
                : { opacity: 0, y: 24, scale: 0.96 }
            }
            transition={transition}
            // Set inline so motion can keep the corners round while it resizes.
            style={{ borderRadius: 24 }}
            onFocus={(event) => {
              const from = event.relatedTarget;
              if (
                from instanceof HTMLElement &&
                !event.currentTarget.contains(from)
              )
                cameFrom.current = from;
            }}
            className={cn(
              "pointer-events-auto flex min-h-12 max-w-full items-center gap-3 overflow-hidden border border-border/60 bg-popover py-2 pr-2 pl-4 text-popover-foreground text-sm shadow-lg",
              saved && "pr-4",
              className,
            )}
          >
            <motion.span
              layout={reduce ? false : "position"}
              transition={transition}
              className="flex min-w-0 items-center gap-2.5"
            >
              <StatusMark status={status} reduce={Boolean(reduce)} />
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={saving ? "saving" : saved ? "saved" : status}
                  aria-hidden="true"
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={
                    reduce ? motionTransition.instant : motionTransition.enter
                  }
                  className="min-w-0"
                >
                  {text}
                </motion.span>
              </AnimatePresence>
            </motion.span>
            {saved ? null : (
              <motion.span
                layout={reduce ? false : "position"}
                transition={transition}
                className="flex shrink-0 items-center gap-1"
              >
                {onDiscard ? (
                  <button
                    type="button"
                    // aria-disabled keeps focus on the button while saving.
                    aria-disabled={saving || undefined}
                    onClick={() => {
                      if (!saving) onDiscard();
                    }}
                    className={cn(
                      buttonClass,
                      "text-muted-foreground hover:bg-accent hover:text-foreground aria-disabled:opacity-50",
                    )}
                  >
                    {labels.discard}
                  </button>
                ) : null}
                <button
                  type="button"
                  aria-disabled={saving || undefined}
                  onClick={() => {
                    if (!saving) onSave();
                  }}
                  className={cn(
                    buttonClass,
                    "bg-primary text-primary-foreground hover:bg-primary/90 aria-disabled:opacity-50",
                  )}
                >
                  {failed ? labels.retry : labels.save}
                </button>
              </motion.span>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/** One small mark that carries the state: dot, spinner, check or alert. */
function StatusMark({
  status,
  reduce,
}: {
  status: SaveDockStatus;
  reduce: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className="grid size-4 shrink-0 place-items-center"
    >
      {status === "saving" ? (
        <span className="size-4 animate-spin rounded-full border-2 border-border border-t-foreground motion-reduce:animate-pulse" />
      ) : status === "saved" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          className="size-4 text-primary"
        >
          <motion.path
            d="M3 8.5l3.25 3.25L13 4.75"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={
              reduce ? motionTransition.instant : motionTransition.feedback
            }
          />
        </svg>
      ) : (
        <span
          className={cn(
            "size-2 rounded-full",
            status === "error" ? "bg-destructive" : "bg-primary",
          )}
        />
      )}
    </span>
  );
}

export default SaveDock;
