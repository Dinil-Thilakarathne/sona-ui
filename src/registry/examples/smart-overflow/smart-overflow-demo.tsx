"use client";

import { Archive, Copy, Eye, Pencil, Share2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import SmartOverflow, {
  SmartOverflowAction,
} from "@/registry/sonaui/smart-overflow/smart-overflow";

// Narrowest width where the one pinned primary action (Edit) and the "more"
// button still fit; pinned primaries never collapse into the menu.
const MIN_WIDTH = 176;
const MAX_WIDTH = 480;

export default function SmartOverflowDemo({
  initialWidth = MAX_WIDTH,
}: {
  initialWidth?: number;
}) {
  const [lastAction, setLastAction] = useState("No action selected");
  const [width, setWidth] = useState(initialWidth);
  const [shownWidth, setShownWidth] = useState(initialWidth);
  const card = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; width: number } | null>(null);
  const clamp = (value: number) =>
    Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, Math.round(value)));

  // The card never grows past its container, so read back the real width.
  useEffect(() => {
    const node = card.current;
    if (!node) return;
    const observer = new ResizeObserver(() =>
      setShownWidth(Math.round(node.getBoundingClientRect().width)),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full max-w-[520px]">
      <div className="mb-2 flex items-center justify-between gap-2 text-muted-foreground text-xs">
        <span>Drag the handle to resize</span>
        <span className="shrink-0 tabular-nums">{shownWidth}px</span>
      </div>
      <div className="flex items-stretch overflow-hidden rounded-2xl border border-border border-dashed bg-muted/40 p-2">
        <div
          ref={card}
          style={{ width, maxWidth: "calc(100% - 1.25rem)" }}
          className="min-w-0 rounded-xl border border-border bg-background p-3 text-foreground shadow-sm"
        >
          <div className="mb-4">
            <p className="font-medium text-sm">Quarterly product update</p>
            <p className="mt-1 text-muted-foreground text-xs">
              Draft · Updated 2m ago
            </p>
          </div>
          <SmartOverflow>
            <SmartOverflowAction
              id="edit"
              icon={<Pencil />}
              priority="primary"
              onSelect={() => setLastAction("Edit selected")}
            >
              Edit
            </SmartOverflowAction>
            <SmartOverflowAction
              id="preview"
              icon={<Eye />}
              priority="secondary"
              onSelect={() => setLastAction("Preview selected")}
            >
              Preview
            </SmartOverflowAction>
            <SmartOverflowAction
              id="share"
              icon={<Share2 />}
              priority="secondary"
              onSelect={() => setLastAction("Share selected")}
            >
              Share
            </SmartOverflowAction>
            <SmartOverflowAction
              id="duplicate"
              icon={<Copy />}
              priority="secondary"
              onSelect={() => setLastAction("Duplicate selected")}
            >
              Duplicate
            </SmartOverflowAction>
            <SmartOverflowAction
              id="archive"
              icon={<Archive />}
              priority="overflow"
              destructive
              onSelect={() => setLastAction("Archive selected")}
            >
              Archive
            </SmartOverflowAction>
          </SmartOverflow>
          <p aria-live="polite" className="mt-3 text-muted-foreground text-xs">
            {lastAction}
          </p>
        </div>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Container width"
          aria-orientation="horizontal"
          aria-valuemin={MIN_WIDTH}
          aria-valuemax={MAX_WIDTH}
          aria-valuenow={shownWidth}
          aria-valuetext={`${shownWidth} pixels`}
          className="group flex w-5 shrink-0 cursor-ew-resize touch-none items-center justify-center outline-none"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.current = {
              x: event.clientX,
              width: card.current?.getBoundingClientRect().width ?? width,
            };
          }}
          onPointerMove={(event) => {
            if (drag.current)
              setWidth(
                clamp(drag.current.width + event.clientX - drag.current.x),
              );
          }}
          onPointerUp={() => {
            drag.current = null;
          }}
          onPointerCancel={() => {
            drag.current = null;
          }}
          onKeyDown={(event) => {
            const step = event.shiftKey ? 40 : 10;
            if (event.key === "ArrowRight") setWidth(clamp(shownWidth + step));
            else if (event.key === "ArrowLeft")
              setWidth(clamp(shownWidth - step));
            else if (event.key === "Home") setWidth(MIN_WIDTH);
            else if (event.key === "End") setWidth(MAX_WIDTH);
            else return;
            event.preventDefault();
          }}
        >
          <span className="h-10 w-1.5 rounded-full bg-border transition-colors group-hover:bg-muted-foreground group-focus-visible:bg-ring" />
        </div>
      </div>
    </div>
  );
}
