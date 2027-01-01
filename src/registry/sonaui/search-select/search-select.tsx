"use client";

import { Combobox } from "@base-ui/react/combobox";
import { Drawer } from "@base-ui/react/drawer";
import { LayoutGroup, motion } from "motion/react";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useId,
  useState,
  useSyncExternalStore,
} from "react";
import { motionTransition } from "@/lib/sona-motion";
import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/sona-utils";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SearchSelectItem {
  /** Stable value reported to `onValueChange`. */
  value: string;
  /** Text shown in the trigger and the list, and matched by the search field. */
  label: string;
  /**
   * Whether the item can be chosen.
   * @default false
   */
  disabled?: boolean;
}

export interface SearchSelectProps {
  /** The choices. The consumer owns loading, ordering and persistence. */
  items: SearchSelectItem[];
  /** Controlled selected value. Use an empty string for no selection. */
  value?: string;
  /**
   * Initial selected value for uncontrolled usage.
   * @default ""
   */
  defaultValue?: string;
  /** Called with the chosen item's value. */
  onValueChange?: (value: string) => void;
  /** Controlled open state. */
  open?: boolean;
  /**
   * Initial open state for uncontrolled usage.
   * @default false
   */
  defaultOpen?: boolean;
  /** Called when the panel opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /**
   * Whether the select ignores user interaction.
   * @default false
   */
  disabled?: boolean;
  /** Name submitted with a form. */
  name?: string;
  /**
   * Whether a value must be chosen before a form can submit.
   * @default false
   */
  required?: boolean;
  /**
   * Below this viewport width in px the panel opens as a bottom sheet you can swipe down to dismiss. Use 0 to always use a popover.
   * @default 640
   */
  sheetBreakpoint?: number;
  /** Compose a `SearchSelectTrigger` and a `SearchSelectContent`. */
  children: ReactNode;
}

export interface SearchSelectTriggerProps
  extends Omit<Combobox.Trigger.Props, "className" | "children"> {
  /**
   * Shown when nothing is chosen.
   * @default "Select"
   */
  placeholder?: string;
  className?: string;
  /** Replaces the default label and chevron. */
  children?: ReactNode;
}

export interface SearchSelectContentProps {
  className?: string;
  /**
   * Side of the trigger the panel opens on.
   * @default "bottom"
   */
  side?: "bottom" | "top";
  /**
   * Alignment along that side.
   * @default "start"
   */
  align?: "start" | "center" | "end";
  /**
   * Gap between the trigger and the panel in px.
   * @default 6
   */
  sideOffset?: number;
  /**
   * `"trigger"` makes the panel as wide as the trigger; `"auto"` sizes it to its content.
   * Override either with `className`, for example `w-80`.
   * @default "trigger"
   */
  width?: "trigger" | "auto";
  /**
   * Placeholder of the search field.
   * @default "Search"
   */
  searchPlaceholder?: string;
  /**
   * Text shown when nothing matches the search.
   * @default "No matches."
   */
  emptyText?: string;
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface SearchSelectContextValue {
  selected: SearchSelectItem | null;
  /** Value of the item the keyboard or pointer is on. */
  highlighted: string | null;
  /** Scopes the shared highlight to this select. */
  layoutId: string;
  /** True when the panel is a bottom sheet instead of a popover. */
  sheet: boolean;
  disabled: boolean;
}

const SearchSelectContext = createContext<SearchSelectContextValue | null>(
  null,
);

function useSearchSelect() {
  const ctx = useContext(SearchSelectContext);
  if (!ctx)
    throw new Error(
      "SearchSelect subcomponents must be used within <SearchSelect>",
    );
  return ctx;
}

// ─── Root ─────────────────────────────────────────────────────────────────────

/** True below `breakpoint` px. Always false on the server and when `breakpoint` is 0. */
function useBelow(breakpoint: number) {
  const query = `(max-width: ${breakpoint - 1}px)`;
  const subscribe = useCallback(
    (notify: () => void) => {
      if (breakpoint <= 0) return () => {};
      const list = window.matchMedia(query);
      list.addEventListener("change", notify);
      return () => list.removeEventListener("change", notify);
    },
    [breakpoint, query],
  );
  return useSyncExternalStore(
    subscribe,
    () => breakpoint > 0 && window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * Root of a single-choice select with a search field in its panel.
 * Wrap `SearchSelectTrigger` and `SearchSelectContent` inside this.
 */
export function SearchSelect({
  items,
  value,
  defaultValue = "",
  onValueChange,
  open,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  name,
  required = false,
  sheetBreakpoint = 640,
  children,
}: SearchSelectProps) {
  const layoutId = useId();
  const sheet = useBelow(sheetBreakpoint);
  const [inner, setInner] = useState(defaultValue);
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const current = value ?? inner;
  const selected = items.find((item) => item.value === current) ?? null;
  const isOpen = open ?? innerOpen;

  const changeOpen = (next: boolean) => {
    if (open === undefined) setInnerOpen(next);
    // every opening starts with an empty search
    if (next) setQuery("");
    else setHighlighted(null);
    onOpenChange?.(next);
  };

  const combobox = (
    <Combobox.Root
      items={items}
      value={selected}
      onValueChange={(item: SearchSelectItem | null) => {
        const next = item?.value ?? "";
        if (value === undefined) setInner(next);
        onValueChange?.(next);
        // the sheet is an inline list inside a drawer, so the drawer closes it
        if (sheet) changeOpen(false);
      }}
      isItemEqualToValue={(a: SearchSelectItem, b: SearchSelectItem) =>
        a.value === b.value
      }
      itemToStringLabel={(item: SearchSelectItem) => item.label}
      // Base UI's inline + dialog setup: the combobox renders its list in place
      // and the drawer owns the open state.
      inline={sheet}
      open={isOpen}
      onOpenChange={sheet ? undefined : changeOpen}
      inputValue={query}
      onInputValueChange={(next, details) => {
        // choosing an item also reports its label; only typing belongs in the search field
        if (
          details.reason === "input-change" ||
          details.reason === "input-clear"
        )
          setQuery(next);
      }}
      onItemHighlighted={(item: SearchSelectItem | undefined) =>
        setHighlighted(item?.value ?? null)
      }
      autoHighlight
      disabled={disabled}
      name={name}
      required={required}
    >
      {children}
    </Combobox.Root>
  );

  return (
    <SearchSelectContext.Provider
      value={{ selected, highlighted, layoutId, sheet, disabled }}
    >
      <LayoutGroup id={layoutId}>
        {sheet ? (
          <Drawer.Root
            open={isOpen}
            onOpenChange={changeOpen}
            swipeDirection="down"
          >
            {combobox}
          </Drawer.Root>
        ) : (
          combobox
        )}
      </LayoutGroup>
    </SearchSelectContext.Provider>
  );
}

// ─── Trigger ──────────────────────────────────────────────────────────────────

/** The button that opens the panel. Shows the chosen label, or the placeholder. */
export function SearchSelectTrigger({
  placeholder = "Select",
  className,
  children,
  ...props
}: SearchSelectTriggerProps) {
  const { selected, sheet, disabled } = useSearchSelect();
  const shared = {
    // A combobox does not take its name from its content, so fall back to the
    // placeholder when the caller gives neither aria-label nor aria-labelledby.
    "aria-label":
      props["aria-label"] ??
      (props["aria-labelledby"] ? undefined : placeholder),
    className: cn(
      "group flex h-10 w-full items-center justify-between gap-2 rounded-lg",
      "border border-border/60 bg-secondary px-3 text-left text-sm text-secondary-foreground",
      "hover:cursor-pointer hover:bg-accent",
      "transition-colors duration-[var(--sona-duration-exit,120ms)]",
      "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
      "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
      className,
    ),
  };
  const contents = children ?? (
    <>
      <span className={cn("truncate", !selected && "text-muted-foreground")}>
        {selected?.label ?? placeholder}
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn(
          "size-4 shrink-0 text-muted-foreground",
          "transition-transform duration-[var(--sona-duration-enter,180ms)] ease-[var(--ease-sona-enter,cubic-bezier(0.23,1,0.32,1))]",
          "group-aria-expanded:rotate-180 motion-reduce:transition-none",
        )}
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </>
  );

  // In sheet mode the drawer owns the open state, so the trigger is the drawer's.
  if (sheet)
    return (
      <Drawer.Trigger
        {...(props as Drawer.Trigger.Props)}
        role="combobox"
        disabled={disabled || props.disabled}
        {...shared}
      >
        {contents}
      </Drawer.Trigger>
    );

  return (
    <Combobox.Trigger {...props} {...shared}>
      {contents}
    </Combobox.Trigger>
  );
}

// ─── Content ──────────────────────────────────────────────────────────────────

function SearchField({ placeholder }: { placeholder: string }) {
  return (
    <div className="flex h-11 shrink-0 items-center gap-2 border-b border-border/60 px-3 text-muted-foreground">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4 shrink-0"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <Combobox.Input
        placeholder={placeholder}
        aria-label={placeholder}
        className="min-w-0 flex-1 bg-transparent text-base text-popover-foreground outline-none placeholder:text-muted-foreground sm:text-sm"
      />
    </div>
  );
}

function OptionList({
  emptyText,
  className,
}: {
  emptyText: string;
  className?: string;
}) {
  return (
    <>
      <Combobox.Empty className="px-3 py-6 text-center text-sm text-muted-foreground empty:hidden">
        {emptyText}
      </Combobox.Empty>
      <Combobox.List
        className={cn(
          "min-h-0 flex-1 overflow-y-auto overscroll-contain p-1 empty:p-0",
          className,
        )}
      >
        {(item: SearchSelectItem) => (
          <SearchSelectOption key={item.value} item={item} />
        )}
      </Combobox.List>
    </>
  );
}

/**
 * The panel: a search field above the filtered list. It opens from the trigger at the trigger's width,
 * or as a bottom sheet you can swipe down on narrow screens. Remaining items glide up as the search narrows the list.
 */
export function SearchSelectContent({
  className,
  side = "bottom",
  align = "start",
  sideOffset = 6,
  width = "trigger",
  searchPlaceholder = "Search",
  emptyText = "No matches.",
}: SearchSelectContentProps) {
  const reduce = useReducedMotion();
  const { sheet } = useSearchSelect();

  if (sheet) {
    return (
      <Drawer.VirtualKeyboardProvider>
        <Drawer.Portal>
          <Drawer.Backdrop
            className={cn(
              "fixed inset-0 z-50 min-h-dvh bg-foreground/20",
              "opacity-[calc(1-var(--drawer-swipe-progress,0))] transition-opacity",
              "data-swiping:duration-0 data-starting-style:opacity-0 data-ending-style:opacity-0",
              "data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*400ms)]",
              "supports-[-webkit-touch-callout:none]:absolute",
              reduce
                ? "duration-0"
                : "duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
            )}
          />
          <Drawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center touch-none">
            <Drawer.Popup
              className={cn(
                "flex max-h-[75dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-b-0 border-border/60",
                "bg-popover text-popover-foreground shadow-lg outline-none touch-none",
                "pb-[env(safe-area-inset-bottom)]",
                "[transform:translateY(var(--drawer-swipe-movement-y,0px))] transition-transform",
                "data-swiping:select-none",
                "data-starting-style:[transform:translateY(calc(100%+2px))] data-ending-style:[transform:translateY(calc(100%+2px))]",
                "data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*400ms)]",
                reduce
                  ? "duration-0"
                  : "duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
                className,
              )}
            >
              {/* the whole popup swipes; the bar shows where to grab */}
              <div className="flex h-5 shrink-0 cursor-grab items-end justify-center active:cursor-grabbing">
                <span
                  aria-hidden="true"
                  className="h-1 w-9 rounded-full bg-border"
                />
              </div>
              <Drawer.Title className="sr-only">
                {searchPlaceholder}
              </Drawer.Title>
              <SearchField placeholder={searchPlaceholder} />
              {/* the list scrolls on its own; Base UI only starts a swipe from its top edge */}
              <Drawer.Content className="flex min-h-0 flex-1 flex-col touch-auto">
                <OptionList emptyText={emptyText} className="touch-auto" />
              </Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.VirtualKeyboardProvider>
    );
  }

  return (
    <Combobox.Portal>
      <Combobox.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50"
      >
        <Combobox.Popup
          className={cn(
            "flex flex-col overflow-hidden border border-border/60 bg-popover text-popover-foreground shadow-lg",
            "transition-[opacity,transform] data-[ending-style]:opacity-0 starting:opacity-0",
            reduce
              ? "duration-0"
              : "duration-[var(--sona-duration-enter,180ms)] ease-[var(--ease-sona-enter,cubic-bezier(0.23,1,0.32,1))]",
            "max-h-(--available-height) rounded-xl origin-(--transform-origin)",
            width === "trigger" ? "w-(--anchor-width)" : "min-w-48",
            !reduce && "starting:scale-95 data-[ending-style]:scale-95",
            className,
          )}
        >
          <SearchField placeholder={searchPlaceholder} />
          <OptionList emptyText={emptyText} />
        </Combobox.Popup>
      </Combobox.Positioner>
    </Combobox.Portal>
  );
}

// ─── Item ─────────────────────────────────────────────────────────────────────

function SearchSelectOption({ item }: { item: SearchSelectItem }) {
  const { highlighted, layoutId } = useSearchSelect();
  const reduce = useReducedMotion();
  const active = highlighted === item.value;

  return (
    <Combobox.Item
      value={item}
      disabled={item.disabled}
      render={
        reduce ? undefined : (
          <motion.div layout="position" transition={motionTransition.spatial} />
        )
      }
      className={cn(
        "relative flex min-h-9 cursor-pointer select-none items-center justify-between gap-3",
        "rounded-lg px-2.5 py-2 text-sm outline-none pointer-coarse:min-h-11",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      )}
    >
      {active && (
        <motion.span
          aria-hidden="true"
          layoutId={reduce ? undefined : `${layoutId}-highlight`}
          className="absolute inset-0 rounded-lg bg-accent"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={
            reduce ? motionTransition.reduced : motionTransition.spatial
          }
        />
      )}
      <span className="relative z-10 truncate">{item.label}</span>
      <Combobox.ItemIndicator className="relative z-10 shrink-0 text-primary">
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
      </Combobox.ItemIndicator>
    </Combobox.Item>
  );
}
