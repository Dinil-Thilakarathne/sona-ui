"use client";

import { motion } from "motion/react";
import {
  createContext,
  type HTMLAttributes,
  type ReactNode,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { Collapse } from "@/lib/sona-collapse";
import { motionTransition } from "@/lib/sona-motion";
import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/sona-utils";

export type StepperStatus = "complete" | "active" | "upcoming" | "error";

type StepperContextValue = {
  value: number;
  setValue: (value: number) => void;
  orientation: "horizontal" | "vertical";
  layout: "split" | "stacked";
  rootRef: React.RefObject<HTMLDivElement | null>;
};

type StepperItemContextValue = {
  step: number;
  active: boolean;
  status: StepperStatus;
  id: string;
};

const StepperContext = createContext<StepperContextValue | null>(null);
const StepperItemContext = createContext<StepperItemContextValue | null>(null);

function useStepper(component: string) {
  const context = useContext(StepperContext);
  if (!context) throw new Error(`${component} must be used within Stepper.`);
  return context;
}

function useStepperItem(component: string) {
  const context = useContext(StepperItemContext);
  if (!context)
    throw new Error(`${component} must be used within StepperItem.`);
  return context;
}

export interface StepperProps extends HTMLAttributes<HTMLDivElement> {
  /** Step navigation and panels. */
  children: ReactNode;
  /** The active step in controlled mode. */
  value?: number;
  /** The initially active step in uncontrolled mode. @default 1 */
  defaultValue?: number;
  /** Called when a user selects a different step. */
  onValueChange?: (value: number) => void;
  /** The direction of the step navigation. @default "horizontal" */
  orientation?: "horizontal" | "vertical";
  /**
   * `split` shows a navigation list beside one panel. `stacked` puts each
   * step's trigger, summary and content together in one column, so a finished
   * step collapses into its summary as the next one opens. @default "split"
   */
  layout?: "split" | "stacked";
}

export function Stepper({
  children,
  value,
  defaultValue = 1,
  onValueChange,
  orientation = "horizontal",
  layout = "split",
  className,
  ...props
}: StepperProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const rootRef = useRef<HTMLDivElement>(null);
  const activeValue = value ?? uncontrolledValue;
  const setValue = (nextValue: number) => {
    if (value === undefined) setUncontrolledValue(nextValue);
    onValueChange?.(nextValue);
  };

  return (
    <StepperContext.Provider
      value={{ value: activeValue, setValue, orientation, layout, rootRef }}
    >
      <div
        ref={rootRef}
        data-orientation={orientation}
        data-layout={layout}
        className={cn(
          layout === "stacked"
            ? "flex flex-col"
            : "grid gap-6 data-[orientation=vertical]:md:grid-cols-[minmax(11rem,0.35fr)_minmax(0,1fr)]",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </StepperContext.Provider>
  );
}

export function StepperNav({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLElement>) {
  const { orientation } = useStepper("StepperNav");
  return (
    <nav
      aria-label="Steps"
      className={cn(
        "relative flex min-w-0 gap-2 data-[orientation=vertical]:flex-col data-[orientation=vertical]:before:absolute data-[orientation=vertical]:before:top-5 data-[orientation=vertical]:before:bottom-5 data-[orientation=vertical]:before:left-5 data-[orientation=vertical]:before:w-px data-[orientation=vertical]:before:bg-border",
        className,
      )}
      data-orientation={orientation}
      {...props}
    >
      {children}
    </nav>
  );
}

export interface StepperItemProps extends HTMLAttributes<HTMLDivElement> {
  /** The one-based value that identifies this step. */
  step: number;
  /**
   * Overrides the derived status. By default a step before the active one is
   * `complete`, the active one is `active`, and later ones are `upcoming`.
   * Use `error` to flag a step that needs attention.
   */
  status?: StepperStatus;
  /** Step trigger and optional separator. */
  children: ReactNode;
}

export function StepperItem({
  step,
  status: statusProp,
  children,
  className,
  ...props
}: StepperItemProps) {
  const { value, layout } = useStepper("StepperItem");
  const id = useId();
  const derived: StepperStatus =
    step < value ? "complete" : step === value ? "active" : "upcoming";
  const status = statusProp ?? derived;
  return (
    <StepperItemContext.Provider
      value={{ step, active: value === step, status, id }}
    >
      <div
        data-status={status}
        data-active={value === step || undefined}
        className={cn(
          "flex min-w-0",
          layout === "stacked" ? "flex-col items-stretch" : "items-center",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </StepperItemContext.Provider>
  );
}

const statusLabel: Partial<Record<StepperStatus, string>> = {
  complete: "completed",
  error: "has an error",
};

export function StepperTrigger({
  children,
  className,
  onClick,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { setValue } = useStepper("StepperTrigger");
  const { step, active, status } = useStepperItem("StepperTrigger");
  return (
    <button
      type="button"
      aria-current={active ? "step" : undefined}
      onClick={(event) => {
        setValue(step);
        onClick?.(event);
      }}
      className={cn(
        "group flex min-w-0 items-center gap-3 rounded-lg px-2 py-1.5 text-left text-sm text-muted-foreground transition-colors hover:text-foreground hover:cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active && "text-foreground",
        className,
      )}
      {...props}
    >
      {children}
      {statusLabel[status] ? (
        <span className="sr-only">, {statusLabel[status]}</span>
      ) : null}
    </button>
  );
}

function CheckMark() {
  const reduce = useReducedMotion();
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5"
      data-slot="stepper-check"
    >
      <motion.path
        d="M3 8.5l3.25 3.25L13 4.75"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={reduce ? { duration: 0 } : motionTransition.feedback}
      />
    </svg>
  );
}

export function StepperIndicator({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  const { active, status } = useStepperItem("StepperIndicator");
  return (
    <span
      data-status={status}
      className={cn(
        "grid size-6 shrink-0 place-items-center rounded-full border border-border bg-background font-mono text-[10px] text-muted-foreground transition-colors",
        "relative z-1",
        active && "border-primary bg-primary text-primary-foreground",
        status === "complete" &&
          "border-primary bg-primary text-primary-foreground",
        status === "error" &&
          "border-destructive bg-destructive/10 text-destructive",
        className,
      )}
      {...props}
    >
      {status === "complete" ? (
        <CheckMark />
      ) : status === "error" ? (
        <span aria-hidden="true">!</span>
      ) : (
        children
      )}
    </span>
  );
}

export function StepperTitle({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  const { id } = useStepperItem("StepperTitle");
  return (
    <span id={`${id}-label`} className={cn("truncate", className)} {...props}>
      {children}
    </span>
  );
}

/**
 * A connector between two steps. It fills as the step before it is completed.
 */
export function StepperSeparator({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const { orientation } = useStepper("StepperSeparator");
  const item = useContext(StepperItemContext);
  const vertical = orientation === "vertical";
  const filled = item?.status === "complete";
  return (
    <span
      aria-hidden="true"
      data-filled={filled || undefined}
      className={cn(
        "relative overflow-hidden bg-border",
        vertical ? "my-1 ml-5 min-h-4 w-px" : "mx-1 h-px min-w-4 flex-1",
        className,
      )}
    >
      <motion.span
        className={cn(
          "absolute inset-0 bg-primary",
          vertical ? "origin-top" : "origin-left",
        )}
        initial={false}
        animate={
          vertical ? { scaleY: filled ? 1 : 0 } : { scaleX: filled ? 1 : 0 }
        }
        transition={reduce ? { duration: 0 } : motionTransition.spatial}
      />
    </span>
  );
}

export function StepperPanel({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("min-w-0", className)} {...props}>
      {children}
    </div>
  );
}

export interface StepperContentProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * The step value associated with this panel. Optional inside a StepperItem,
   * where it defaults to that item's step.
   */
  value?: number;
  /** Always renders the content and keeps it visible, whichever step is active. @default false */
  forceMount?: boolean;
  /** Keeps inactive content mounted but hidden, without animation, so its state is preserved. @default false */
  keepMounted?: boolean;
  /** Content shown for this step. */
  children: ReactNode;
}

export function StepperContent({
  value,
  forceMount = false,
  keepMounted = false,
  children,
  className,
  ...props
}: StepperContentProps) {
  const { value: activeValue, rootRef } = useStepper("StepperContent");
  const item = useContext(StepperItemContext);
  const step = value ?? item?.step;
  const active = activeValue === step;
  const ref = useRef<HTMLDivElement>(null);
  const wasActive = useRef(active);

  // When a step is handed off from inside another step's content (a "Continue"
  // button) or from its own summary (an "Edit" button), keyboard focus would be
  // left on a collapsing element. Move it to the newly opened content. Focus
  // that is on a trigger stays put.
  useEffect(() => {
    const becameActive = active && !wasActive.current;
    wasActive.current = active;
    if (!becameActive) return;
    const focused = document.activeElement;
    if (
      focused instanceof HTMLElement &&
      rootRef.current?.contains(focused) &&
      focused.closest('[data-stepper-content], [data-slot="stepper-summary"]')
    ) {
      ref.current?.focus({ preventScroll: true });
    }
  }, [active, rootRef]);

  const body = (
    <div
      ref={ref}
      tabIndex={-1}
      data-stepper-content=""
      hidden={!active && !forceMount && keepMounted ? true : undefined}
      className={cn("min-w-0 outline-none", className)}
      {...props}
    >
      {children}
    </div>
  );

  if (forceMount || keepMounted) return body;
  return <Collapse open={active}>{body}</Collapse>;
}

export interface StepperSummaryProps extends HTMLAttributes<HTMLDivElement> {
  /** The collapsed form of a finished step. Shown while the step is complete. */
  children: ReactNode;
}

/**
 * A compact, readable summary of a completed step. Place it inside a
 * StepperItem; it opens when the step is complete and collapses when the step
 * is edited again.
 */
export function StepperSummary({
  children,
  className,
  ...props
}: StepperSummaryProps) {
  const { status } = useStepperItem("StepperSummary");
  return (
    <Collapse open={status === "complete"}>
      <div
        data-slot="stepper-summary"
        className={cn(
          "flex min-w-0 items-center justify-between gap-3 py-1 pl-2 text-sm text-muted-foreground",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </Collapse>
  );
}

/** An explicit control that returns to this step so it can be edited. */
export function StepperEdit({
  children = "Edit",
  className,
  onClick,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { setValue } = useStepper("StepperEdit");
  const { step } = useStepperItem("StepperEdit");
  return (
    <button
      type="button"
      onClick={(event) => {
        setValue(step);
        onClick?.(event);
      }}
      className={cn(
        "shrink-0 rounded-md px-2 py-1 text-foreground text-xs underline-offset-4 hover:underline hover:cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default Stepper;
