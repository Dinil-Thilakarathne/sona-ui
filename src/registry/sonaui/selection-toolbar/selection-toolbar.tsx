"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useIsPresent,
} from "motion/react";
import {
  type ButtonHTMLAttributes,
  createContext,
  type HTMLAttributes,
  type ReactNode,
  useContext,
  useEffect,
  useId,
  useRef,
} from "react";

import { motionTransition } from "@/lib/sona-motion";
import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/sona-utils";

type ToolbarContextValue = {
  count: number;
  selecting: boolean;
  reduce: boolean;
  clear: () => void;
  formatCount: (count: number) => string;
  clearLabel: string;
};

const ToolbarContext = createContext<ToolbarContextValue | null>(null);

function useToolbar(component: string) {
  const context = useContext(ToolbarContext);
  if (!context)
    throw new Error(`${component} must be used within SelectionToolbar.`);
  return context;
}

export interface SelectionToolbarProps extends HTMLAttributes<HTMLDivElement> {
  /** How many items are selected. Above zero the batch controls are shown. */
  count: number;
  /** Clears the selection. Called by the clear button and by Escape. */
  onClear: () => void;
  /**
   * Text shown and announced for the current count.
   * @default (count) => `${count} selected`
   */
  formatCount?: (count: number) => string;
  /**
   * Accessible name of the clear button.
   * @default "Clear selection"
   */
  clearLabel?: string;
  /** A `SelectionToolbarBrowse` and a `SelectionToolbarBatch`. */
  children: ReactNode;
}

/**
 * A toolbar that turns into batch controls while items are selected, in the
 * same place and at the same height, so the list below never moves.
 */
export function SelectionToolbar({
  count,
  onClear,
  formatCount = (value) => `${value} selected`,
  clearLabel = "Clear selection",
  children,
  className,
  onKeyDown,
  ...props
}: SelectionToolbarProps) {
  const id = useId();
  const reduce = Boolean(useReducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  const selecting = count > 0;
  const wasSelecting = useRef(selecting);
  const hadFocus = useRef(false);

  // The control that ended the selection leaves with the batch controls. Keep
  // keyboard focus in the toolbar instead of dropping it to the page.
  useEffect(() => {
    if (wasSelecting.current === selecting) return;
    wasSelecting.current = selecting;
    if (hadFocus.current) ref.current?.focus({ preventScroll: true });
  }, [selecting]);

  return (
    <ToolbarContext.Provider
      value={{
        count,
        selecting,
        reduce,
        clear: onClear,
        formatCount,
        clearLabel,
      }}
    >
      <LayoutGroup id={id}>
        {/* biome-ignore lint/a11y/useSemanticElements: a fieldset would add form semantics to a toolbar */}
        <div
          role="group"
          aria-label="List actions"
          {...props}
          ref={ref}
          tabIndex={-1}
          data-slot="selection-toolbar"
          data-selecting={selecting || undefined}
          onFocus={(event) => {
            hadFocus.current = true;
            props.onFocus?.(event);
          }}
          onBlur={(event) => {
            hadFocus.current = event.currentTarget.contains(
              event.relatedTarget,
            );
            props.onBlur?.(event);
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (event.defaultPrevented || event.key !== "Escape" || !selecting)
              return;
            event.preventDefault();
            event.stopPropagation();
            onClear();
          }}
          className={cn(
            "relative h-12 w-full overflow-hidden rounded-xl border border-border bg-card text-card-foreground text-sm outline-none",
            "transition-colors duration-[var(--sona-duration-enter,180ms)] motion-reduce:transition-none",
            "focus-visible:ring-2 focus-visible:ring-ring data-selecting:border-border data-selecting:bg-accent",
            className,
          )}
        >
          {children}
          <span role="status" className="sr-only">
            {selecting ? formatCount(count) : ""}
          </span>
        </div>
      </LayoutGroup>
    </ToolbarContext.Provider>
  );
}

function Layer({
  children,
  className,
  from,
}: {
  children: ReactNode;
  className?: string;
  from: number;
}) {
  const { reduce } = useToolbar("SelectionToolbar parts");
  const present = useIsPresent();
  return (
    <motion.div
      inert={!present}
      initial={reduce ? false : { opacity: 0, y: from }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: from }}
      transition={reduce ? motionTransition.instant : motionTransition.spatial}
      className={cn("absolute inset-0 flex items-center gap-1 px-2", className)}
    >
      {children}
    </motion.div>
  );
}

export interface SelectionToolbarLayerProps {
  /** Controls for this state of the toolbar. */
  children: ReactNode;
  /** Additional classes for the row of controls. */
  className?: string;
}

/** The controls shown while nothing is selected, such as search and sort. */
export function SelectionToolbarBrowse(props: SelectionToolbarLayerProps) {
  const { selecting } = useToolbar("SelectionToolbarBrowse");
  return (
    <AnimatePresence initial={false}>
      {selecting ? null : <Layer key="browse" from={-10} {...props} />}
    </AnimatePresence>
  );
}

/** The clear button, the count and the batch actions, shown while selecting. */
export function SelectionToolbarBatch({
  children,
  className,
}: SelectionToolbarLayerProps) {
  const { selecting } = useToolbar("SelectionToolbarBatch");
  return (
    <AnimatePresence initial={false}>
      {selecting ? (
        <Layer key="batch" from={10} className={className}>
          <Count />
          <div className="ml-auto flex items-center gap-1">{children}</div>
        </Layer>
      ) : null}
    </AnimatePresence>
  );
}

function Count() {
  const { count, clear, clearLabel, formatCount, reduce } = useToolbar("Count");
  const present = useIsPresent();
  // Hold the last real count while leaving, so "0 selected" never flashes.
  const shown = useRef(count);
  const previous = useRef(count);
  if (present && count > 0 && count !== shown.current) {
    previous.current = shown.current;
    shown.current = count;
  }
  const up = shown.current >= previous.current;

  return (
    <>
      <button
        type="button"
        aria-label={clearLabel}
        onClick={clear}
        className={cn(buttonClass, "w-8 px-0 pointer-coarse:w-11")}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="size-4"
        >
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
      <span
        aria-hidden="true"
        data-slot="selection-toolbar-count"
        className="relative grid overflow-hidden whitespace-nowrap font-medium tabular-nums"
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={shown.current}
            initial={reduce ? false : { opacity: 0, y: up ? 12 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: up ? -12 : 12 }}
            transition={
              reduce ? motionTransition.instant : motionTransition.feedback
            }
          >
            {formatCount(shown.current)}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}

const buttonClass = cn(
  "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg px-2.5 text-sm pointer-coarse:h-11",
  "hover:cursor-pointer hover:bg-foreground/8 disabled:pointer-events-none disabled:opacity-50",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  "[&_svg]:size-4 [&_svg]:shrink-0",
);

export interface SelectionToolbarActionProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Give the same id to an action that exists in both states, and it glides
   * from one place to the other instead of being replaced.
   */
  sharedId?: string;
  /**
   * `"destructive"` marks an action that removes items.
   * @default "default"
   */
  variant?: "default" | "destructive";
}

/** A button for either state of the toolbar. */
export function SelectionToolbarAction({
  sharedId,
  variant = "default",
  className,
  ...props
}: SelectionToolbarActionProps) {
  const { reduce } = useToolbar("SelectionToolbarAction");
  const button = (
    <button
      type="button"
      {...props}
      className={cn(
        buttonClass,
        variant === "destructive" && "text-destructive",
        className,
      )}
    />
  );
  if (!sharedId || reduce) return button;
  return (
    <motion.span
      layoutId={sharedId}
      transition={motionTransition.spatial}
      className="inline-flex"
    >
      {button}
    </motion.span>
  );
}

export default SelectionToolbar;
