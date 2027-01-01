"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  type DragEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { motionTransition } from "@/lib/sona-motion";
import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/sona-utils";

export type UploadSurfaceStatus = "queued" | "uploading" | "done" | "error";

export interface UploadSurfaceFile {
  /** Stable id for this file. */
  id: string;
  /** File name shown in the row. */
  name: string;
  /** Size in bytes. */
  size: number;
  /** Where this file is in its upload. */
  status: UploadSurfaceStatus;
  /** Percentage from 0 to 100. Leave it out when progress is unknown. */
  progress?: number;
  /** What went wrong, shown in the row while `status` is `"error"`. */
  error?: string;
}

export type UploadSurfaceRejection = {
  file: File;
  reason: "type" | "size" | "count";
};

export interface UploadSurfaceProps {
  /** The files to show. The consumer owns uploading and this list. */
  files: UploadSurfaceFile[];
  /** Called with files that passed the checks, from the picker or a drop. */
  onAdd: (files: File[]) => void;
  /** Called when a file is removed or its upload is cancelled. */
  onRemove: (id: string) => void;
  /** Called when a failed file is retried. Leave it out to hide the button. */
  onRetry?: (id: string) => void;
  /** Called with files that did not pass `accept`, `maxSize` or `multiple`. */
  onReject?: (rejections: UploadSurfaceRejection[]) => void;
  /**
   * Accepted types, as in an input's `accept`: `"image/*,.pdf"`. Also applied
   * to dropped files, which browsers do not filter.
   */
  accept?: string;
  /** Largest accepted file in bytes. */
  maxSize?: number;
  /**
   * Whether more than one file can be added.
   * @default true
   */
  multiple?: boolean;
  /**
   * Prevents adding, removing and retrying.
   * @default false
   */
  disabled?: boolean;
  /**
   * Text of the empty surface.
   * @default "Drop files here, or choose files"
   */
  label?: ReactNode;
  /** A line under the label, such as the accepted types and size limit. */
  hint?: ReactNode;
  /**
   * Text of the compact row once files have been added.
   * @default "Add more files"
   */
  addMoreLabel?: ReactNode;
  /** Additional classes for the surface. */
  className?: string;
}

/** Whether a file matches an input-style `accept` list. */
function matchesAccept(file: File, accept: string | undefined) {
  const rules = (accept ?? "")
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean);
  if (rules.length === 0) return true;
  const type = file.type.toLowerCase();
  const name = file.name.toLowerCase();
  return rules.some((rule) => {
    if (rule === "*/*") return true;
    if (rule.startsWith(".")) return name.endsWith(rule);
    if (rule.endsWith("/*")) return type.startsWith(rule.slice(0, -1));
    return type === rule;
  });
}

function formatSize(bytes: number) {
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1000 && unit < units.length - 1) {
    value /= 1000;
    unit += 1;
  }
  return `${unit === 0 || value >= 10 ? Math.round(value) : value.toFixed(1)} ${units[unit]}`;
}

/**
 * One surface for choosing files and following their upload. The large drop
 * area shrinks to a slim row once files are added, and the list grows beneath.
 */
export function UploadSurface({
  files,
  onAdd,
  onRemove,
  onRetry,
  onReject,
  accept,
  maxSize,
  multiple = true,
  disabled = false,
  label = "Drop files here, or choose files",
  hint,
  addMoreLabel = "Add more files",
  className,
}: UploadSurfaceProps) {
  const reduce = useReducedMotion();
  const hintId = useId();
  const input = useRef<HTMLInputElement>(null);
  const picker = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  // Entering a child fires a leave on its parent, so count instead of toggling.
  const depth = useRef(0);
  const [over, setOver] = useState(false);
  const [message, setMessage] = useState("");
  const known = useRef(new Map(files.map((file) => [file.id, file.status])));
  const empty = files.length === 0;
  const transition = reduce
    ? motionTransition.instant
    : motionTransition.spatial;

  // Announce outcomes only. Percentages would talk over everything else.
  useEffect(() => {
    const news: string[] = [];
    for (const file of files) {
      const before = known.current.get(file.id);
      if (before === file.status) continue;
      if (file.status === "done") news.push(`${file.name} uploaded.`);
      if (file.status === "error")
        news.push(`${file.name} failed. ${file.error ?? ""}`.trim());
    }
    known.current = new Map(files.map((file) => [file.id, file.status]));
    if (news.length > 0) setMessage(news.join(" "));
  }, [files]);

  const receive = (incoming: File[]) => {
    if (disabled || incoming.length === 0) return;
    const accepted: File[] = [];
    const rejected: UploadSurfaceRejection[] = [];
    for (const file of incoming) {
      if (!matchesAccept(file, accept)) rejected.push({ file, reason: "type" });
      else if (maxSize !== undefined && file.size > maxSize)
        rejected.push({ file, reason: "size" });
      else if (!multiple && accepted.length + files.length > 0)
        rejected.push({ file, reason: "count" });
      else accepted.push(file);
    }
    if (accepted.length > 0) onAdd(accepted);
    if (rejected.length > 0) onReject?.(rejected);
    setMessage(
      [
        accepted.length > 0 &&
          `${accepted.length} ${accepted.length === 1 ? "file" : "files"} added.`,
        rejected.length > 0 &&
          `${rejected.length} ${rejected.length === 1 ? "file" : "files"} not accepted.`,
      ]
        .filter(Boolean)
        .join(" "),
    );
  };

  const remove = (file: UploadSurfaceFile, index: number) => {
    const buttons = list.current?.querySelectorAll<HTMLElement>(
      "[data-upload-remove]:not([inert] *)",
    );
    // Hand focus to a neighbour before this row leaves.
    (buttons?.[index + 1] ?? buttons?.[index - 1] ?? picker.current)?.focus({
      preventScroll: true,
    });
    setMessage(`${file.name} removed.`);
    onRemove(file.id);
  };

  const dragProps = {
    onDragEnter: (event: DragEvent) => {
      if (disabled || !event.dataTransfer.types.includes("Files")) return;
      event.preventDefault();
      depth.current += 1;
      setOver(true);
    },
    onDragOver: (event: DragEvent) => {
      if (!event.dataTransfer.types.includes("Files")) return;
      // Without this the browser opens the dropped file.
      event.preventDefault();
      event.dataTransfer.dropEffect = disabled ? "none" : "copy";
    },
    onDragLeave: () => {
      depth.current = Math.max(0, depth.current - 1);
      if (depth.current === 0) setOver(false);
    },
    onDrop: (event: DragEvent) => {
      if (!event.dataTransfer.types.includes("Files")) return;
      event.preventDefault();
      depth.current = 0;
      setOver(false);
      receive([...event.dataTransfer.files]);
    },
  };

  return (
    <div
      {...dragProps}
      data-slot="upload-surface"
      data-over={over || undefined}
      className={cn(
        "w-full overflow-hidden rounded-2xl border border-border border-dashed bg-card text-card-foreground",
        "transition-colors duration-[var(--sona-duration-enter,180ms)] motion-reduce:transition-none",
        "data-over:border-primary data-over:bg-accent",
        className,
      )}
    >
      <input
        ref={input}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        data-slot="upload-surface-input"
        onChange={(event) => {
          receive([...(event.target.files ?? [])]);
          // Lets the same file be chosen again after it was removed.
          event.target.value = "";
        }}
      />
      <motion.button
        ref={picker}
        type="button"
        disabled={disabled}
        aria-describedby={hint ? hintId : undefined}
        onClick={() => input.current?.click()}
        initial={false}
        animate={{ height: empty ? 168 : 48 }}
        transition={transition}
        className={cn(
          "relative block w-full overflow-hidden rounded-2xl text-sm",
          "hover:cursor-pointer hover:bg-accent/60 disabled:cursor-not-allowed disabled:opacity-50",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
        )}
      >
        <AnimatePresence initial={false}>
          <motion.span
            key={empty ? "empty" : "compact"}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={
              reduce ? motionTransition.instant : motionTransition.enter
            }
            className={cn(
              "absolute inset-0 flex items-center justify-center gap-2 px-4",
              empty && "flex-col gap-3",
            )}
          >
            <motion.svg
              layoutId={reduce ? undefined : `${hintId}-mark`}
              transition={transition}
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cn(
                "shrink-0 text-muted-foreground",
                empty ? "size-6" : "size-4",
              )}
            >
              <path d="M12 16V4m0 0L7 9m5-5 5 5M5 20h14" />
            </motion.svg>
            <span className="font-medium">{empty ? label : addMoreLabel}</span>
          </motion.span>
        </AnimatePresence>
      </motion.button>
      {hint ? (
        <p
          id={hintId}
          className="px-4 pb-3 text-center text-muted-foreground text-xs"
        >
          {hint}
        </p>
      ) : null}
      <ul ref={list} aria-label="Files" className="flex flex-col">
        <AnimatePresence initial={false}>
          {files.map((file, index) => (
            <FileRow
              key={file.id}
              file={file}
              disabled={disabled}
              onRemove={() => remove(file, index)}
              onRetry={onRetry ? () => onRetry(file.id) : undefined}
            />
          ))}
        </AnimatePresence>
      </ul>
      <span role="status" className="sr-only">
        {message}
      </span>
    </div>
  );
}

const iconButtonClass = cn(
  "grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground pointer-coarse:size-11",
  "hover:cursor-pointer hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-50",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
);

function FileRow({
  file,
  disabled,
  onRemove,
  onRetry,
}: {
  file: UploadSurfaceFile;
  disabled: boolean;
  onRemove: () => void;
  onRetry?: () => void;
}) {
  const reduce = useReducedMotion();
  const uploading = file.status === "uploading";
  const failed = file.status === "error";
  const done = file.status === "done";
  const progress = Math.min(100, Math.max(0, file.progress ?? 0));
  const known = file.progress !== undefined;

  return (
    <motion.li
      data-status={file.status}
      initial={reduce ? false : { height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={reduce ? motionTransition.instant : motionTransition.spatial}
      className="overflow-hidden"
    >
      <div className="relative flex min-h-14 items-center gap-1 border-border/60 border-t py-2 pr-2 pl-4 text-sm">
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium">{file.name}</p>
          <p
            className={cn(
              "truncate text-xs tabular-nums",
              failed ? "text-destructive" : "text-muted-foreground",
            )}
          >
            {failed
              ? (file.error ?? "Upload failed")
              : done
                ? `${formatSize(file.size)} · Uploaded`
                : uploading && known
                  ? `${formatSize(file.size)} · ${Math.round(progress)}%`
                  : uploading
                    ? `${formatSize(file.size)} · Uploading`
                    : `${formatSize(file.size)} · Waiting`}
          </p>
        </div>
        {done ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="mx-2 size-4 shrink-0 text-primary"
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
        ) : null}
        {failed && onRetry ? (
          <button
            type="button"
            disabled={disabled}
            aria-label={`Retry ${file.name}`}
            onClick={onRetry}
            className={iconButtonClass}
          >
            <RowIcon path="M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5" />
          </button>
        ) : null}
        <button
          type="button"
          disabled={disabled}
          data-upload-remove=""
          aria-label={uploading ? `Cancel ${file.name}` : `Remove ${file.name}`}
          onClick={onRemove}
          className={iconButtonClass}
        >
          <RowIcon path="M6 6l12 12M18 6 6 18" />
        </button>
        {uploading ? (
          <span
            role="progressbar"
            aria-label={`Uploading ${file.name}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={known ? Math.round(progress) : undefined}
            tabIndex={-1}
            className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden bg-border/60"
          >
            <motion.span
              className={cn(
                "block h-full origin-left bg-primary",
                !known && "animate-pulse",
              )}
              initial={false}
              animate={{ scaleX: known ? progress / 100 : 1 }}
              transition={
                reduce ? motionTransition.instant : motionTransition.feedback
              }
            />
          </span>
        ) : null}
      </div>
    </motion.li>
  );
}

function RowIcon({ path }: { path: string }) {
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

export default UploadSurface;
