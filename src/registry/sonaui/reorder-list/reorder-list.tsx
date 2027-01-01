"use client";

import { type DragControls, Reorder, useDragControls } from "motion/react";
import {
  type ButtonHTMLAttributes,
  createContext,
  type ReactNode,
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { motionTransition } from "@/lib/sona-motion";
import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/sona-utils";

export interface ReorderListProps {
  /** Item ids in their current order. The consumer owns this state. */
  values: string[];
  /** Called with the new order while an item is moving. */
  onValuesChange: (values: string[]) => void;
  /**
   * Called once when an item is dropped in a new place. Save the order here
   * instead of on every movement.
   */
  onCommit?: (values: string[]) => void;
  /** Accessible name of the list. */
  "aria-label"?: string;
  /** One `ReorderListItem` per value, rendered in the order of `values`. */
  children: ReactNode;
  /** Additional classes for the list. */
  className?: string;
}

type ListContextValue = {
  values: string[];
  lifted: string | null;
  instructionsId: string;
  begin: () => void;
  commit: () => void;
  lift: (value: string, label: string) => void;
  move: (value: string, label: string, to: number) => void;
  drop: (label: string) => void;
  cancel: (label: string) => void;
};

type ItemContextValue = {
  value: string;
  label: string;
  disabled: boolean;
  controls: DragControls;
};

const ListContext = createContext<ListContextValue | null>(null);
const ItemContext = createContext<ItemContextValue | null>(null);

function useList(component: string) {
  const context = useContext(ListContext);
  if (!context)
    throw new Error(`${component} must be used within ReorderList.`);
  return context;
}

const sameOrder = (a: string[], b: string[]) =>
  a.length === b.length && a.every((value, index) => value === b[index]);

/**
 * A vertical list whose items can be dragged, or moved with the keyboard, into
 * a new order. Neighbours make room as the item passes them.
 */
export function ReorderList({
  values,
  onValuesChange,
  onCommit,
  children,
  className,
  ...props
}: ReorderListProps) {
  const instructionsId = useId();
  const [lifted, setLifted] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const latest = useRef(values);
  const origin = useRef(values);

  useLayoutEffect(() => {
    latest.current = values;
  }, [values]);

  const change = (next: string[]) => {
    latest.current = next;
    onValuesChange(next);
  };
  const place = (value: string) =>
    `position ${latest.current.indexOf(value) + 1} of ${latest.current.length}`;
  const begin = () => {
    origin.current = latest.current;
  };
  const commit = () => {
    if (!sameOrder(origin.current, latest.current)) onCommit?.(latest.current);
    origin.current = latest.current;
  };

  return (
    <ListContext.Provider
      value={{
        values,
        lifted,
        instructionsId,
        begin,
        commit,
        lift(value, label) {
          begin();
          setLifted(value);
          setMessage(`${label} lifted, ${place(value)}.`);
        },
        move(value, label, to) {
          const from = latest.current.indexOf(value);
          const target = Math.min(latest.current.length - 1, Math.max(0, to));
          if (from < 0 || target === from) return;
          const next = [...latest.current];
          next.splice(from, 1);
          next.splice(target, 0, value);
          change(next);
          setMessage(`${label}, ${place(value)}.`);
        },
        drop(label) {
          if (lifted === null) return;
          setMessage(`${label} dropped, ${place(lifted)}.`);
          setLifted(null);
          commit();
        },
        cancel(label) {
          if (lifted === null) return;
          if (!sameOrder(origin.current, latest.current))
            change(origin.current);
          setLifted(null);
          setMessage(`Move cancelled. ${label} returned.`);
        },
      }}
    >
      <Reorder.Group
        as="ul"
        axis="y"
        values={values}
        onReorder={change}
        data-slot="reorder-list"
        className={cn("relative flex flex-col gap-2", className)}
        {...props}
      >
        {children}
      </Reorder.Group>
      <span id={instructionsId} className="sr-only">
        Press Space to lift, the arrow keys to move, Space to drop, or Escape to
        cancel.
      </span>
      <span aria-live="assertive" className="sr-only">
        {message}
      </span>
    </ListContext.Provider>
  );
}

export interface ReorderListItemProps {
  /** The id of this item in the list's `values`. */
  value: string;
  /** Short name used in the handle's label and in announcements. */
  label: string;
  /**
   * Prevents this item from being picked up. Others can still move past it.
   * @default false
   */
  disabled?: boolean;
  /** Item content, including a `ReorderListHandle`. */
  children: ReactNode;
  /** Additional classes for the item surface. */
  className?: string;
}

/** One movable row. It must contain a `ReorderListHandle`. */
export function ReorderListItem({
  value,
  label,
  disabled = false,
  children,
  className,
}: ReorderListItemProps) {
  const list = useList("ReorderListItem");
  const controls = useDragControls();
  const reduce = useReducedMotion();
  const [dragging, setDragging] = useState(false);
  const raised = dragging || list.lifted === value;

  return (
    <ItemContext.Provider value={{ value, label, disabled, controls }}>
      <Reorder.Item
        as="li"
        value={value}
        // Only the handle starts a drag, so the row still scrolls and selects.
        dragListener={false}
        dragControls={controls}
        dragElastic={0.08}
        dragMomentum={false}
        onDragStart={() => {
          list.begin();
          setDragging(true);
        }}
        onDragEnd={() => {
          setDragging(false);
          list.commit();
        }}
        transition={
          reduce ? motionTransition.instant : motionTransition.spatial
        }
        data-slot="reorder-list-item"
        data-raised={raised || undefined}
        className={cn(
          "relative flex min-h-12 items-center gap-2 rounded-xl border border-border bg-card px-2 text-card-foreground text-sm",
          "transition-[box-shadow,border-color] duration-[var(--sona-duration-enter,180ms)] motion-reduce:transition-none",
          "data-raised:z-10 data-raised:border-border data-raised:shadow-lg",
          className,
        )}
      >
        {children}
      </Reorder.Item>
    </ItemContext.Provider>
  );
}

/**
 * The grip that moves its item. Drag it, or press Space and use the arrow
 * keys.
 */
export function ReorderListHandle({
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  const list = useList("ReorderListHandle");
  const item = useContext(ItemContext);
  if (!item)
    throw new Error("ReorderListHandle must be used within ReorderListItem.");
  const { value, label, disabled, controls } = item;
  const lifted = list.lifted === value;
  const index = list.values.indexOf(value);

  return (
    <button
      type="button"
      aria-label={`Reorder ${label}`}
      aria-describedby={list.instructionsId}
      aria-pressed={lifted}
      disabled={disabled}
      data-slot="reorder-list-handle"
      {...props}
      onPointerDown={(event) => {
        props.onPointerDown?.(event);
        if (event.defaultPrevented || event.button !== 0) return;
        if (lifted) list.drop(label);
        controls.start(event);
      }}
      onKeyDown={(event) => {
        props.onKeyDown?.(event);
        if (event.defaultPrevented) return;
        const { key } = event;
        if (key === " " || key === "Enter") {
          event.preventDefault();
          if (event.repeat) return;
          if (lifted) list.drop(label);
          else list.lift(value, label);
          return;
        }
        if (!lifted) return;
        const target = {
          ArrowUp: index - 1,
          ArrowDown: index + 1,
          Home: 0,
          End: list.values.length - 1,
        }[key];
        if (target !== undefined) {
          event.preventDefault();
          list.move(value, label, target);
        } else if (key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          list.cancel(label);
        }
      }}
      onBlur={(event) => {
        props.onBlur?.(event);
        // Leaving the handle keeps the item where it is.
        if (lifted) list.drop(label);
      }}
      className={cn(
        "grid size-8 shrink-0 touch-none place-items-center rounded-lg text-muted-foreground pointer-coarse:size-11",
        "hover:cursor-grab hover:bg-accent hover:text-foreground active:cursor-grabbing",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "aria-pressed:bg-accent aria-pressed:text-foreground disabled:pointer-events-none disabled:opacity-40",
        className,
      )}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-4"
        >
          <path d="M9 4.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm6 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm-6 6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm6 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm-6 6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm6 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z" />
        </svg>
      )}
    </button>
  );
}

export default ReorderList;
