"use client";

import { Combobox } from "@base-ui/react/combobox";
import { Menu } from "@base-ui/react/menu";
import { AnimatePresence, motion } from "motion/react";
import { type KeyboardEvent, useMemo, useRef, useState } from "react";

import { motionTransition } from "@/lib/sona-motion";
import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/sona-utils";

export interface SearchTokenOption {
  /** Stable value reported in the token. */
  value: string;
  /** Text shown in suggestions and in the token. */
  label: string;
}

export interface SearchTokenField {
  /** Stable id reported in the token. */
  id: string;
  /** Name of the filter, such as "Status". */
  label: string;
  /** The values this filter accepts. */
  options: SearchTokenOption[];
}

export interface SearchToken {
  /** Id of the field this token filters by. */
  field: string;
  /** Value of the chosen option. */
  value: string;
}

export interface SearchTokensProps {
  /** The filters people can add. Each can be used once. */
  fields: SearchTokenField[];
  /** The active filters, in order. */
  tokens: SearchToken[];
  /** Called when a token is added, edited or removed. */
  onTokensChange: (tokens: SearchToken[]) => void;
  /** The free text next to the tokens. */
  query: string;
  /** Called when the free text changes. */
  onQueryChange: (query: string) => void;
  /**
   * Placeholder and accessible name of the field.
   * @default "Search"
   */
  placeholder?: string;
  /**
   * Most suggestions shown at once.
   * @default 8
   */
  maxSuggestions?: number;
  /**
   * Whether the field ignores user interaction.
   * @default false
   */
  disabled?: boolean;
  /** Additional classes for the field. */
  className?: string;
}

type Suggestion = {
  field: string;
  value: string;
  fieldLabel: string;
  label: string;
};

const popupClass = cn(
  "max-h-(--available-height) min-w-44 origin-(--transform-origin) overflow-y-auto rounded-xl border border-border/60 bg-popover p-1 text-popover-foreground shadow-lg outline-none",
  "transition-[opacity,transform] duration-[var(--sona-duration-enter,180ms)] ease-[var(--ease-sona-enter,cubic-bezier(0.23,1,0.32,1))]",
  "data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:data-starting-style:scale-95 motion-safe:data-ending-style:scale-95 motion-reduce:transition-none",
);
const itemClass = cn(
  "flex min-h-9 cursor-pointer select-none items-center gap-2 rounded-lg px-2.5 py-2 text-sm outline-none pointer-coarse:min-h-11",
  "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
);

/**
 * A search field that turns structured choices into tokens. Tokens stay
 * editable in place, and editing one never touches the typed text.
 */
export function SearchTokens({
  fields,
  tokens,
  onTokensChange,
  query,
  onQueryChange,
  placeholder = "Search",
  maxSuggestions = 8,
  disabled = false,
  className,
}: SearchTokensProps) {
  const reduce = useReducedMotion();
  const field = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  const suggestions = useMemo<Suggestion[]>(() => {
    const words = query
      .toLowerCase()
      .split(/[\s:]+/)
      .filter(Boolean);
    return fields
      .filter(({ id }) => !tokens.some((token) => token.field === id))
      .flatMap(({ id, label, options }) =>
        options.map((option) => ({
          field: id,
          value: option.value,
          fieldLabel: label,
          label: option.label,
        })),
      )
      .filter((item) => {
        const text = `${item.fieldLabel} ${item.label}`.toLowerCase();
        return words.every((word) => text.includes(word));
      })
      .slice(0, maxSuggestions);
  }, [fields, tokens, query, maxSuggestions]);

  const describe = (token: SearchToken) => {
    const source = fields.find(({ id }) => id === token.field);
    return {
      name: source?.label ?? token.field,
      text:
        source?.options.find(({ value }) => value === token.value)?.label ??
        token.value,
      options: source?.options ?? [],
    };
  };

  const triggers = () => [
    ...(field.current?.querySelectorAll<HTMLElement>(
      "[data-search-token]:not([inert] *)",
    ) ?? []),
  ];

  const remove = (index: number) => {
    const token = tokens[index];
    if (!token) return;
    const { name, text } = describe(token);
    const all = triggers();
    // Focus moves first, so it is never on the element that leaves.
    (all[index + 1] ?? all[index - 1] ?? input.current)?.focus();
    onTokensChange(tokens.filter((_, position) => position !== index));
    setMessage(`${name}: ${text} removed.`);
  };

  const onTokenKeyDown = (event: KeyboardEvent<HTMLElement>, index: number) => {
    const all = triggers();
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      all[index - 1]?.focus();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      (all[index + 1] ?? input.current)?.focus();
    } else if (event.key === "Backspace" || event.key === "Delete") {
      event.preventDefault();
      remove(index);
    }
  };

  return (
    <Combobox.Root
      items={suggestions}
      // Suggestions are already filtered, by field name as well as by value.
      filter={null}
      value={null}
      onValueChange={(item: Suggestion | null) => {
        if (!item) return;
        onTokensChange([...tokens, { field: item.field, value: item.value }]);
        // The text was typed to find this filter, so it is used up.
        onQueryChange("");
        setMessage(`${item.fieldLabel}: ${item.label} added.`);
      }}
      itemToStringLabel={(item: Suggestion) =>
        `${item.fieldLabel}: ${item.label}`
      }
      inputValue={query}
      onInputValueChange={(next, details) => {
        // Base UI also resets the text on close and on choice. Only typing
        // belongs to the consumer's query.
        if (details.reason === "input-change") onQueryChange(next);
      }}
      disabled={disabled}
    >
      <div
        ref={field}
        data-slot="search-tokens"
        data-disabled={disabled || undefined}
        onPointerDown={(event) => {
          if (event.target !== event.currentTarget) return;
          event.preventDefault();
          input.current?.focus();
        }}
        className={cn(
          "flex min-h-11 w-full flex-wrap items-center gap-1.5 rounded-xl border border-border bg-background px-2 py-1.5 text-foreground",
          "cursor-text focus-within:ring-2 focus-within:ring-ring data-disabled:pointer-events-none data-disabled:opacity-50",
          className,
        )}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {tokens.map((token, index) => {
            const { name, text, options } = describe(token);
            return (
              <motion.span
                key={token.field}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  reduce
                    ? { opacity: 0, transition: motionTransition.instant }
                    : { opacity: 0, scale: 0.9 }
                }
                transition={
                  reduce ? motionTransition.instant : motionTransition.spatial
                }
                style={{ borderRadius: 8 }}
                className="flex h-7 max-w-full items-center bg-secondary text-secondary-foreground text-sm pointer-coarse:h-9"
              >
                <Menu.Root>
                  <Menu.Trigger
                    data-search-token=""
                    disabled={disabled}
                    aria-label={`${name}: ${text}. Edit filter`}
                    onKeyDown={(event) => onTokenKeyDown(event, index)}
                    className={cn(
                      "flex h-full min-w-0 items-center gap-1 rounded-l-lg pr-1 pl-2",
                      "hover:cursor-pointer hover:bg-foreground/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    )}
                  >
                    <span className="text-muted-foreground">{name}</span>
                    <span className="truncate font-medium">{text}</span>
                  </Menu.Trigger>
                  <Menu.Portal>
                    <Menu.Positioner
                      align="start"
                      sideOffset={6}
                      className="z-50"
                    >
                      <Menu.Popup className={popupClass}>
                        <Menu.RadioGroup
                          aria-label={name}
                          value={token.value}
                          onValueChange={(value: string) => {
                            onTokensChange(
                              tokens.map((item, position) =>
                                position === index ? { ...item, value } : item,
                              ),
                            );
                          }}
                        >
                          {options.map((option) => (
                            <Menu.RadioItem
                              key={option.value}
                              value={option.value}
                              closeOnClick
                              className={cn(itemClass, "justify-between")}
                            >
                              {option.label}
                              <Menu.RadioItemIndicator className="text-primary">
                                <Glyph path="M20 6 9 17l-5-5" />
                              </Menu.RadioItemIndicator>
                            </Menu.RadioItem>
                          ))}
                        </Menu.RadioGroup>
                      </Menu.Popup>
                    </Menu.Positioner>
                  </Menu.Portal>
                </Menu.Root>
                <button
                  type="button"
                  disabled={disabled}
                  // Delete on the token does the same, so Tab skips this one.
                  tabIndex={-1}
                  aria-label={`Remove ${name}: ${text}`}
                  onClick={() => remove(index)}
                  className="grid h-full w-6 shrink-0 place-items-center rounded-r-lg text-muted-foreground hover:cursor-pointer hover:bg-foreground/8 hover:text-foreground pointer-coarse:w-9"
                >
                  <Glyph path="M6 6l12 12M18 6 6 18" small />
                </button>
              </motion.span>
            );
          })}
        </AnimatePresence>
        <Combobox.Input
          ref={input}
          aria-label={placeholder}
          placeholder={tokens.length === 0 ? placeholder : undefined}
          onKeyDown={(event) => {
            const target = event.currentTarget;
            const atStart =
              target.selectionStart === 0 && target.selectionEnd === 0;
            if (!atStart || tokens.length === 0) return;
            // The first Backspace selects the last token; the next removes it.
            if (event.key === "Backspace" || event.key === "ArrowLeft") {
              event.preventDefault();
              triggers().at(-1)?.focus();
            }
          }}
          className="h-7 min-w-24 flex-1 bg-transparent px-1 text-base outline-none placeholder:text-muted-foreground sm:text-sm"
        />
      </div>
      <Combobox.Portal>
        <Combobox.Positioner
          anchor={field}
          align="start"
          sideOffset={6}
          className="z-50"
        >
          <Combobox.Popup
            className={cn(popupClass, "w-(--anchor-width) data-empty:hidden")}
          >
            <Combobox.List>
              {(item: Suggestion) => (
                <Combobox.Item
                  key={`${item.field}:${item.value}`}
                  value={item}
                  className={itemClass}
                >
                  <span className="text-muted-foreground">
                    {item.fieldLabel}
                  </span>
                  <span className="truncate font-medium">{item.label}</span>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
      <span role="status" className="sr-only">
        {message}
      </span>
    </Combobox.Root>
  );
}

function Glyph({ path, small = false }: { path: string; small?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={small ? "size-3.5" : "size-4"}
    >
      <path d={path} />
    </svg>
  );
}

export default SearchTokens;
