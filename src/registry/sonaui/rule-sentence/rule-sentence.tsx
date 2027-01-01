"use client";

import { Select } from "@base-ui/react/select";
import {
  Children,
  createContext,
  type HTMLAttributes,
  type ReactNode,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { motionEasing, motionTransition } from "@/lib/sona-motion";
import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/sona-utils";

export type RuleSentenceValue = Record<string, string | number>;

export interface RuleSentenceProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** The current value of every phrase, keyed by its `name`. */
  value: RuleSentenceValue;
  /** Called with the whole rule when one phrase changes. */
  onValueChange: (value: RuleSentenceValue) => void;
  /**
   * Prevents every phrase from being edited.
   * @default false
   */
  disabled?: boolean;
  /**
   * Plain text mixed with `RuleSentenceChoice` and `RuleSentenceNumber`. The
   * order of the children is the sentence, so each language can have its own.
   */
  children: ReactNode;
}

type RuleContextValue = {
  value: RuleSentenceValue;
  disabled: boolean;
  set: (name: string, next: string | number) => void;
  /** Id of the shared error line, and the phrase it belongs to. */
  errorId: string;
  error: { name: string; message: string } | null;
  setError: (error: { name: string; message: string } | null) => void;
  /** Animates the sentence from where it was to where it is now. */
  settle: () => void;
};

const RuleContext = createContext<RuleContextValue | null>(null);

function useRule(component: string) {
  const context = useContext(RuleContext);
  if (!context)
    throw new Error(`${component} must be used within RuleSentence.`);
  return context;
}

/** Where a word or phrase rests, measured from the start of the sentence. */
type Spot = { left: number; top: number; width: number; text: string };

const flowTiming = {
  duration: motionTransition.spatial.duration * 1000,
  easing: `cubic-bezier(${motionEasing.enter.join(",")})`,
};

const pixels = (value: string) => Number.parseFloat(value) || 0;

/**
 * Moves the sentence as one piece. A phrase that changes length resizes its
 * fill, and everything after it on the line slides by the same amount on the
 * same clock, so nothing overlaps. Anything that wraps to another line fades in
 * there once the words around it have moved.
 */
function useSentenceFlow() {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const spots = useRef(new Map<HTMLElement, Spot>());
  const height = useRef(0);
  const running = useRef<Animation[]>([]);

  const stop = useCallback(() => {
    for (const animation of running.current) animation.cancel();
    running.current = [];
  }, []);

  /** Resting positions, ignoring any movement still in progress. */
  const measure = useCallback(() => {
    const next = new Map<HTMLElement, Spot>();
    const node = root.current;
    if (!node) return next;
    const origin = node.getBoundingClientRect();
    for (const item of node.querySelectorAll<HTMLElement>("[data-rule-item]")) {
      const box = item.getBoundingClientRect();
      next.set(item, {
        left: box.left - origin.left - pixels(getComputedStyle(item).left),
        top: box.top - origin.top,
        width: box.width,
        text: item.textContent ?? "",
      });
    }
    return next;
  }, []);

  const settle = useCallback(() => {
    const node = root.current;
    if (!node) return;
    const before = spots.current;
    const after = measure();
    spots.current = after;

    const changed = [...after].some(([item, now]) => {
      const was = before.get(item);
      return (
        !was ||
        was.text !== now.text ||
        Math.abs(was.left - now.left) > 0.5 ||
        Math.abs(was.top - now.top) > 0.5 ||
        Math.abs(was.width - now.width) > 0.5
      );
    });
    if (before.size > 0 && !changed) return;

    const rtl = getComputedStyle(node).direction === "rtl";
    const animated =
      before.size > 0 && !reduce && typeof node.animate === "function";
    const fromHeight = running.current.length
      ? node.getBoundingClientRect().height
      : height.current;
    // Read what is on screen now, so a change mid-way continues from there.
    const moves = animated
      ? [...after].flatMap(([item, now]) => {
          const was = before.get(item);
          if (!was) return [];
          const fill = item.querySelector<HTMLElement>("[data-rule-fill]");
          const inset = fill
            ? pixels(getComputedStyle(fill).insetInlineEnd)
            : 0;
          return {
            item,
            fill,
            wrapped: Math.abs(was.top - now.top) > 4,
            retitled: was.text !== now.text,
            // Phrases are anchored at their start, which is the right in RTL.
            shift:
              was.left +
              (rtl ? was.width - now.width : 0) +
              pixels(getComputedStyle(item).left) -
              now.left,
            grow: now.width - was.width + inset,
          };
        })
      : [];

    stop();
    height.current = node.getBoundingClientRect().height;
    if (!animated) return;

    const play = (element: Element, frames: Keyframe[], timing = {}) =>
      running.current.push(
        element.animate(frames, { ...flowTiming, ...timing }),
      );

    for (const { item, fill, wrapped, retitled, shift, grow } of moves) {
      if (wrapped) {
        play(
          item,
          [{ opacity: 0 }, { opacity: 0, offset: 0.6 }, { opacity: 1 }],
          { easing: "linear" },
        );
        continue;
      }
      if (Math.abs(shift) > 0.5)
        play(item, [{ left: `${shift}px` }, { left: "0px" }]);
      if (!fill) continue;
      if (Math.abs(grow) > 0.5)
        play(fill, [
          { insetInlineEnd: `${grow}px` },
          { insetInlineEnd: "0px" },
        ]);
      const label = item.querySelector("[data-rule-label]");
      if (!label) continue;
      if (retitled) play(label, [{ opacity: 0 }, { opacity: 1 }]);
      if (grow > 0.5)
        play(label, [
          { clipPath: `inset(0 ${rtl ? 0 : grow}px 0 ${rtl ? grow : 0}px)` },
          { clipPath: "inset(0 0px 0 0px)" },
        ]);
    }
    if (Math.abs(fromHeight - height.current) > 0.5)
      play(node, [
        { height: `${fromHeight}px` },
        { height: `${height.current}px` },
      ]);
  }, [measure, reduce, stop]);

  // The words can change with any render, for example when the language does.
  useLayoutEffect(settle);

  useLayoutEffect(() => {
    const node = root.current;
    if (!node) return;
    let width = node.offsetWidth;
    const observer = new ResizeObserver(() => {
      if (node.offsetWidth === width) return;
      width = node.offsetWidth;
      // A resized page rewraps at once: start again from the new positions.
      stop();
      spots.current = measure();
      height.current = node.getBoundingClientRect().height;
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [measure, stop]);

  return { root, settle };
}

/** Marks each word so it can slide. The spans stay inline, so wrapping is unchanged. */
function splitWords(children: ReactNode) {
  return Children.map(children, (child) =>
    typeof child === "string" || typeof child === "number"
      ? String(child)
          .split(/(\s+)/)
          .map((part, index) =>
            part.trim() ? (
              // biome-ignore lint/suspicious/noArrayIndexKey: words have no identity beyond their place
              <span key={index} data-rule-item="" className="relative">
                {part}
              </span>
            ) : (
              part
            ),
          )
      : child,
  );
}

/** A rule that reads as a sentence, with phrases that open into editors. */
export function RuleSentence({
  value,
  onValueChange,
  disabled = false,
  children,
  className,
  ...props
}: RuleSentenceProps) {
  const errorId = useId();
  const [error, setError] = useState<RuleContextValue["error"]>(null);
  const { root, settle } = useSentenceFlow();
  return (
    <RuleContext.Provider
      value={{
        value,
        disabled,
        set: (name, next) => onValueChange({ ...value, [name]: next }),
        errorId,
        error,
        setError,
        settle,
      }}
    >
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset cannot flow as a sentence */}
      <div
        ref={root}
        role="group"
        aria-label="Rule"
        data-slot="rule-sentence"
        className={cn("text-foreground text-lg leading-10", className)}
        {...props}
      >
        {splitWords(children)}
        <p
          id={errorId}
          role="alert"
          className="text-destructive text-sm leading-5 empty:hidden"
        >
          {error?.message}
        </p>
      </div>
    </RuleContext.Provider>
  );
}

const phraseClass =
  "h-full max-w-full cursor-pointer whitespace-nowrap rounded-lg px-2 font-medium text-secondary-foreground outline-none disabled:cursor-not-allowed data-disabled:cursor-not-allowed";

/** The box of a phrase. Its fill is a separate layer, so it can change width without squashing the text. */
function Phrase({
  editing = false,
  invalid = false,
  children,
}: {
  editing?: boolean;
  invalid?: boolean;
  children: ReactNode;
}) {
  const { disabled } = useRule("RuleSentence");
  return (
    <span
      data-rule-item=""
      className={cn(
        "group/phrase relative isolate inline-flex h-8 max-w-full items-center align-middle leading-none pointer-coarse:h-10",
        disabled && "pointer-events-none opacity-60",
      )}
    >
      <span
        aria-hidden="true"
        data-rule-fill=""
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 rounded-lg border border-transparent",
          "transition-[background-color,border-color,box-shadow] duration-[var(--sona-duration-exit,120ms)] motion-reduce:transition-none",
          "group-has-focus-visible/phrase:ring-2 group-has-focus-visible/phrase:ring-ring",
          editing
            ? "border-ring bg-background"
            : "bg-secondary group-hover/phrase:bg-accent group-has-data-popup-open/phrase:bg-accent",
          invalid &&
            "border-destructive group-has-focus-visible/phrase:ring-destructive",
        )}
      />
      {children}
    </span>
  );
}

export interface RuleSentenceOption {
  /** Stable value stored in the rule. */
  value: string;
  /** Text shown in the sentence and in the list. */
  label: string;
}

export interface RuleSentenceChoiceProps {
  /** Key of this phrase in the rule's `value`. */
  name: string;
  /** What the phrase decides, for example "Condition". Read by screen readers. */
  label: string;
  /** The choices, phrased so that each one completes the sentence. */
  options: RuleSentenceOption[];
  /** Additional classes for the phrase. */
  className?: string;
}

/** A phrase picked from a short list. */
export function RuleSentenceChoice({
  name,
  label,
  options,
  className,
}: RuleSentenceChoiceProps) {
  const rule = useRule("RuleSentenceChoice");
  const current = String(rule.value[name] ?? "");
  const text = options.find((option) => option.value === current)?.label;

  return (
    <Phrase>
      <Select.Root
        items={options}
        value={current}
        disabled={rule.disabled}
        onValueChange={(next) => {
          if (next !== null) rule.set(name, next);
        }}
      >
        <Select.Trigger
          aria-label={`${label}: ${text ?? "not set"}`}
          className={cn(phraseClass, className)}
        >
          <span data-rule-label="" className="block">
            {text ?? "…"}
          </span>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner
            align="start"
            sideOffset={6}
            alignItemWithTrigger={false}
            className="z-50"
          >
            <Select.Popup
              className={cn(
                "max-h-(--available-height) min-w-[max(10rem,var(--anchor-width))] origin-(--transform-origin) overflow-y-auto rounded-xl border border-border/60 bg-popover p-1 text-popover-foreground text-sm shadow-lg outline-none",
                "transition-[opacity,transform] duration-[var(--sona-duration-enter,180ms)] ease-[var(--ease-sona-enter,cubic-bezier(0.23,1,0.32,1))] motion-reduce:transition-none",
                "data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-ending-style:scale-95",
              )}
            >
              {options.map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className="flex min-h-9 cursor-pointer select-none items-center justify-between gap-3 rounded-lg px-2.5 py-2 outline-none data-highlighted:bg-accent data-highlighted:text-accent-foreground pointer-coarse:min-h-11"
                >
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator className="text-primary">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </Phrase>
  );
}

export interface RuleSentenceNumberProps {
  /** Key of this phrase in the rule's `value`. */
  name: string;
  /** What the number means, for example "Threshold". Read by screen readers. */
  label: string;
  /** Smallest allowed number. */
  min?: number;
  /** Largest allowed number. */
  max?: number;
  /**
   * How the number reads in the sentence, for example `(n) => `${n} units``.
   * @default String
   */
  format?: (value: number) => string;
  /**
   * The message for a number outside the limits.
   * @default "Enter a number from {min} to {max}."
   */
  invalidMessage?: string;
  /** Additional classes for the phrase. */
  className?: string;
}

/**
 * A number edited in place. Enter or leaving the field keeps a valid number,
 * and Escape restores the previous one.
 */
export function RuleSentenceNumber({
  name,
  label,
  min,
  max,
  format = String,
  invalidMessage,
  className,
}: RuleSentenceNumberProps) {
  const rule = useRule("RuleSentenceNumber");
  const current = Number(rule.value[name] ?? 0);
  const [draft, setDraft] = useState<string | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const restingWidth = useRef(0);
  const editing = draft !== null;
  const invalid = rule.error?.name === name;

  useLayoutEffect(() => {
    if (editing || !restoreFocus.current) return;
    restoreFocus.current = false;
    button.current?.focus({ preventScroll: true });
  }, [editing]);

  // Typing only renders this phrase, so the sentence has to be told.
  const { settle } = rule;
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs when the draft changes the width
  useLayoutEffect(settle, [draft, settle]);

  const parse = (text: string) => {
    const next = Number(text);
    const valid =
      text.trim() !== "" &&
      Number.isFinite(next) &&
      (min === undefined || next >= min) &&
      (max === undefined || next <= max);
    return valid ? next : null;
  };
  const close = () => {
    setDraft(null);
    if (invalid) rule.setError(null);
  };
  const limits =
    min !== undefined && max !== undefined
      ? `Enter a number from ${min} to ${max}.`
      : min !== undefined
        ? `Enter ${min} or more.`
        : max !== undefined
          ? `Enter ${max} or less.`
          : "Enter a number.";

  return (
    <Phrase editing={editing} invalid={invalid}>
      {editing ? (
        <input
          // The field replaces the phrase that was just pressed.
          ref={(node) => {
            if (node && document.activeElement !== node) {
              node.focus({ preventScroll: true });
              node.select();
            }
          }}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          aria-label={label}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? rule.errorId : undefined}
          value={draft}
          // Never narrower than the phrase, so opening it moves nothing.
          style={{
            width: `${Math.max(2, draft.length) + 2}ch`,
            minWidth: restingWidth.current || undefined,
          }}
          onChange={(event) => {
            setDraft(event.target.value);
            if (invalid) rule.setError(null);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              const next = parse(draft);
              if (next === null) {
                rule.setError({ name, message: invalidMessage ?? limits });
                return;
              }
              restoreFocus.current = true;
              if (next !== current) rule.set(name, next);
              close();
            } else if (event.key === "Escape") {
              event.preventDefault();
              event.stopPropagation();
              restoreFocus.current = true;
              close();
            }
          }}
          onBlur={() => {
            // Leaving with something invalid keeps the rule as it was.
            const next = parse(draft);
            if (!restoreFocus.current && next !== null && next !== current)
              rule.set(name, next);
            close();
          }}
          className={cn(
            "h-full max-w-full rounded-lg bg-transparent px-2 text-center font-medium text-foreground tabular-nums outline-none",
            className,
          )}
        />
      ) : (
        <button
          ref={button}
          type="button"
          disabled={rule.disabled}
          aria-label={`${label}: ${format(current)}. Edit`}
          onClick={(event) => {
            restingWidth.current = event.currentTarget.offsetWidth;
            setDraft(String(current));
          }}
          className={cn(phraseClass, "tabular-nums", className)}
        >
          <span data-rule-label="" className="block">
            {format(current)}
          </span>
        </button>
      )}
    </Phrase>
  );
}

export default RuleSentence;
