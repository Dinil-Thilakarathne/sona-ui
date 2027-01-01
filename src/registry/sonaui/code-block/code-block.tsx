"use client";

import {
  SiJavascript,
  SiPython,
  SiTypescript,
} from "@icons-pack/react-simple-icons";
import { Check, Copy, Terminal } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { codeToHtml, type ShikiTransformer } from "shiki";
import { cn } from "@/lib/sona-utils";
import {
  AnimatedDropdown,
  AnimatedDropdownContent,
  AnimatedDropdownItem,
  AnimatedDropdownTrigger,
  AnimatedDropdownTriggerIndicator,
} from "../animated-dropdown/animated-dropdown";

export interface CodeBlockFile {
  /** Stable identifier for selecting this file. */
  id: string;
  /** Visible label used in the file selector. */
  label: string;
  /** Source code rendered when this file is active. */
  code: string;
  /** Language identifier used for syntax highlighting. */
  language?: string;
  /** Filename shown when this is the only file. */
  filename?: string;
  /** Shows a numbered gutter for this file. */
  showLineNumbers?: boolean;
  /** Lines to emphasize for this file. */
  highlightLines?: number[] | string;
  /** Styles added and removed lines for this file. */
  showDiff?: boolean;
  /** Lines to keep visually focused for this file. */
  focusLines?: number[] | string;
}

export interface CodeBlockProps {
  /** Source code to render when files is not provided. @default "" */
  code?: string;
  /** Optional files that add a header selector when more than one is provided. @default undefined */
  files?: CodeBlockFile[];
  /** Controlled active file identifier. @default undefined */
  value?: string;
  /** Initially active file identifier when uncontrolled. @default first file */
  defaultValue?: string;
  /** Called when the active file changes. @default undefined */
  onValueChange?: (value: string) => void;
  /** Language identifier used for syntax highlighting. @default "tsx" */
  language?: string;
  /** Optional filename shown in the header. @default undefined */
  filename?: string;
  /** Shows a numbered gutter. @default false */
  showLineNumbers?: boolean;
  /** Lines to emphasize, as numbers or a comma-separated range. @default undefined */
  highlightLines?: number[] | string;
  /** Removes leading diff markers and styles added or removed lines. @default false */
  showDiff?: boolean;
  /** Lines to keep visually focused. @default undefined */
  focusLines?: number[] | string;
  /** Additional classes for the code block. @default undefined */
  className?: string;
}

function parseLines(value: number[] | string | undefined) {
  if (!value) return new Set<number>();
  if (Array.isArray(value)) return new Set(value);
  const lines = new Set<number>();
  value.split(",").forEach((part) => {
    const [start, end] = part.split("-").map(Number);
    if (!Number.isFinite(start)) return;
    for (let line = start; line <= (Number.isFinite(end) ? end : start); line++)
      lines.add(line);
  });
  return lines;
}

function languageIcon(language: string) {
  const normalized = language.toLowerCase();
  if (["ts", "tsx", "typescript"].includes(normalized))
    return <SiTypescript className="size-4" />;
  if (["js", "jsx", "javascript"].includes(normalized))
    return <SiJavascript className="size-4" />;
  if (["py", "python"].includes(normalized))
    return <SiPython className="size-4" />;
  if (["bash", "sh", "shell"].includes(normalized))
    return <Terminal className="size-4" />;
  return null;
}

function createLineTransformers(
  code: string,
  options: Pick<CodeBlockProps, "highlightLines" | "focusLines" | "showDiff">,
): ShikiTransformer[] {
  const highlighted = parseLines(options.highlightLines);
  const focused = parseLines(options.focusLines);
  const originalLines = code.split("\n");
  return [
    {
      name: "code-block-lines",
      preprocess(source) {
        return options.showDiff
          ? source
              .split("\n")
              .map((line) => line.replace(/^[-+ ]/, ""))
              .join("\n")
          : source;
      },
      line(node, lineNumber) {
        node.properties["data-line-number"] = String(lineNumber);
        if (highlighted.has(lineNumber))
          node.properties["data-highlighted"] = "true";
        if (focused.has(lineNumber)) node.properties["data-focused"] = "true";
        if (options.showDiff) {
          const original = originalLines[lineNumber - 1] ?? "";
          if (original.startsWith("+")) node.properties["data-diff"] = "added";
          if (original.startsWith("-"))
            node.properties["data-diff"] = "removed";
        }
      },
    },
  ];
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function createPlainCodeHtml(
  code: string,
  options: Pick<CodeBlockProps, "highlightLines" | "focusLines" | "showDiff">,
) {
  const highlighted = parseLines(options.highlightLines);
  const focused = parseLines(options.focusLines);

  return code
    .split("\n")
    .map((line, index) => {
      const lineNumber = index + 1;
      const source = options.showDiff ? line.replace(/^[-+ ]/, "") : line;
      const attributes = [
        `data-line-number="${lineNumber}"`,
        highlighted.has(lineNumber) ? 'data-highlighted="true"' : "",
        focused.has(lineNumber) ? 'data-focused="true"' : "",
        options.showDiff && line.startsWith("+") ? 'data-diff="added"' : "",
        options.showDiff && line.startsWith("-") ? 'data-diff="removed"' : "",
      ]
        .filter(Boolean)
        .join(" ");

      return `<span class="line" ${attributes}>${escapeHtml(source) || " "}</span>`;
    })
    .join("\n");
}

export default function CodeBlock({
  code = "",
  files,
  value,
  defaultValue,
  onValueChange,
  language = "tsx",
  filename,
  showLineNumbers = false,
  highlightLines,
  showDiff = false,
  focusLines,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const copyResetTimeout = useRef<number | undefined>(undefined);
  const fileSelectorLabelId = useId();
  const selectedFile =
    files?.find((file) => file.id === (value ?? uncontrolledValue)) ??
    files?.[0];
  const hasFileSelector = (files?.length ?? 0) > 1;
  const activeCode = selectedFile?.code ?? code;
  const activeLanguage = selectedFile?.language ?? language;
  const activeFilename = selectedFile?.filename ?? filename;
  const activeShowLineNumbers =
    selectedFile?.showLineNumbers ?? showLineNumbers;
  const activeHighlightLines = selectedFile?.highlightLines ?? highlightLines;
  const activeShowDiff = selectedFile?.showDiff ?? showDiff;
  const activeFocusLines = selectedFile?.focusLines ?? focusLines;
  const lines = useMemo(() => activeCode.split("\n"), [activeCode]);
  const source = useMemo(() => {
    const source = activeShowDiff
      ? lines.map((line) => line.replace(/^[-+ ]/, "")).join("\n")
      : activeCode;
    return source;
  }, [activeCode, activeShowDiff, lines]);
  const [html, setHtml] = useState(() =>
    createPlainCodeHtml(activeCode, {
      highlightLines: activeHighlightLines,
      focusLines: activeFocusLines,
      showDiff: activeShowDiff,
    }),
  );

  useEffect(() => {
    let active = true;
    setHtml(
      createPlainCodeHtml(activeCode, {
        highlightLines: activeHighlightLines,
        focusLines: activeFocusLines,
        showDiff: activeShowDiff,
      }),
    );

    void codeToHtml(source, {
      lang: activeLanguage,
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: "light-dark()",
      transformers: createLineTransformers(activeCode, {
        highlightLines: activeHighlightLines,
        focusLines: activeFocusLines,
        showDiff: activeShowDiff,
      }),
    })
      .then((result) => {
        if (active) {
          setHtml(
            result
              .replace(/^<pre[^>]*><code[^>]*>/, "")
              .replace(/<\/code><\/pre>$/, ""),
          );
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, [
    activeCode,
    activeFocusLines,
    activeHighlightLines,
    activeLanguage,
    activeShowDiff,
    source,
  ]);

  useEffect(
    () => () => {
      if (copyResetTimeout.current)
        window.clearTimeout(copyResetTimeout.current);
    },
    [],
  );

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(
        activeShowDiff
          ? lines.map((line) => line.replace(/^[-+ ]/, "")).join("\n")
          : activeCode,
      );
      setCopied(true);
      if (copyResetTimeout.current) {
        window.clearTimeout(copyResetTimeout.current);
      }
      copyResetTimeout.current = window.setTimeout(
        () => setCopied(false),
        1400,
      );
    } catch {
      setCopied(false);
    }
  }

  function selectFile(nextValue: string) {
    if (value === undefined) setUncontrolledValue(nextValue);
    setCopied(false);
    onValueChange?.(nextValue);
  }

  return (
    <div
      className={cn(
        "group relative w-full max-w-full rounded-xl border border-border/60 bg-muted p-1 pt-0",
        className,
      )}
    >
      {(activeFilename || activeLanguage || hasFileSelector) && (
        <div className="flex h-11 items-center justify-between gap-3 px-3 text-xs text-muted-foreground">
          {hasFileSelector && selectedFile ? (
            <AnimatedDropdown modal={false}>
              <span id={fileSelectorLabelId} className="sr-only">
                Select source file
              </span>
              <AnimatedDropdownTrigger
                aria-labelledby={fileSelectorLabelId}
                className="h-7 max-w-48 bg-transparent px-1.5 py-1 text-xs text-foreground hover:bg-accent data-[popup-open]:bg-accent"
              >
                {languageIcon(activeLanguage)}
                <span className="truncate">{selectedFile.label}</span>
                <AnimatedDropdownTriggerIndicator className="size-3.5 text-muted-foreground" />
              </AnimatedDropdownTrigger>
              <AnimatedDropdownContent
                align="start"
                sideOffset={4}
                className="min-w-[var(--anchor-width)]"
              >
                {files?.map((file) => {
                  const isSelected = file.id === selectedFile.id;

                  return (
                    <AnimatedDropdownItem
                      key={file.id}
                      className={cn(isSelected && "bg-accent")}
                      onClick={() => selectFile(file.id)}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        {languageIcon(file.language ?? language)}
                        <span className="truncate">{file.label}</span>
                        {isSelected && (
                          <Check
                            aria-hidden="true"
                            className="ml-auto size-3.5 text-muted-foreground"
                          />
                        )}
                      </span>
                    </AnimatedDropdownItem>
                  );
                })}
              </AnimatedDropdownContent>
            </AnimatedDropdown>
          ) : (
            <span className="flex items-center gap-2">
              {languageIcon(activeLanguage)}
              {activeFilename ?? selectedFile?.label ?? activeLanguage}
            </span>
          )}
          <button
            type="button"
            onClick={copyCode}
            className="grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-150 ease-out hover:bg-accent hover:text-foreground hover:cursor-pointer motion-safe:active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            aria-label={copied ? "Code copied" : "Copy code"}
            title={copied ? "Copied" : "Copy code"}
          >
            {copied ? (
              <Check className="size-4" />
            ) : (
              <Copy className="size-4" />
            )}
          </button>
        </div>
      )}
      <div className="max-h-96 overflow-auto rounded-lg border border-border/60 bg-card">
        <div
          className={cn(
            "flex min-w-max py-3 text-[.8125rem] leading-6",
            activeFocusLines &&
              "[&_.line:not([data-focused])]:opacity-50 [&_.line:not([data-focused])]:blur-[1px]",
          )}
        >
          {activeShowLineNumbers && (
            <div className="mr-3 select-none border-border/50 border-r px-2 text-right text-muted-foreground tabular-nums">
              {lines.map((_, index) => {
                const lineNumber = index + 1;
                return <div key={lineNumber}>{lineNumber}</div>;
              })}
            </div>
          )}
          <div
            className="th-code-content block w-full whitespace-pre [&_.line]:inline-block [&_.line]:w-full [&_.line]:min-w-full [&_.th-line]:inline-block [&_.th-line]:w-full [&_.th-line]:min-w-full [&_.line]:px-3 [&_.line]:pr-8 [&_.line[data-highlighted=true]]:border-primary/50 [&_.line[data-highlighted=true]]:border-l-2 [&_.line[data-highlighted=true]]:bg-primary/10 [&_.line[data-highlighted=true]]:pl-[calc(0.75rem-2px)] [&_.line[data-diff=added]]:border-green-500/70 [&_.line[data-diff=added]]:border-l-2 [&_.line[data-diff=added]]:bg-green-500/10 [&_.line[data-diff=added]]:pl-[calc(0.75rem-2px)] [&_.line[data-diff=removed]]:border-red-500/70 [&_.line[data-diff=removed]]:border-l-2 [&_.line[data-diff=removed]]:bg-red-500/10 [&_.line[data-diff=removed]]:pl-[calc(0.75rem-2px)] [&_.line[data-focused=true]]:font-medium"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki emits escaped syntax markup and the plain fallback escapes raw code.
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>
    </div>
  );
}
