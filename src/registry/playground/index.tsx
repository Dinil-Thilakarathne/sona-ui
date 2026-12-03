import {
  Bell,
  BookOpen,
  Check,
  Clapperboard,
  CreditCard,
  FileText,
  Home,
  ImageIcon,
  LogOut,
  Music,
  Search,
  Settings,
  User,
} from "lucide-react";
import type * as React from "react";
import { cn } from "@/lib/sona-utils";
import AnimatedSegmentedControlDemo from "@/registry/examples/animated-segmented-control/animated-segmented-control-demo";
import CommandPalettePreviewDemo from "@/registry/examples/command-palette-preview/command-palette-preview-demo";
import { RevenueDataCard } from "@/registry/examples/expandable-data-card/expandable-data-card-demo";
import { LiveActivityExample } from "@/registry/examples/live-activity/live-activity-demo";
import MagneticDockDemo from "@/registry/examples/magnetic-dock/magnetic-dock-demo";
import NotificationStackDemo from "@/registry/examples/notification-stack/notification-stack-demo";
import FluidTabsPlayground from "@/registry/playground/fluid-tabs-playground";
import ScheduleChipPlayground from "@/registry/playground/schedule-chip-playground";
import SectionRailPlayground from "@/registry/playground/section-rail-playground";
import SwipeActionRowPlayground from "@/registry/playground/swipe-action-row-playground";
import {
  AccordionItem,
  AccordionItemContent,
  AccordionItemHeader,
  AccordionItemTrigger,
  AccordionRoot,
} from "@/registry/sonaui/accordion/accordion";
import ActivityGraph, {
  type ActivityGraphDatum,
} from "@/registry/sonaui/activity-graph/activity-graph";
import {
  AnimatedDialog,
  AnimatedDialogClose,
  AnimatedDialogContent,
  AnimatedDialogDescription,
  AnimatedDialogTitle,
  AnimatedDialogTrigger,
} from "@/registry/sonaui/animated-dialog/animated-dialog";
import {
  AnimatedDropdown,
  AnimatedDropdownContent,
  AnimatedDropdownItem,
  AnimatedDropdownSeparator,
  AnimatedDropdownTrigger,
  AnimatedDropdownTriggerIndicator,
} from "@/registry/sonaui/animated-dropdown/animated-dropdown";
import {
  SearchSelect,
  SearchSelectContent,
  SearchSelectTrigger,
} from "@/registry/sonaui/search-select/search-select";
import AnimatedSwitch from "@/registry/sonaui/animated-switch/animated-switch";
import AnimatedTabs from "@/registry/sonaui/animated-tabs/animated-tabs";
import AssignmentCluster from "@/registry/sonaui/assignment-cluster/assignment-cluster";
import AvatarShowcase, {
  type AvatarShowcaseItem,
} from "@/registry/sonaui/avatar-showcase/avatar-showcase";
import Button from "@/registry/sonaui/button/button";
import Chip from "@/registry/sonaui/chip/chip";
import CircularContextMenu from "@/registry/sonaui/circular-context-menu/circular-context-menu";
import CodeBlock from "@/registry/sonaui/code-block/code-block";
import CursorHoverCard from "@/registry/sonaui/cursor-hover-card/cursor-hover-card";
import DepthTiles from "@/registry/sonaui/depth-tiles/depth-tiles";
import DotOrbitShader from "@/registry/sonaui/dot-orbit-shader/dot-orbit-shader";
import ExpandableTabs from "@/registry/sonaui/expandable-tabs/expandable-tabs";
import ExpandingAction from "@/registry/sonaui/expanding-action/expanding-action";
import ArcCarousel from "@/registry/sonaui/arc-carousel/arc-carousel";
import FanMenu from "@/registry/sonaui/fan-menu/fan-menu";
import FloatingViewer, {
  type FloatingViewerCorner,
} from "@/registry/sonaui/floating-viewer/floating-viewer";
import FluidSlider from "@/registry/sonaui/fluid-slider/fluid-slider";
import FluidTooltip from "@/registry/sonaui/fluid-tooltip/fluid-tooltip";
import GitHubStarHistory from "@/registry/sonaui/github-star-history/github-star-history";
import HoldToDeleteButton from "@/registry/sonaui/hold-to-delete-button/hold-to-delete-button";
import ImageTrail from "@/registry/sonaui/image-trail/image-trail";
import Lightbox from "@/registry/sonaui/lightbox/lightbox";
import Magnetic from "@/registry/sonaui/magnetic-button/magnetic-button";
import Marquee from "@/registry/sonaui/marquee/marquee";
import MeshGradientShader from "@/registry/sonaui/mesh-gradient-shader/mesh-gradient-shader";
import MorphSurface, {
  type MorphSurfaceOrigin,
  type MorphSurfaceReducedMotion,
} from "@/registry/sonaui/morph-surface/morph-surface";
import PhysicsScene, {
  PhysicsBody,
} from "@/registry/sonaui/physics-scene/physics-scene";
import RadialCardMarquee from "@/registry/sonaui/radial-card-marquee/radial-card-marquee";
import RippleButton, {
  RippleButtonText,
} from "@/registry/sonaui/ripple-button/ripple-button";
import SmartBreadcrumbs from "@/registry/sonaui/smart-breadcrumbs/smart-breadcrumbs";
import SmartOverflow, {
  SmartOverflowAction,
} from "@/registry/sonaui/smart-overflow/smart-overflow";
import SpinningText from "@/registry/sonaui/spinning-text/spinning-text";
import SplitText from "@/registry/sonaui/split-text/split-text";
import SpotlightCard from "@/registry/sonaui/spotlight-card/spotlight-card";
import TestimonialCard from "@/registry/sonaui/testimonial-card/testimonial-card";
import TextHighlight from "@/registry/sonaui/text-highlight/text-highlight";

/**
 * Hand-authored playground registry.
 *
 * This is intentionally decoupled from the auto-generated `exampleRegistry`
 * (see `scripts/build-registry.ts`). Static, canonical examples live there and
 * are rendered with no props; live, interactive playgrounds live here and expose
 * an explicit per-component control schema that drives a real component instance.
 *
 * Adding a playground for a component = one entry below (controls + render).
 */

export type Control =
  | {
      type: "slider";
      prop: string;
      label: string;
      min: number;
      max: number;
      step?: number;
      default: number;
    }
  | { type: "text"; prop: string; label: string; default: string }
  | { type: "color"; prop: string; label: string; default: string }
  | { type: "toggle"; prop: string; label: string; default: boolean }
  | {
      type: "select";
      prop: string;
      label: string;
      options: { label: string; value: string }[];
      default: string;
    };

export type PlaygroundEntry = {
  controls: Control[];
  /** Renders the real sonaui component with the current control values applied. */
  render: (values: Record<string, unknown>) => React.ReactNode;
};

const playgroundActivity: ActivityGraphDatum[] = Array.from(
  { length: 181 },
  (_, index) => {
    const date = new Date(Date.UTC(2026, 0, 1 + index));
    const rhythm = Math.sin(index * 0.28) + Math.cos(index * 0.11);

    return {
      date: date.toISOString().slice(0, 10),
      value:
        index % 9 === 0 || index % 14 === 0
          ? 0
          : Math.max(1, Math.round((rhythm + 2) * 3)),
    };
  },
);

const playgroundStarHistory = [
  { date: "2025-10-05", total: 42 },
  { date: "2025-11-02", total: 78 },
  { date: "2025-12-07", total: 126 },
  { date: "2026-01-04", total: 184 },
  { date: "2026-02-01", total: 296 },
  { date: "2026-03-01", total: 431 },
  { date: "2026-04-05", total: 628 },
  { date: "2026-05-03", total: 842 },
  { date: "2026-06-07", total: 1128 },
  { date: "2026-07-05", total: 1476 },
  { date: "2026-08-02", total: 1924 },
  { date: "2026-09-06", total: 2487 },
];

const radialCardMarqueeItems = [
  {
    label: "Tropical",
    alt: "Orange tropical drink",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
  },
  {
    label: "Leaf",
    alt: "Leaf seen from below",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=85",
  },
  {
    label: "Dubai",
    alt: "Dubai street with palm trees",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85",
  },
  {
    label: "Yogal",
    alt: "Bright outdoor scene",
    image:
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=900&q=85",
  },
  {
    label: "Radial",
    alt: "Warm architectural detail",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85",
  },
];

function getActivityColors(color: string, levels: number) {
  const count = Math.min(6, Math.max(1, Math.round(levels)));
  return Array.from({ length: count }, (_, index) => {
    if (index === count - 1) return color;
    const strength =
      count === 1 ? 100 : Math.round(24 + (index / (count - 1)) * 64);
    return `color-mix(in oklab, ${color} ${strength}%, var(--background))`;
  });
}

const playgroundAvatars: AvatarShowcaseItem[] = Array.from(
  { length: 24 },
  (_, index) => ({
    id: String(index + 1),
    name: `Community member ${index + 1}`,
    imageUrl: `https://i.pravatar.cc/160?img=${index + 1}`,
  }),
);

export const playgroundRegistry: Record<string, PlaygroundEntry> = {
  "depth-tiles": {
    controls: [
      {
        type: "toggle",
        prop: "autoplay",
        label: "Autoplay",
        default: true,
      },
      {
        type: "slider",
        prop: "interval",
        label: "Autoplay interval (ms)",
        min: 1200,
        max: 6000,
        step: 200,
        default: 3200,
      },
      {
        type: "toggle",
        prop: "pauseOnHover",
        label: "Pause on hover",
        default: true,
      },
      {
        type: "toggle",
        prop: "draggable",
        label: "Drag and swipe",
        default: true,
      },
    ],
    render: (v) => (
      <DepthTiles
        items={[
          {
            id: "doodle",
            image:
              "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=85",
            alt: "Green leaf with soft natural light",
            label: "320 / Doodle",
          },
          {
            id: "edges",
            image:
              "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85",
            alt: "Abstract architectural texture",
            label: "902 / Edges",
          },
          {
            id: "material",
            image:
              "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=85",
            alt: "Soft green landscape",
            label: "114 / Material",
          },
        ]}
        autoplay={v.autoplay as boolean}
        interval={v.interval as number}
        pauseOnHover={v.pauseOnHover as boolean}
        draggable={v.draggable as boolean}
      />
    ),
  },
  chip: {
    controls: [
      {
        type: "select",
        prop: "tone",
        label: "Tone",
        options: [
          { label: "Neutral", value: "neutral" },
          { label: "Success", value: "success" },
          { label: "Warning", value: "warning" },
          { label: "Danger", value: "danger" },
        ],
        default: "success",
      },
      {
        type: "select",
        prop: "variant",
        label: "Variant",
        options: [
          { label: "Soft", value: "soft" },
          { label: "Solid", value: "solid" },
          { label: "Outline", value: "outline" },
        ],
        default: "soft",
      },
      {
        type: "select",
        prop: "size",
        label: "Size",
        options: [
          { label: "Small", value: "sm" },
          { label: "Medium", value: "md" },
        ],
        default: "md",
      },
    ],
    render: (values) => (
      <Chip
        size={values.size as "sm" | "md"}
        tone={values.tone as "neutral" | "success" | "warning" | "danger"}
        variant={values.variant as "soft" | "solid" | "outline"}
      >
        <Chip.Icon aria-hidden="true">
          <Check />
        </Chip.Icon>
        <Chip.Label>Ready</Chip.Label>
      </Chip>
    ),
  },
  "floating-viewer": {
    controls: [
      {
        type: "toggle",
        prop: "floatOnExit",
        label: "Float on exit",
        default: true,
      },
      {
        type: "slider",
        prop: "floatingWidth",
        label: "Floating width (px)",
        min: 240,
        max: 440,
        step: 8,
        default: 320,
      },
      {
        type: "select",
        prop: "defaultCorner",
        label: "Default corner",
        options: [
          { label: "Bottom right", value: "bottom-right" },
          { label: "Bottom left", value: "bottom-left" },
          { label: "Top right", value: "top-right" },
          { label: "Top left", value: "top-left" },
        ],
        default: "bottom-right",
      },
    ],
    render: (values) => (
      <FloatingViewer
        defaultCorner={values.defaultCorner as FloatingViewerCorner}
        floatingWidth={values.floatingWidth as number}
        floatOnExit={values.floatOnExit as boolean}
      >
        {/* biome-ignore lint/a11y/useMediaCaption: this demo video has no audio track */}
        <video
          aria-label="Animated dialog preview"
          className="size-full object-cover"
          controls
          playsInline
          poster="/videos/posters/animated-dialog-poster.webp"
          preload="metadata"
          src="/videos/animated-dialog.mp4"
        />
      </FloatingViewer>
    ),
  },
  "schedule-chip": {
    controls: [],
    render: () => <ScheduleChipPlayground />,
  },
  "assignment-cluster": {
    controls: [],
    render: () => (
      <AssignmentCluster
        items={[
          { id: "1", name: "Maya Chen" },
          { id: "2", name: "Noah Williams" },
          { id: "3", name: "Ava Patel" },
        ]}
        value={["1", "2"]}
      />
    ),
  },
  "live-activity": {
    controls: [
      {
        type: "select",
        prop: "direction",
        label: "Expansion direction",
        options: [
          { label: "Down", value: "down" },
          { label: "Up", value: "up" },
        ],
        default: "down",
      },
      {
        type: "select",
        prop: "align",
        label: "Horizontal anchor",
        options: [
          { label: "Start", value: "start" },
          { label: "Center", value: "center" },
          { label: "End", value: "end" },
        ],
        default: "center",
      },
      {
        type: "toggle",
        prop: "gestures",
        label: "Touch gestures",
        default: true,
      },
      {
        type: "toggle",
        prop: "reduceMotion",
        label: "Disable motion",
        default: false,
      },
    ],
    render: (values) => (
      <LiveActivityExample
        direction={values.direction as "up" | "down"}
        align={values.align as "start" | "center" | "end"}
        gestures={values.gestures ? "touch" : false}
        motion={values.reduceMotion ? "none" : "auto"}
      />
    ),
  },
  "circular-context-menu": {
    controls: [
      {
        type: "slider",
        prop: "radius",
        label: "Arc radius (px)",
        min: 64,
        max: 160,
        step: 4,
        default: 92,
      },
      {
        type: "slider",
        prop: "spread",
        label: "Arc angle",
        min: 30,
        max: 120,
        step: 2,
        default: 68,
      },
      {
        type: "select",
        prop: "placement",
        label: "Arc placement",
        options: [
          { label: "Top", value: "top" },
          { label: "Right", value: "right" },
          { label: "Bottom", value: "bottom" },
          { label: "Left", value: "left" },
        ],
        default: "top",
      },
    ],
    render: (v) => (
      <div className="flex min-h-64 items-center justify-center rounded-2xl border border-border bg-muted/35 p-8">
        <CircularContextMenu.Root>
          <CircularContextMenu.Anchor className="rounded-xl border border-border bg-background px-4 py-3 font-medium text-sm shadow-sm">
            Selected layer
          </CircularContextMenu.Anchor>
          <CircularContextMenu.Content
            radius={v.radius as number}
            placement={v.placement as "top" | "right" | "bottom" | "left"}
            spread={v.spread as number}
          >
            <CircularContextMenu.Item aria-label="Focus layer">
              ◉
            </CircularContextMenu.Item>
            <CircularContextMenu.Item aria-label="Duplicate layer">
              ⧉
            </CircularContextMenu.Item>
            <CircularContextMenu.Item aria-label="Delete layer" destructive>
              ×
            </CircularContextMenu.Item>
          </CircularContextMenu.Content>
        </CircularContextMenu.Root>
      </div>
    ),
  },
  "smart-overflow": {
    controls: [
      {
        type: "select",
        prop: "width",
        label: "Available width",
        options: [
          { label: "Wide", value: "max-w-xl" },
          { label: "Medium", value: "max-w-sm" },
          { label: "Narrow", value: "max-w-56" },
        ],
        default: "max-w-sm",
      },
    ],
    render: (v) => (
      <div className={cn("w-full", v.width as string)}>
        <SmartOverflow>
          <SmartOverflowAction id="edit" priority="primary">
            Edit
          </SmartOverflowAction>
          <SmartOverflowAction id="preview" priority="primary">
            Preview
          </SmartOverflowAction>
          <SmartOverflowAction id="share" priority="secondary">
            Share
          </SmartOverflowAction>
          <SmartOverflowAction id="duplicate" priority="secondary">
            Duplicate
          </SmartOverflowAction>
          <SmartOverflowAction id="archive" priority="overflow" destructive>
            Archive
          </SmartOverflowAction>
        </SmartOverflow>
      </div>
    ),
  },
  "avatar-showcase": {
    controls: [
      {
        type: "select",
        prop: "lanes",
        label: "Lanes",
        options: [
          { label: "One", value: "1" },
          { label: "Two", value: "2" },
          { label: "Three", value: "3" },
        ],
        default: "1",
      },
      {
        type: "slider",
        prop: "totalCount",
        label: "Total count",
        min: 20,
        max: 20000,
        step: 20,
        default: 900,
      },
      {
        type: "slider",
        prop: "avatarSize",
        label: "Avatar size",
        min: 40,
        max: 80,
        step: 4,
        default: 56,
      },
      {
        type: "text",
        prop: "message",
        label: "Ending message",
        default: "Thanks for following",
      },
    ],
    render: (v) => (
      <AvatarShowcase
        key={`${String(v.lanes)}-${String(v.totalCount)}-${String(v.avatarSize)}-${String(v.message)}`}
        avatarSize={v.avatarSize as number}
        items={playgroundAvatars}
        lanes={Number(v.lanes) as 1 | 2 | 3}
        message={(v.message as string) || undefined}
        totalCount={v.totalCount as number}
      />
    ),
  },
  lightbox: {
    controls: [
      {
        type: "text",
        prop: "caption",
        label: "Caption",
        default: "A spatial preview that returns to its source.",
      },
      {
        type: "toggle",
        prop: "defaultOpen",
        label: "Initially open",
        default: false,
      },
    ],
    render: (v) => (
      <Lightbox
        key={`${String(v.caption)}-${String(v.defaultOpen)}`}
        alt="Accordion component preview on a dark canvas"
        caption={v.caption as string}
        className="aspect-[16/10] w-full max-w-xl"
        defaultOpen={v.defaultOpen as boolean}
        src="/og/accordion-og.png"
      />
    ),
  },
  "expanding-action": {
    controls: [
      {
        type: "text",
        prop: "trigger",
        label: "Trigger label",
        default: "New project",
      },
      {
        type: "toggle",
        prop: "defaultOpen",
        label: "Initially expanded",
        default: false,
      },
      {
        type: "toggle",
        prop: "disabled",
        label: "Disabled",
        default: false,
      },
    ],
    render: (v) => (
      <ExpandingAction
        key={`${String(v.trigger)}-${String(v.defaultOpen)}-${String(v.disabled)}`}
        trigger={v.trigger as string}
        defaultOpen={v.defaultOpen as boolean}
        disabled={v.disabled as boolean}
        items={[
          { value: "marketing", label: "Marketing" },
          { value: "design", label: "Design" },
          { value: "development", label: "Development" },
        ]}
      />
    ),
  },
  "activity-graph": {
    controls: [
      {
        type: "slider",
        prop: "levels",
        label: "Intensity levels",
        min: 2,
        max: 6,
        step: 1,
        default: 4,
      },
      {
        type: "select",
        prop: "weekStartsOn",
        label: "Week starts on",
        options: [
          { label: "Sunday", value: "0" },
          { label: "Monday", value: "1" },
          { label: "Saturday", value: "6" },
        ],
        default: "0",
      },
      {
        type: "toggle",
        prop: "showMonthLabels",
        label: "Month labels",
        default: true,
      },
      {
        type: "toggle",
        prop: "showWeekdayLabels",
        label: "Weekday labels",
        default: true,
      },
      {
        type: "toggle",
        prop: "showLegend",
        label: "Legend",
        default: true,
      },
      {
        type: "toggle",
        prop: "showTooltip",
        label: "Tooltip",
        default: true,
      },
      {
        type: "color",
        prop: "color",
        label: "Activity color",
        default: "#22c55e",
      },
      {
        type: "color",
        prop: "emptyColor",
        label: "Empty color",
        default: "#e5e7eb",
      },
    ],
    render: (v) => (
      <ActivityGraph
        data={playgroundActivity}
        startDate="2026-01-01"
        endDate="2026-06-30"
        levels={v.levels as number}
        weekStartsOn={Number(v.weekStartsOn) as 0 | 1 | 6}
        showMonthLabels={v.showMonthLabels as boolean}
        showWeekdayLabels={v.showWeekdayLabels as boolean}
        showLegend={v.showLegend as boolean}
        showTooltip={v.showTooltip as boolean}
        colors={getActivityColors(v.color as string, v.levels as number)}
        emptyColor={v.emptyColor as string}
        ariaLabel="Playground activity"
      />
    ),
  },
  "section-rail": {
    controls: [
      {
        type: "select",
        prop: "activeIndicator",
        label: "Active indicator",
        options: [
          { label: "Progress", value: "progress" },
          { label: "Fill", value: "fill" },
          { label: "Dot", value: "dot" },
        ],
        default: "progress",
      },
      {
        type: "select",
        prop: "showLabels",
        label: "Show labels",
        options: [
          { label: "Hidden", value: "hidden" },
          { label: "Active only", value: "active" },
          { label: "Always", value: "always" },
          { label: "On hover", value: "hover" },
        ],
        default: "hidden",
      },
      {
        type: "select",
        prop: "side",
        label: "Rail side",
        options: [
          { label: "Right", value: "right" },
          { label: "Left", value: "left" },
        ],
        default: "top",
      },
    ],
    render: (v) => (
      <SectionRailPlayground
        activeIndicator={v.activeIndicator as "dot" | "fill" | "progress"}
        showLabels={v.showLabels as "hidden" | "always" | "active" | "hover"}
        side={v.side as "left" | "right"}
      />
    ),
  },

  "fluid-slider": {
    controls: [
      {
        type: "text",
        prop: "label",
        label: "Label",
        default: "Frequency",
      },
      {
        type: "slider",
        prop: "value",
        label: "Initial value",
        min: 0,
        max: 100,
        step: 1,
        default: 35,
      },
      {
        type: "toggle",
        prop: "showValue",
        label: "Show value",
        default: true,
      },
      {
        type: "toggle",
        prop: "showHandle",
        label: "Show handle",
        default: true,
      },
      {
        type: "toggle",
        prop: "showMarks",
        label: "Show marks",
        default: false,
      },
    ],
    render: (v) => (
      <FluidSlider
        key={`${v.label}-${v.value}`}
        label={v.label as string}
        defaultValue={v.value as number}
        showValue={v.showValue as boolean}
        showHandle={v.showHandle as boolean}
        marks={v.showMarks ? [20, 40, 60, 80] : []}
        formatValue={(value) => `${value}%`}
      />
    ),
  },
  "fluid-tabs": {
    controls: [
      {
        type: "select",
        prop: "value",
        label: "Active tab",
        options: [
          { label: "Overview", value: "overview" },
          { label: "Activity", value: "activity" },
          { label: "Settings", value: "settings" },
        ],
        default: "overview",
      },
      {
        type: "select",
        prop: "variant",
        label: "Variant",
        options: [
          { label: "Capsule", value: "capsule" },
          { label: "Underline", value: "underline" },
        ],
        default: "capsule",
      },
      {
        type: "select",
        prop: "size",
        label: "Size",
        options: [
          { label: "Small", value: "sm" },
          { label: "Medium", value: "md" },
          { label: "Large", value: "lg" },
        ],
        default: "md",
      },
    ],
    render: (v) => (
      <FluidTabsPlayground
        key={v.value as string}
        initialValue={v.value as string}
        variant={v.variant as "capsule" | "underline"}
        size={v.size as "sm" | "md" | "lg"}
      />
    ),
  },
  "fluid-tooltip": {
    controls: [
      {
        type: "select",
        prop: "orientation",
        label: "Orientation",
        options: [
          { label: "Horizontal", value: "horizontal" },
          { label: "Vertical", value: "vertical" },
          { label: "Auto", value: "auto" },
        ],
        default: "horizontal",
      },
      {
        type: "slider",
        prop: "openDelay",
        label: "First open delay (ms)",
        min: 0,
        max: 800,
        step: 50,
        default: 350,
      },
      {
        type: "slider",
        prop: "closeDelay",
        label: "Close delay (ms)",
        min: 0,
        max: 300,
        step: 25,
        default: 100,
      },
      {
        type: "toggle",
        prop: "disabled",
        label: "Disable tooltips",
        default: false,
      },
    ],
    render: (v) => {
      const orientation = v.orientation as "horizontal" | "vertical" | "auto";
      const tooltipItems = [
        { id: "home", label: "Home", icon: Home },
        { id: "search", label: "Search", icon: Search },
        { id: "notifications", label: "Notifications", icon: Bell },
        { id: "settings", label: "Settings", icon: Settings },
      ];

      return (
        <FluidTooltip.Group
          orientation={orientation}
          openDelay={v.openDelay as number}
          closeDelay={v.closeDelay as number}
          disabled={v.disabled as boolean}
        >
          <div
            className={`flex items-center gap-1 rounded-2xl border border-border bg-muted/60 p-1.5 ${
              orientation === "vertical" ? "flex-col" : ""
            }`}
          >
            {tooltipItems.map((item) => (
              <FluidTooltip.Root key={item.id} id={item.id}>
                <FluidTooltip.Trigger asChild>
                  <button
                    type="button"
                    aria-label={item.label}
                    className="grid size-10 place-items-center rounded-xl text-muted-foreground outline-none transition-colors duration-150 hover:bg-background hover:text-foreground focus-visible:bg-background focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <item.icon aria-hidden="true" className="size-4" />
                  </button>
                </FluidTooltip.Trigger>
                <FluidTooltip.Content>{item.label}</FluidTooltip.Content>
              </FluidTooltip.Root>
            ))}
          </div>
        </FluidTooltip.Group>
      );
    },
  },
  "cursor-hover-card": {
    controls: [
      {
        type: "select",
        prop: "side",
        label: "Preferred side",
        options: [
          { label: "Right", value: "right" },
          { label: "Left", value: "left" },
          { label: "Top", value: "top" },
          { label: "Bottom", value: "bottom" },
        ],
        default: "right",
      },
      {
        type: "slider",
        prop: "cursorOffset",
        label: "Cursor offset (px)",
        min: 4,
        max: 32,
        step: 2,
        default: 14,
      },
      {
        type: "slider",
        prop: "openDelay",
        label: "Open delay (ms)",
        min: 0,
        max: 800,
        step: 50,
        default: 300,
      },
      {
        type: "slider",
        prop: "maxRotation",
        label: "Maximum rotation (deg)",
        min: 0,
        max: 8,
        step: 0.5,
        default: 3,
      },
      {
        type: "select",
        prop: "reducedMotion",
        label: "Reduced motion",
        options: [
          { label: "Follow system", value: "user" },
          { label: "Always", value: "always" },
          { label: "Never", value: "never" },
        ],
        default: "user",
      },
    ],
    render: (v) => (
      <CursorHoverCard.Root
        reducedMotion={v.reducedMotion as "user" | "always" | "never"}
      >
        <CursorHoverCard.Trigger openDelay={v.openDelay as number}>
          <a
            href="https://github.com/Dinil-Thilakarathne"
            className="flex items-center gap-3 rounded-xl px-3 py-2 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="grid size-9 place-items-center rounded-full bg-foreground font-semibold text-background text-sm">
              DT
            </span>
            <span>
              <span className="block font-medium text-sm">
                Dinil Thilakarathne
              </span>
              <span className="block text-muted-foreground text-xs">
                Design engineer
              </span>
            </span>
          </a>
        </CursorHoverCard.Trigger>
        <CursorHoverCard.Content
          side={v.side as "top" | "right" | "bottom" | "left"}
          cursorOffset={v.cursorOffset as number}
          maxRotation={v.maxRotation as number}
          className="w-72 p-4"
        >
          <p className="font-semibold text-sm">Dinil Thilakarathne</p>
          <p className="mt-1 text-muted-foreground text-sm leading-relaxed">
            Building clear, expressive interfaces where interaction and motion
            improve understanding.
          </p>
        </CursorHoverCard.Content>
      </CursorHoverCard.Root>
    ),
  },
  accordion: {
    controls: [
      {
        type: "select",
        prop: "variant",
        label: "Variant",
        options: [
          { label: "Default", value: "default" },
          { label: "Outlined", value: "outlined" },
          { label: "Splitted", value: "splitted" },
          { label: "Animated", value: "animated" },
        ],
        default: "default",
      },
      {
        type: "toggle",
        prop: "allowMultiple",
        label: "Allow multiple",
        default: false,
      },
    ],
    render: (v) => (
      <AccordionRoot
        variant={v.variant as "default" | "outlined" | "splitted" | "animated"}
        allowMultiple={v.allowMultiple as boolean}
        className="w-full max-w-xl"
      >
        {[
          [
            "details",
            "What is Sona UI?",
            "An open-source registry of polished React components.",
          ],
          [
            "install",
            "How is it installed?",
            "Use the shadcn CLI to copy components into your project.",
          ],
        ].map(([value, title, content]) => (
          <AccordionItem key={value} value={value}>
            <AccordionItemTrigger>
              <AccordionItemHeader>{title}</AccordionItemHeader>
            </AccordionItemTrigger>
            <AccordionItemContent>{content}</AccordionItemContent>
          </AccordionItem>
        ))}
      </AccordionRoot>
    ),
  },
  "expandable-tabs": {
    controls: [
      {
        type: "select",
        prop: "value",
        label: "Active tab",
        options: [
          { label: "Library", value: "library" },
          { label: "Profile", value: "profile" },
          { label: "Settings", value: "settings" },
        ],
        default: "library",
      },
    ],
    render: (v) => (
      <ExpandableTabs
        key={v.value as string}
        defaultValue={v.value as string}
        tabs={[
          { value: "library", title: "Library", icon: BookOpen },
          { value: "profile", title: "Profile", icon: User },
          { value: "settings", title: "Settings", icon: Settings },
        ]}
      />
    ),
  },
  "animated-tabs": {
    controls: [
      {
        type: "select",
        prop: "value",
        label: "Active tab",
        options: [
          { label: "Home", value: "home" },
          { label: "Profile", value: "profile" },
          { label: "Settings", value: "settings" },
        ],
        default: "home",
      },
    ],
    render: (v) => (
      <AnimatedTabs
        value={v.value as string}
        tabs={[
          { value: "home", title: "Home" },
          { value: "profile", title: "Profile" },
          { value: "settings", title: "Settings" },
        ]}
      />
    ),
  },
  "animated-dropdown": {
    controls: [
      {
        type: "select",
        prop: "side",
        label: "Side",
        options: [
          { label: "Bottom", value: "bottom" },
          { label: "Top", value: "top" },
          { label: "Left", value: "left" },
          { label: "Right", value: "right" },
        ],
        default: "bottom",
      },
      {
        type: "select",
        prop: "align",
        label: "Align",
        options: [
          { label: "Start", value: "start" },
          { label: "Center", value: "center" },
          { label: "End", value: "end" },
        ],
        default: "center",
      },
    ],
    render: (v) => (
      <AnimatedDropdown>
        <AnimatedDropdownTrigger>
          My Account
          <AnimatedDropdownTriggerIndicator />
        </AnimatedDropdownTrigger>
        <AnimatedDropdownContent
          side={v.side as "bottom" | "top" | "left" | "right"}
          align={v.align as "start" | "center" | "end"}
        >
          <AnimatedDropdownItem icon={<User />}>Profile</AnimatedDropdownItem>
          <AnimatedDropdownItem icon={<CreditCard />}>
            Billing
          </AnimatedDropdownItem>
          <AnimatedDropdownItem icon={<Bell />}>
            Notifications
          </AnimatedDropdownItem>
          <AnimatedDropdownItem icon={<Settings />}>
            Settings
          </AnimatedDropdownItem>
          <AnimatedDropdownSeparator />
          <AnimatedDropdownItem icon={<LogOut />} variant="danger">
            Log out
          </AnimatedDropdownItem>
        </AnimatedDropdownContent>
      </AnimatedDropdown>
    ),
  },
  "search-select": {
    controls: [
      {
        type: "select",
        prop: "side",
        label: "Side",
        options: [
          { label: "Bottom", value: "bottom" },
          { label: "Top", value: "top" },
        ],
        default: "bottom",
      },
      {
        type: "select",
        prop: "align",
        label: "Align",
        options: [
          { label: "Start", value: "start" },
          { label: "Center", value: "center" },
          { label: "End", value: "end" },
        ],
        default: "start",
      },
      {
        type: "select",
        prop: "width",
        label: "Width",
        options: [
          { label: "Match trigger", value: "trigger" },
          { label: "Fit content", value: "auto" },
        ],
        default: "trigger",
      },
      {
        type: "slider",
        prop: "sheetBreakpoint",
        label: "Sheet below (px)",
        min: 0,
        max: 1024,
        step: 64,
        default: 640,
      },
      {
        type: "toggle",
        prop: "disabled",
        label: "Disabled",
        default: false,
      },
    ],
    render: (v) => (
      <div className="w-64">
        <SearchSelect
          disabled={v.disabled as boolean}
          items={[
            { value: "colombo", label: "Colombo" },
            { value: "galle", label: "Galle" },
            { value: "gampaha", label: "Gampaha" },
            { value: "jaffna", label: "Jaffna" },
            { value: "kandy", label: "Kandy" },
            { value: "kurunegala", label: "Kurunegala" },
            { value: "matara", label: "Matara" },
            { value: "trincomalee", label: "Trincomalee" },
          ]}
        >
          <SearchSelectTrigger placeholder="Select district" />
          <SearchSelectContent
            side={v.side as "bottom" | "top"}
            align={v.align as "start" | "center" | "end"}
            width={v.width as "trigger" | "auto"}
            sheetBreakpoint={v.sheetBreakpoint as number}
            searchPlaceholder="Search districts"
          />
        </SearchSelect>
      </div>
    ),
  },
  "animated-switch": {
    controls: [
      {
        type: "select",
        prop: "size",
        label: "Size",
        options: [
          { label: "Small", value: "sm" },
          { label: "Medium", value: "md" },
          { label: "Large", value: "lg" },
        ],
        default: "md",
      },
      {
        type: "toggle",
        prop: "disabled",
        label: "Disabled",
        default: false,
      },
    ],
    render: (v) => (
      <AnimatedSwitch
        size={v.size as "sm" | "md" | "lg"}
        disabled={v.disabled as boolean}
      />
    ),
  },
  "animated-dialog": {
    controls: [
      {
        type: "select",
        prop: "from",
        label: "Slide From",
        options: [
          { label: "Top", value: "top" },
          { label: "Bottom", value: "bottom" },
          { label: "Left", value: "left" },
          { label: "Right", value: "right" },
          { label: "Center (Scale)", value: "center" },
        ],
        default: "bottom",
      },
    ],
    render: (v) => (
      <AnimatedDialog>
        <AnimatedDialogTrigger>Open Dialog</AnimatedDialogTrigger>
        <AnimatedDialogContent
          from={v.from as "top" | "bottom" | "left" | "right" | "center"}
        >
          <AnimatedDialogTitle>Playground Dialog</AnimatedDialogTitle>
          <AnimatedDialogDescription>
            This dialog modal is animated from the configured direction. Try
            changing it in the controls on the right!
          </AnimatedDialogDescription>
          <div className="mt-6 flex justify-end gap-3">
            <AnimatedDialogClose>Cancel</AnimatedDialogClose>
            <AnimatedDialogClose className="bg-primary text-primary-foreground">
              Action
            </AnimatedDialogClose>
          </div>
        </AnimatedDialogContent>
      </AnimatedDialog>
    ),
  },
  button: {
    controls: [
      {
        type: "select",
        prop: "variant",
        label: "Variant",
        options: [
          { label: "Default", value: "default" },
          { label: "Outlined", value: "outlined" },
          { label: "Secondary", value: "secondary" },
        ],
        default: "default",
      },
      {
        type: "select",
        prop: "size",
        label: "Size",
        options: [
          { label: "Small", value: "sm" },
          { label: "Medium", value: "md" },
          { label: "Large", value: "lg" },
        ],
        default: "md",
      },
    ],
    render: (v) => (
      <Button
        variant={v.variant as "default" | "outlined" | "secondary"}
        size={v.size as "sm" | "md" | "lg"}
      >
        Get started
      </Button>
    ),
  },
  "dot-orbit-shader": {
    controls: [
      {
        type: "slider",
        prop: "size",
        label: "Dot size",
        min: 0.05,
        max: 1,
        step: 0.05,
        default: 0.4,
      },
      {
        type: "slider",
        prop: "sizeRange",
        label: "Size variation",
        min: 0,
        max: 1,
        step: 0.05,
        default: 0.3,
      },
      {
        type: "slider",
        prop: "spreading",
        label: "Orbit spread",
        min: 0,
        max: 1,
        step: 0.05,
        default: 0.5,
      },
      {
        type: "slider",
        prop: "speed",
        label: "Speed",
        min: 0,
        max: 3,
        step: 0.1,
        default: 1,
      },
    ],
    render: (v) => (
      <DotOrbitShader
        size={v.size as number}
        sizeRange={v.sizeRange as number}
        spreading={v.spreading as number}
        speed={v.speed as number}
        className="h-64 w-full lg:h-72 rounded-xl"
      />
    ),
  },

  "mesh-gradient-shader": {
    controls: [
      {
        type: "slider",
        prop: "distortion",
        label: "Distortion",
        min: 0,
        max: 1,
        step: 0.05,
        default: 0.3,
      },
      {
        type: "slider",
        prop: "swirl",
        label: "Swirl",
        min: 0,
        max: 1,
        step: 0.05,
        default: 0.2,
      },
      {
        type: "slider",
        prop: "speed",
        label: "Speed",
        min: 0,
        max: 3,
        step: 0.1,
        default: 1,
      },
      {
        type: "slider",
        prop: "grainOverlay",
        label: "Grain",
        min: 0,
        max: 1,
        step: 0.05,
        default: 0,
      },
    ],
    render: (v) => (
      <MeshGradientShader
        distortion={v.distortion as number}
        swirl={v.swirl as number}
        speed={v.speed as number}
        grainOverlay={v.grainOverlay as number}
        className="h-64 w-full lg:h-72 rounded-xl"
      />
    ),
  },
  "ripple-button": {
    controls: [
      {
        type: "slider",
        prop: "scaleAmount",
        label: "Scale amount",
        min: 5,
        max: 60,
        step: 1,
        default: 25,
      },
      {
        type: "slider",
        prop: "duration",
        label: "Duration (s)",
        min: 0.1,
        max: 2,
        step: 0.1,
        default: 0.5,
      },
      {
        type: "text",
        prop: "label",
        label: "Button text",
        default: "Hover me",
      },
    ],
    render: (v) => (
      <RippleButton
        scaleAmount={v.scaleAmount as number}
        duration={v.duration as number}
        className="px-6 py-3"
      >
        <RippleButtonText text={(v.label as string) || "Hover me"} />
      </RippleButton>
    ),
  },

  "spinning-text": {
    controls: [
      {
        type: "text",
        prop: "text",
        label: "Text",
        default: "This is example text!",
      },
      {
        type: "slider",
        prop: "duration",
        label: "Duration (s) — higher is slower",
        min: 2,
        max: 30,
        step: 1,
        default: 10,
      },
      {
        type: "slider",
        prop: "radius",
        label: "Radius",
        min: 1,
        max: 15,
        step: 1,
        default: 5,
      },
      {
        type: "toggle",
        prop: "reverse",
        label: "Reverse direction",
        default: false,
      },
    ],
    render: (v) => (
      <SpinningText
        duration={v.duration as number}
        radius={v.radius as number}
        reverse={v.reverse as boolean}
      >
        {(v.text as string) || "This is example text!"}
      </SpinningText>
    ),
  },

  "magnetic-button": {
    controls: [
      {
        type: "slider",
        prop: "magneticIntensity",
        label: "Magnetic intensity",
        min: 0,
        max: 2,
        step: 0.1,
        default: 0.6,
      },
      {
        type: "slider",
        prop: "magneticRange",
        label: "Magnetic range (px)",
        min: 20,
        max: 300,
        step: 10,
        default: 100,
      },
      {
        type: "select",
        prop: "interactionArea",
        label: "Interaction area",
        options: [
          { label: "Self", value: "self" },
          { label: "Parent", value: "parent" },
        ],
        default: "self",
      },
    ],
    render: (v) => (
      <div className="p-2 border border-border border-dashed rounded-full">
        <Magnetic
          magneticIntensity={v.magneticIntensity as number}
          magneticRange={v.magneticRange as number}
          interactionArea={v.interactionArea as "self" | "parent"}
        >
          <button
            type="button"
            className="px-6 py-4 font-semibold text-background bg-foreground rounded-full cursor-pointer"
          >
            Magnetic Button
          </button>
        </Magnetic>
      </div>
    ),
  },

  "morph-surface": {
    controls: [
      {
        type: "select",
        prop: "view",
        label: "View",
        options: [
          { label: "Compact", value: "compact" },
          { label: "Expanded", value: "expanded" },
        ],
        default: "compact",
      },
      {
        type: "select",
        prop: "reducedMotion",
        label: "Reduced motion",
        options: [
          { label: "Follow system", value: "user" },
          { label: "Always", value: "always" },
          { label: "Never", value: "never" },
        ],
        default: "user",
      },
      {
        type: "slider",
        prop: "contentScale",
        label: "Content scale",
        min: 0.9,
        max: 1,
        step: 0.01,
        default: 0.96,
      },
      {
        type: "select",
        prop: "origin",
        label: "Transform origin",
        options: [
          { label: "Center", value: "center" },
          { label: "Top", value: "top" },
          { label: "Bottom", value: "bottom" },
        ],
        default: "center",
      },
    ],
    render: (v) => (
      <MorphSurface.Root
        value={v.view as string}
        reducedMotion={v.reducedMotion as MorphSurfaceReducedMotion}
        contentScale={v.contentScale as number}
        origin={v.origin as MorphSurfaceOrigin}
        className="rounded-2xl bg-card shadow-smooth-ring-lg"
      >
        {v.view === "compact" ? (
          <div className="px-4 py-3">
            <p className="font-medium text-sm">Review changes</p>
          </div>
        ) : (
          <div className="w-80 p-5">
            <h3 className="font-medium text-sm">Three files changed</h3>
            <p className="mt-2 text-muted-foreground text-sm leading-6">
              One persistent surface grows around its center while the consumer
              changes the content inside it.
            </p>
          </div>
        )}
      </MorphSurface.Root>
    ),
  },

  "code-block": {
    controls: [
      {
        type: "toggle",
        prop: "showLineNumbers",
        label: "Line numbers",
        default: true,
      },
    ],
    render: (v) => (
      <CodeBlock
        files={[
          {
            id: "typescript",
            label: "TypeScript",
            language: "tsx",
            code: `export function greet(name: string) {\n  return "Hello, " + name;\n}`,
            showLineNumbers: v.showLineNumbers as boolean,
          },
          {
            id: "javascript",
            label: "JavaScript",
            language: "jsx",
            code: `export function greet(name) {\n  return "Hello, " + name;\n}`,
            showLineNumbers: v.showLineNumbers as boolean,
          },
        ]}
      />
    ),
  },
  "spotlight-card": {
    controls: [
      {
        type: "slider",
        prop: "spotlightSize",
        label: "Spotlight size (px)",
        min: 100,
        max: 600,
        step: 10,
        default: 350,
      },
      {
        type: "color",
        prop: "spotlightColor",
        label: "Spotlight color",
        default: "rgba(56,189,248,0.25)",
      },
      {
        type: "toggle",
        prop: "disabled",
        label: "Disable effect",
        default: false,
      },
    ],
    render: (v) => (
      <SpotlightCard
        spotlightSize={v.spotlightSize as number}
        spotlightColor={v.spotlightColor as string}
        disabled={v.disabled as boolean}
        className="max-w-sm"
      >
        <h3 className="font-semibold text-foreground text-lg">
          Spotlight Card
        </h3>
        <p className="mt-2 text-muted-foreground text-sm">
          Move your cursor across the card to reveal the spotlight.
        </p>
      </SpotlightCard>
    ),
  },
  "physics-scene": {
    controls: [
      {
        type: "slider",
        prop: "gravityY",
        label: "Gravity",
        min: 0.1,
        max: 1.4,
        step: 0.05,
        default: 0.72,
      },
      {
        type: "slider",
        prop: "restitution",
        label: "Bounce",
        min: 0,
        max: 0.9,
        step: 0.05,
        default: 0.32,
      },
      {
        type: "slider",
        prop: "collisionForce",
        label: "Impact force",
        min: 0,
        max: 1.75,
        step: 0.05,
        default: 1,
      },
      {
        type: "slider",
        prop: "friction",
        label: "Friction",
        min: 0,
        max: 0.3,
        step: 0.01,
        default: 0.08,
      },
      {
        type: "toggle",
        prop: "paused",
        label: "Pause physics",
        default: false,
      },
    ],
    render: (v) => (
      <PhysicsScene
        className="h-96 w-full"
        collisionForce={v.collisionForce as number}
        friction={v.friction as number}
        gravity={{ x: 0, y: v.gravityY as number }}
        paused={v.paused as boolean}
        restitution={v.restitution as number}
      >
        <PhysicsBody
          aria-hidden="true"
          shape="circle"
          size={110}
          position={{ x: 64, y: 66 }}
          className="bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/physics-scence/OSS%20Sticker%20Next%20Dark.svg')",
          }}
        />
        <PhysicsBody
          aria-hidden="true"
          shape="circle"
          size={114}
          position={{ x: 176, y: 64 }}
          className="bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/physics-scence/OSS%20Sticker%20Nitro.svg')",
          }}
        />
        <PhysicsBody
          aria-hidden="true"
          shape="rectangle"
          width={138}
          height={100}
          position={{ x: 286, y: 64 }}
          className="bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/physics-scence/OSS%20Sticker%20Nuxt.svg')",
          }}
        />
        <PhysicsBody
          aria-hidden="true"
          shape="circle"
          size={110}
          position={{ x: 74, y: 182 }}
          className="bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/physics-scence/OSS%20Sticker%20Next%20Dark.svg')",
          }}
        />
        <PhysicsBody
          aria-hidden="true"
          shape="rectangle"
          width={93}
          height={112}
          position={{ x: 188, y: 180 }}
          className="bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/physics-scence/OSS%20Sticker%20Svelte.svg')",
          }}
        />
        <PhysicsBody
          aria-hidden="true"
          shape="circle"
          size={114}
          position={{ x: 294, y: 180 }}
          className="bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/physics-scence/OSS%20Sticker%20Nitro.svg')",
          }}
        />
        <PhysicsBody
          aria-hidden="true"
          shape="rectangle"
          width={138}
          height={100}
          position={{ x: 118, y: 292 }}
          className="bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/physics-scence/OSS%20Sticker%20Nuxt.svg')",
          }}
        />
        <PhysicsBody
          aria-hidden="true"
          shape="polygon"
          size={118}
          position={{ x: 256, y: 292 }}
          className="bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/physics-scence/OSS%20Sticker%20Turborepo.svg')",
          }}
        />
      </PhysicsScene>
    ),
  },
  "magnetic-dock": {
    controls: [
      {
        type: "slider",
        prop: "magnification",
        label: "Magnification",
        min: 1,
        max: 2.2,
        step: 0.05,
        default: 1.65,
      },
      {
        type: "slider",
        prop: "distance",
        label: "Pointer distance",
        min: 72,
        max: 220,
        step: 4,
        default: 140,
      },
      {
        type: "slider",
        prop: "itemSize",
        label: "Item size",
        min: 40,
        max: 64,
        step: 2,
        default: 48,
      },
    ],
    render: (v) => (
      <MagneticDockDemo
        distance={v.distance as number}
        itemSize={v.itemSize as number}
        magnification={v.magnification as number}
      />
    ),
  },
  "notification-stack": {
    controls: [
      {
        type: "slider",
        prop: "maxVisible",
        label: "Visible notifications",
        min: 1,
        max: 4,
        step: 1,
        default: 4,
      },
    ],
    render: (v) => (
      <NotificationStackDemo maxVisible={v.maxVisible as number} />
    ),
  },
  "command-palette-preview": {
    controls: [
      {
        type: "text",
        prop: "placeholder",
        label: "Search placeholder",
        default: "Search commands...",
      },
    ],
    render: (v) => (
      <CommandPalettePreviewDemo placeholder={v.placeholder as string} />
    ),
  },
  "animated-segmented-control": {
    controls: [],
    render: () => <AnimatedSegmentedControlDemo />,
  },
  "smart-breadcrumbs": {
    controls: [
      {
        type: "slider",
        prop: "collapseAt",
        label: "Collapse at",
        min: 4,
        max: 6,
        step: 1,
        default: 4,
      },
    ],
    render: (values) => (
      <div className="flex min-h-56 w-full items-center justify-center px-4 py-12">
        <SmartBreadcrumbs
          collapseAt={values.collapseAt as number}
          items={[
            { label: "Sona UI", href: "/" },
            { label: "Documentation", href: "/docs/installation" },
            { label: "Components", href: "/components" },
            { label: "Navigation", href: "/docs/fluid-tabs" },
            { label: "Smart Breadcrumbs" },
          ]}
        />
      </div>
    ),
  },
  "expandable-data-card": {
    controls: [
      {
        type: "text",
        prop: "title",
        label: "Metric title",
        default: "Total revenue",
      },
    ],
    render: (values) => (
      <div className="flex min-h-80 w-full items-start justify-center px-5 py-14">
        <RevenueDataCard title={values.title as string} />
      </div>
    ),
  },
  "github-star-history": {
    controls: [
      {
        type: "slider",
        prop: "height",
        label: "Chart height (px)",
        min: 220,
        max: 420,
        step: 10,
        default: 280,
      },
      {
        type: "color",
        prop: "color",
        label: "Series color",
        default: "#8b5cf6",
      },
      {
        type: "toggle",
        prop: "showChange",
        label: "Show recorded change",
        default: true,
      },
      {
        type: "toggle",
        prop: "animated",
        label: "Animate reveal",
        default: true,
      },
    ],
    render: (v) => (
      <GitHubStarHistory
        className="max-w-3xl"
        data={playgroundStarHistory}
        repository="sonacode/sona-ui"
        height={v.height as number}
        color={v.color as string}
        showChange={v.showChange as boolean}
        animated={v.animated as boolean}
      />
    ),
  },
  "testimonial-card": {
    controls: [
      {
        type: "select",
        prop: "depth",
        label: "Hover depth",
        options: [
          { label: "None", value: "none" },
          { label: "Subtle", value: "subtle" },
        ],
        default: "none",
      },
      {
        type: "toggle",
        prop: "showEyebrow",
        label: "Show eyebrow",
        default: true,
      },
      {
        type: "slider",
        prop: "rating",
        label: "Rating",
        min: 0,
        max: 5,
        step: 1,
        default: 5,
      },
    ],
    render: (v) => (
      <TestimonialCard
        authorName="Avery Chen"
        authorMeta="Product Designer, Linear"
        avatarAlt="Avery Chen"
        eyebrow={v.showEyebrow ? "Customer story" : undefined}
        rating={v.rating as number}
        depth={v.depth as "none" | "subtle"}
      >
        Sona UI gave us a thoughtful baseline without making the product feel
        assembled from generic parts.
      </TestimonialCard>
    ),
  },
  "text-highlight": {
    controls: [
      {
        type: "select",
        prop: "variant",
        label: "Variant",
        options: [
          { label: "Marker", value: "marker" },
          { label: "Underline", value: "underline" },
          { label: "Block", value: "block" },
        ],
        default: "marker",
      },
      {
        type: "select",
        prop: "trigger",
        label: "Trigger",
        options: [
          { label: "In view", value: "in-view" },
          { label: "Immediate", value: "immediate" },
        ],
        default: "in-view",
      },
      {
        type: "color",
        prop: "color",
        label: "Color",
        default: "#facc15",
      },
    ],
    render: (v) => (
      <p className="max-w-sm text-center text-2xl font-medium leading-tight">
        Details should{" "}
        <TextHighlight
          variant={v.variant as "marker" | "underline" | "block"}
          trigger={v.trigger as "immediate" | "in-view"}
          color={v.color as string}
        >
          feel obvious
        </TextHighlight>
        .
      </p>
    ),
  },

  "hold-to-delete-button": {
    controls: [
      {
        type: "text",
        prop: "label",
        label: "Button label",
        default: "Hold To Delete",
      },
      {
        type: "slider",
        prop: "holdDuration",
        label: "Hold duration (ms)",
        min: 500,
        max: 5000,
        step: 100,
        default: 2000,
      },
    ],
    render: (v) => (
      <div className="flex items-center justify-center py-12">
        <HoldToDeleteButton
          label={(v.label as string) || "Hold To Delete"}
          holdDuration={v.holdDuration as number}
        />
      </div>
    ),
  },

  "fan-menu": {
    controls: [
      {
        type: "select",
        prop: "layout",
        label: "Layout",
        options: [
          { label: "Arc", value: "arc" },
          { label: "Fan", value: "fan" },
        ],
        default: "arc",
      },
      {
        type: "toggle",
        prop: "pressToSelect",
        label: "Press, slide, release",
        default: true,
      },
      {
        type: "slider",
        prop: "stiffness",
        label: "Spring stiffness",
        min: 100,
        max: 800,
        step: 20,
        default: 420,
      },
      {
        type: "slider",
        prop: "damping",
        label: "Spring damping",
        min: 10,
        max: 60,
        step: 2,
        default: 32,
      },
    ],
    render: (v) => (
      <FanMenu
        layout={v.layout as "arc" | "fan"}
        pressToSelect={v.pressToSelect as boolean}
        stiffness={v.stiffness as number}
        damping={v.damping as number}
        items={[
          { label: "Document", icon: FileText, width: 196 },
          { label: "Learning", icon: BookOpen, width: 180 },
          { label: "Music", icon: Music, width: 164 },
          { label: "Video", icon: Clapperboard, width: 160 },
          { label: "Image", icon: ImageIcon, width: 156 },
        ]}
      />
    ),
  },

  "arc-carousel": {
    controls: [
      { type: "toggle", prop: "autoplay", label: "Autoplay", default: false },
      {
        type: "slider",
        prop: "interval",
        label: "Interval (ms)",
        min: 1500,
        max: 8000,
        step: 250,
        default: 3500,
      },
      {
        type: "slider",
        prop: "visibleCount",
        label: "Thumbnails on arc",
        min: 1,
        max: 4,
        step: 1,
        default: 3,
      },
      {
        type: "select",
        prop: "side",
        label: "Arc side",
        options: [
          { label: "Right", value: "right" },
          { label: "Left", value: "left" },
        ],
        default: "right",
      },
      {
        type: "slider",
        prop: "stiffness",
        label: "Spring stiffness",
        min: 60,
        max: 400,
        step: 10,
        default: 170,
      },
      {
        type: "slider",
        prop: "damping",
        label: "Spring damping",
        min: 10,
        max: 50,
        step: 1,
        default: 26,
      },
    ],
    render: (v) => (
      <ArcCarousel
        autoplay={v.autoplay as boolean}
        interval={v.interval as number}
        visibleCount={v.visibleCount as number}
        side={v.side as "left" | "right"}
        stiffness={v.stiffness as number}
        damping={v.damping as number}
        label="Outdoor stories"
        items={[
          {
            alt: "A hiker in a blue rain jacket looking over misty hills",
            image:
              "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=85",
          },
          {
            alt: "Warm light over a foggy mountain ridge",
            image:
              "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85",
          },
          {
            alt: "A cyclist riding along a coastal road",
            image:
              "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=900&q=85",
          },
          {
            alt: "A lake reflecting snowy peaks at dawn",
            image:
              "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=85",
          },
        ]}
      />
    ),
  },

  "split-text": {
    controls: [
      {
        type: "select",
        prop: "variant",
        label: "Split by",
        options: [
          { label: "Words", value: "words" },
          { label: "Characters", value: "chars" },
          { label: "Lines", value: "lines" },
        ],
        default: "words",
      },
      {
        type: "slider",
        prop: "stagger",
        label: "Stagger (s)",
        min: 0,
        max: 0.5,
        step: 0.05,
        default: 0.2,
      },
      {
        type: "slider",
        prop: "duration",
        label: "Duration (s)",
        min: 0.2,
        max: 2,
        step: 0.1,
        default: 0.4,
      },
      {
        type: "toggle",
        prop: "mask",
        label: "Mask (reveal from behind an edge)",
        default: true,
      },
    ],
    render: (v) => (
      <SplitText
        // Remount on control change so the reveal replays.
        key={`${v.variant}-${v.stagger}-${v.duration}-${v.mask}`}
        variant={v.variant as "chars" | "words" | "lines"}
        mask={v.mask as boolean}
        animationProps={{
          stagger: v.stagger as number,
          duration: v.duration as number,
        }}
        className="max-w-md text-center"
      >
        <h2 className="font-semibold text-3xl text-foreground">
          Split and reveal your text with GSAP.
        </h2>
      </SplitText>
    ),
  },
  "image-trail": {
    controls: [
      {
        type: "select",
        prop: "variant",
        label: "Variant",
        options: [
          { label: "Scale", value: "scale" },
          { label: "Fade", value: "fade" },
          { label: "Blur", value: "blur" },
          { label: "Rise", value: "rise" },
          { label: "Tilt", value: "tilt" },
        ],
        default: "scale",
      },
      {
        type: "slider",
        prop: "threshold",
        label: "Spawn distance (px)",
        min: 20,
        max: 200,
        step: 10,
        default: 80,
      },
      {
        type: "slider",
        prop: "maxImages",
        label: "Max images",
        min: 3,
        max: 16,
        step: 1,
        default: 8,
      },
      {
        type: "slider",
        prop: "lifetime",
        label: "Lifetime (ms)",
        min: 300,
        max: 2000,
        step: 100,
        default: 600,
      },
    ],
    render: (v) => (
      <ImageTrail
        images={[
          "https://picsum.photos/id/1015/300/200",
          "https://picsum.photos/id/1025/300/200",
          "https://picsum.photos/id/1035/300/200",
          "https://picsum.photos/id/1043/300/200",
          "https://picsum.photos/id/1050/300/200",
          "https://picsum.photos/id/1062/300/200",
        ]}
        variant={v.variant as "scale" | "fade" | "blur" | "rise" | "tilt"}
        threshold={v.threshold as number}
        maxImages={v.maxImages as number}
        lifetime={v.lifetime as number}
        className="h-full min-h-[50vh] w-full flex items-center justify-center"
      >
        <div className="flex h-full w-full items-center justify-center">
          <span className="pointer-events-none font-medium text-lg text-muted-foreground">
            Move your cursor here
          </span>
        </div>
      </ImageTrail>
    ),
  },
  marquee: {
    controls: [
      {
        type: "slider",
        prop: "speed",
        label: "Speed (px/s) — higher is faster",
        min: 20,
        max: 400,
        step: 10,
        default: 80,
      },
      {
        type: "toggle",
        prop: "pauseOnHover",
        label: "Pause on hover",
        default: false,
      },
      {
        type: "toggle",
        prop: "scrollVelocity",
        label: "React to scroll velocity",
        default: false,
      },
    ],
    render: (v) => (
      <Marquee
        speed={v.speed as number}
        pauseOnHover={v.pauseOnHover as boolean}
        scrollVelocity={v.scrollVelocity as boolean}
        gap="3rem"
      >
        <div className="flex gap-x-12 items-center font-medium text-foreground text-lg">
          {["Next.js", "React", "TypeScript", "Tailwind", "Motion"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </Marquee>
    ),
  },
  "radial-card-marquee": {
    controls: [
      {
        type: "slider",
        prop: "speed",
        label: "Orbit speed (cards/s)",
        min: 0,
        max: 0.5,
        step: 0.01,
        default: 0.2,
      },
      {
        type: "select",
        prop: "direction",
        label: "Direction",
        options: [
          { label: "Forward", value: "forward" },
          { label: "Reverse", value: "reverse" },
        ],
        default: "forward",
      },
      {
        type: "toggle",
        prop: "pauseOnHover",
        label: "Pause on hover",
        default: true,
      },
      {
        type: "toggle",
        prop: "paused",
        label: "Pause orbit",
        default: false,
      },
    ],
    render: (v) => (
      <RadialCardMarquee
        items={radialCardMarqueeItems}
        speed={v.speed as number}
        direction={v.direction as "forward" | "reverse"}
        pauseOnHover={v.pauseOnHover as boolean}
        paused={v.paused as boolean}
      />
    ),
  },
  "swipe-action-row": {
    controls: [
      {
        type: "slider",
        prop: "threshold",
        label: "Open threshold",
        min: 0.2,
        max: 0.8,
        step: 0.05,
        default: 0.5,
      },
      {
        type: "toggle",
        prop: "disabled",
        label: "Disable gesture",
        default: false,
      },
    ],
    render: (v) => (
      <SwipeActionRowPlayground
        threshold={v.threshold as number}
        disabled={v.disabled as boolean}
      />
    ),
  },
};
