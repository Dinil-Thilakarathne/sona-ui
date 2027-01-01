import { retiredComponentSlugs } from "../config/retired-components";

export type AgentResourceCategory =
  | "components"
  | "effects"
  | "text"
  | "shaders"
  | "foundations";

export type AgentResourceStatus = "stable" | "preview" | "deprecated";

export type AgentResourceMetadata = {
  name: string;
  title: string;
  category: AgentResourceCategory;
  status: AgentResourceStatus;
  summary: string;
  docsSlug: string;
  keywords: string[];
  useWhen: string[];
  avoidWhen: string[];
  capabilities: string[];
  accessibility: string[];
  motion: {
    purpose: string;
    reducedMotion: string;
  };
  related?: string[];
};

/**
 * The first agent-readable metadata slice. Keep this source independent from
 * generated registry artifacts so the contract can be validated before it is
 * expanded to the rest of the catalog.
 */
const allAgentResourceMetadata = {
  "morph-surface": {
    name: "morph-surface",
    title: "Morph Surface",
    category: "foundations",
    status: "preview",
    summary:
      "An unstyled layout primitive that preserves one surface while switching between differently sized consumer-owned views.",
    docsSlug: "morph-surface",
    keywords: [
      "morph",
      "surface",
      "layout",
      "resize",
      "continuity",
      "primitive",
    ],
    useWhen: [
      "Two or more interface states should feel like one surface changing shape rather than separate panels appearing and disappearing.",
      "The consumer needs to retain ownership of content, styling, state, focus behavior, and domain actions.",
    ],
    avoidWhen: [
      "The states do not share a spatial identity, such as navigation between unrelated pages.",
      "A semantic disclosure, dialog, tooltip, or menu primitive is required instead of layout continuity alone.",
    ],
    capabilities: [
      "Single persistent surface API",
      "Measured center-origin width and height transitions",
      "One persistent content wrapper with state-driven consumer content",
      "Consumer-owned content and visual treatment",
      "Configurable surface transition, content transition, scale, and origin",
      "System, forced, or disabled reduced-motion behavior",
      "State exposed through data attributes",
    ],
    accessibility: [
      "Follows prefers-reduced-motion by default.",
      "Only the consumer's current content is rendered inside the surface.",
      "Consumers remain responsible for focus restoration, labels, and meaningful state announcements.",
    ],
    motion: {
      purpose:
        "Preserve spatial continuity by growing and shrinking one surface and its changing content around a shared transform origin.",
      reducedMotion:
        "Apply the active view and its dimensions immediately without a layout transition.",
    },
    related: ["schedule-chip", "live-activity", "expanding-action"],
  },
  "floating-viewer": {
    name: "floating-viewer",
    title: "Floating Viewer",
    category: "components",
    status: "preview",
    summary:
      "A persistent in-page media surface that can detach into a bounded, corner-snapping floating viewer without restarting its content.",
    docsSlug: "floating-viewer",
    keywords: [
      "media",
      "video",
      "picture in picture",
      "floating",
      "tutorial",
      "reference",
    ],
    useWhen: [
      "Reference media should remain visible while the user works elsewhere on the same page.",
      "A single media instance must survive transitions between inline and floating positions.",
    ],
    avoidWhen: [
      "The media should continue outside the current browser tab or page, which requires the browser Picture-in-Picture API.",
      "The interface needs multiple independently managed floating windows.",
    ],
    capabilities: [
      "Automatic viewport-based detachment",
      "Explicit float, move, restore, and close controls",
      "Pointer dragging with nearest-corner snapping",
      "Viewport-bound positioning and resize handling",
      "Persistent child content without remounting",
    ],
    accessibility: [
      "Every drag outcome is available through visible buttons.",
      "The floating surface is exposed as a labeled region.",
      "Restore brings the inline origin back into view.",
      "Consumers retain responsibility for accessible media controls and captions.",
    ],
    motion: {
      purpose:
        "Preserve the spatial relationship between inline media and its temporary floating position.",
      reducedMotion:
        "Apply detach, restore, and corner changes immediately without spring movement or smooth scrolling.",
    },
    related: ["lightbox", "live-activity", "animated-dialog"],
  },
  "schedule-chip": {
    name: "schedule-chip",
    title: "Schedule Chip",
    category: "components",
    status: "preview",
    summary:
      "A readable schedule summary that expands in place into a reversible date, time, and timezone editing transaction.",
    docsSlug: "schedule-chip",
    keywords: [
      "schedule",
      "date",
      "time",
      "timezone",
      "reminder",
      "publishing",
    ],
    useWhen: [
      "A schedule should be editable directly from its readable summary.",
      "People need to reschedule a reminder, post, or appointment without leaving the current context.",
    ],
    avoidWhen: [
      "The workflow needs a full calendar engine or recurring schedule builder.",
      "A static date label or a single native date input is sufficient.",
    ],
    capabilities: [
      "In-place summary-to-editor morph",
      "Separate committed and draft schedule values",
      "Consumer-defined presets, formatting, validation, and async persistence",
      "Explicit clear, cancel, and apply actions",
    ],
    accessibility: [
      "The compact state is a native button with a descriptive accessible label.",
      "The editor labels date, time, and timezone separately and announces validation or persistence errors.",
      "Escape cancels the draft and focus returns to the compact trigger.",
    ],
    motion: {
      purpose:
        "Keep the readable schedule connected to its editing controls as one surface expands and contracts.",
      reducedMotion:
        "Replace geometry and content animation with immediate state changes while retaining focus management and feedback.",
    },
    related: ["expanding-action", "animated-dialog", "assignment-cluster"],
  },
  chip: {
    name: "chip",
    title: "Chip",
    category: "foundations",
    status: "stable",
    summary:
      "A compact, noninteractive annotation for labels, categories, and semantic status.",
    docsSlug: "chip",
    keywords: ["chip", "badge", "tag", "status", "label"],
    useWhen: [
      "A compact status, category, or metadata label needs a clear semantic tone.",
      "A label needs optional icon content without becoming a button or filter control.",
    ],
    avoidWhen: [
      "The label needs click, selection, removal, or keyboard interaction semantics.",
      "A full alert, message, or progress indicator would better communicate the state.",
    ],
    capabilities: [
      "Neutral, success, warning, and danger semantic tones",
      "Soft, solid, and outline surface variants",
      "Composable icon and label slots",
    ],
    accessibility: [
      "Renders as a noninteractive span so it does not enter the tab order.",
      "Semantic tone is paired with text or optional icon content rather than color alone.",
    ],
    motion: {
      purpose:
        "Remain stable metadata so repeated status labels do not compete with the surrounding content.",
      reducedMotion:
        "Uses no motion, so its meaning and layout remain unchanged when reduced motion is preferred.",
    },
    related: ["button", "schedule-chip", "animated-switch"],
  },
  "assignment-cluster": catalogEntry(
    "assignment-cluster",
    "Assignment Cluster",
    "components",
    "A compact responsibility summary with an accessible people picker and reversible assignment draft.",
    ["assignment", "people picker", "reviewers"],
  ),
  "live-activity": {
    name: "live-activity",
    title: "Live Activity",
    category: "components",
    status: "preview",
    summary:
      "A composable ongoing activity surface with compact and expanded views, shared visual identities, and touch gestures.",
    docsSlug: "live-activity",
    keywords: [
      "activity",
      "progress",
      "upload",
      "export",
      "recording",
      "shared element",
      "touch",
    ],
    useWhen: [
      "An ongoing upload, export, or recording needs a compact summary and optional details.",
      "Consumers need to compose both layouts and connect corresponding visual elements.",
    ],
    avoidWhen: [
      "A toast or simple disclosure is sufficient.",
      "The surface requires modal focus trapping or automatic viewport collision detection.",
    ],
    capabilities: [
      "Compound Root, Surface, Compact, Expanded, Shared, Trigger, Close, and Handle API",
      "Controlled or uncontrolled expansion",
      "Downward and upward expansion with logical horizontal alignment",
      "Continuous touch gestures on explicit controls",
      "Matching Shared IDs scoped to each Root",
    ],
    accessibility: [
      "Native buttons expose expanded state and panel association.",
      "Inactive views remain mounted but are inert and hidden from assistive technology.",
      "Escape collapses; focus transfers only when it was inside the outgoing view.",
      "Consumers provide activity announcements, progress semantics, and unique DOM IDs in each view.",
    ],
    motion: {
      purpose:
        "Preserve activity identity while the measured shell and shared visual elements move between consumer layouts.",
      reducedMotion:
        "Immediately apply expansion changes while retaining touch gestures and explicit controls. Keyboard activation is immediate.",
    },
    related: ["expanding-action", "accordion", "animated-dialog"],
  },
  "fluid-tabs": {
    name: "fluid-tabs",
    title: "Fluid Tabs",
    category: "components",
    status: "stable",
    summary:
      "An accessible tab selector for switching related views while preserving spatial continuity with a shared active surface.",
    docsSlug: "fluid-tabs",
    keywords: ["tabs", "navigation", "segmented content", "settings"],
    useWhen: [
      "The interface switches between a small set of related views.",
      "The active selection should feel spatially connected to the previous selection.",
    ],
    avoidWhen: [
      "The interface needs deep navigation rather than local view switching.",
      "There are too many options for a compact tab list.",
    ],
    capabilities: [
      "Base UI tab primitives",
      "Controlled and uncontrolled selection",
      "Capsule and underline variants",
      "Keyboard navigation",
    ],
    accessibility: [
      "Uses semantic tab roles and keyboard navigation through Base UI.",
      "Keep each tab label descriptive and preserve visible focus styles.",
    ],
    motion: {
      purpose:
        "Connect the previous and next selections with a shared active surface.",
      reducedMotion:
        "The active surface should switch without spatial animation.",
    },
    related: ["animated-tabs", "expandable-tabs"],
  },
  "animated-dialog": {
    name: "animated-dialog",
    title: "Animated Dialog",
    category: "components",
    status: "stable",
    summary:
      "A composable dialog for focused decisions or short tasks, with direction-aware enter and exit motion.",
    docsSlug: "animated-dialog",
    keywords: ["dialog", "modal", "confirmation", "focused task", "overlay"],
    useWhen: [
      "The user must complete or confirm a focused task without leaving the current page.",
      "The content needs an accessible modal boundary and explicit dismissal behavior.",
    ],
    avoidWhen: [
      "The content is essential to the page and should not be hidden behind an overlay.",
      "A lightweight disclosure or popover is sufficient.",
    ],
    capabilities: [
      "Base UI dialog primitives",
      "Controlled open state",
      "Direction-aware enter and exit motion",
      "Reduced-motion support",
    ],
    accessibility: [
      "Preserves dialog semantics, focus management, and keyboard dismissal through Base UI.",
      "Provide an accessible title and description for every dialog instance.",
    ],
    motion: {
      purpose: "Explain the dialog's relationship to the triggering surface.",
      reducedMotion:
        "Remove transform and opacity choreography while preserving the modal state change.",
    },
    related: ["animated-dropdown", "accordion"],
  },
  "mesh-gradient-shader": {
    name: "mesh-gradient-shader",
    title: "Mesh Gradient Shader",
    category: "shaders",
    status: "stable",
    summary:
      "A decorative animated color field for expressive backgrounds, powered by Paper Design Shaders.",
    docsSlug: "mesh-gradient-shader",
    keywords: ["shader", "background", "gradient", "hero", "decorative motion"],
    useWhen: [
      "A visual surface needs atmospheric depth behind readable foreground content.",
      "The experience can afford a WebGL-based decorative effect.",
    ],
    avoidWhen: [
      "The effect would compete with primary content or reduce text contrast.",
      "The target device or environment cannot reliably support the shader dependency.",
    ],
    capabilities: [
      "Paper Design Shaders integration",
      "Animated color spots and organic distortion",
      "Configurable visual composition",
    ],
    accessibility: [
      "Treat as decorative and keep meaningful content outside the shader canvas.",
      "Verify foreground contrast against the complete animated background.",
    ],
    motion: {
      purpose:
        "Add slow atmospheric depth without becoming the page's primary action.",
      reducedMotion:
        "Use a static composition or disable the animated shader for reduced-motion users.",
    },
  },
} satisfies Record<string, AgentResourceMetadata>;

function catalogEntry(
  name: string,
  title: string,
  category: AgentResourceCategory,
  summary: string,
  keywords: string[],
): AgentResourceMetadata {
  const decorative = category === "effects" || category === "shaders";
  return {
    name,
    title,
    category,
    status: "stable",
    summary,
    docsSlug: name,
    keywords,
    useWhen: [summary],
    avoidWhen: [
      decorative
        ? "The effect would compete with meaningful content or reduce readability."
        : "The interaction does not match the component's focused responsibility.",
    ],
    capabilities: ["Source-owned Sona UI component", "Semantic theme tokens"],
    accessibility: [
      "Preserve the component's documented semantic structure, keyboard behavior, and visible focus state.",
    ],
    motion: {
      purpose: decorative
        ? "Add restrained visual depth without competing with the primary task."
        : "Communicate state, continuity, or feedback at the point of interaction.",
      reducedMotion: decorative
        ? "Use a static or reduced visual treatment when motion is not preferred."
        : "Reduce nonessential choreography while preserving the state change and feedback.",
    },
  };
}

Object.assign(allAgentResourceMetadata, {
  "animated-dropdown": catalogEntry(
    "animated-dropdown",
    "Animated Dropdown",
    "components",
    "An accessible dropdown menu for choosing or revealing related actions with origin-aware enter motion.",
    ["dropdown", "menu", "actions"],
  ),
  "animated-switch": catalogEntry(
    "animated-switch",
    "Animated Switch",
    "components",
    "An iOS-inspired switch for immediate binary settings with tactile press feedback, blocked-state cues, and optional thumb drag.",
    ["switch", "toggle", "boolean setting", "drag interaction", "error state"],
  ),
  button: catalogEntry(
    "button",
    "Button",
    "components",
    "A simple action button with subtle press feedback and reduced-motion support.",
    ["button", "cta", "action"],
  ),
  "dot-orbit-shader": catalogEntry(
    "dot-orbit-shader",
    "Dot Orbit Shader",
    "shaders",
    "An animated field of orbiting dots for decorative surfaces and expressive backgrounds.",
    ["shader", "dots", "background"],
  ),
  "magnetic-button": catalogEntry(
    "magnetic-button",
    "Magnetic Button",
    "effects",
    "A bounded pointer-aware wrapper that adds restrained magnetic pull around an interactive element.",
    ["magnetic", "pointer", "hover"],
  ),
  "animated-tabs": catalogEntry(
    "animated-tabs",
    "Animated Tabs",
    "components",
    "A keyboard-accessible tab selector with controlled state, disabled items, and a shared hover indicator.",
    ["tabs", "navigation", "hover"],
  ),
  "expanding-action": {
    name: "expanding-action",
    title: "Expanding Action",
    category: "components",
    status: "stable",
    summary:
      "A compact action that transforms in place to reveal two to four related choices while preserving context.",
    docsSlug: "expanding-action",
    keywords: ["action", "choices", "compact", "expanding"],
    useWhen: [
      "A compact trigger should reveal two to four closely related choices in place.",
      "The choices should remain visually connected to the action that revealed them.",
    ],
    avoidWhen: [
      "The choices perform navigation or require a long menu.",
      "The interaction contains a destructive action that needs deliberate confirmation.",
    ],
    capabilities: [
      "Controlled and uncontrolled expanded state",
      "Disabled trigger and choice support",
      "Keyboard-accessible button semantics",
      "Shared-surface transition between trigger and choices",
    ],
    accessibility: [
      "Uses button semantics and visible keyboard focus states for the trigger, back control, and choices.",
      "Keep choice labels specific enough to describe the resulting action.",
    ],
    motion: {
      purpose:
        "Preserve spatial continuity as one compact action transforms into its related choices.",
      reducedMotion:
        "Respect the user's reduced-motion preference while preserving the expanded and collapsed state change.",
    },
  },
  "activity-graph": {
    name: "activity-graph",
    title: "Activity Graph",
    category: "components",
    status: "stable",
    summary:
      "A keyboard-accessible calendar heatmap with normalized intensity levels and an interruptible shared focus surface.",
    docsSlug: "activity-graph",
    keywords: ["activity", "calendar", "heatmap", "contributions"],
    useWhen: [
      "Daily activity needs to be compared across a calendar range.",
      "People need keyboard access to individual days and their values.",
    ],
    avoidWhen: [
      "The data does not have a meaningful daily time dimension.",
      "Precise trend comparison would be clearer in a chart or table.",
    ],
    capabilities: [
      "Normalized intensity levels",
      "Controlled day selection",
      "Custom metadata and tooltip content",
      "Roving keyboard focus",
    ],
    accessibility: [
      "Supports visual-direction arrow keys, Home, End, Enter, and Space.",
      "Provides a range summary and larger targets for coarse pointers.",
    ],
    motion: {
      purpose:
        "Move a shared focus surface between days without obscuring the selected value.",
      reducedMotion:
        "Update the focus state immediately without spatial interpolation.",
    },
  },
  "search-select": {
    name: "search-select",
    title: "Search Select",
    category: "components",
    status: "preview",
    summary:
      "A single-choice select with a search field in its panel, built on Base UI Combobox, with a trigger-width popover, a bottom sheet on narrow screens, and an interruptible shared highlight.",
    docsSlug: "search-select",
    keywords: ["select", "combobox", "search", "dropdown", "picker", "form"],
    useWhen: [
      "One value must be chosen from a list long enough that scanning it is slow, such as districts, people or countries.",
      "The same control must work with a pointer, a keyboard and a thumb on a phone.",
    ],
    avoidWhen: [
      "There are only a few choices that are better shown all at once as radios or tabs.",
      "More than one value must be chosen, or free text must be accepted.",
    ],
    capabilities: [
      "Search field inside the panel with live filtering",
      "Controlled and uncontrolled value and open state",
      "Panel width matches the trigger and can be overridden",
      "Bottom sheet below a configurable breakpoint",
      "Disabled items and an empty state",
    ],
    accessibility: [
      "Uses Base UI Combobox semantics: combobox input, listbox, options and active descendant.",
      "Arrow keys move, Enter chooses, Escape closes and returns focus to the trigger.",
      "Options reach a 44px target on coarse pointers and the search field stays 16px on phones to avoid zoom.",
    ],
    motion: {
      purpose:
        "Open the panel from the trigger, glide one highlight between options, and let the remaining options settle as the search narrows the list.",
      reducedMotion:
        "Skip scaling, sliding and layout glides; the panel and highlight change state immediately.",
    },
    related: ["animated-dropdown", "fluid-tabs"],
  },
  "avatar-showcase": {
    name: "avatar-showcase",
    title: "Avatar Showcase",
    category: "effects",
    status: "stable",
    summary:
      "A recording-friendly avatar strip with count-aware pacing, deterministic sampling, staggered lanes, and reduced-motion support.",
    docsSlug: "avatar-showcase",
    keywords: ["avatars", "community", "people", "social proof"],
    useWhen: [
      "An ordered group of people should be presented as a moving visual strip.",
      "A recent sample needs to represent a larger community count.",
    ],
    avoidWhen: [
      "Every person must remain individually readable or directly actionable.",
      "Motion would distract from the page's primary task.",
    ],
    capabilities: [
      "Count-aware pacing",
      "Deterministic avatar sampling",
      "Configurable staggered lanes",
      "Static reduced-motion presentation",
    ],
    accessibility: [
      "Provide a name for each person whenever it is available.",
      "Reduced-motion preferences show a static readable avatar group.",
    ],
    motion: {
      purpose:
        "Convey the scale and activity of a community with restrained lane movement.",
      reducedMotion:
        "Replace the moving lanes with a static readable avatar group.",
    },
  },
  "fluid-slider": {
    name: "fluid-slider",
    title: "Fluid Slider",
    category: "components",
    status: "stable",
    summary:
      "A labeled Base UI range control with direct surface selection, a draggable indicator, and restrained boundary resistance.",
    docsSlug: "fluid-slider",
    keywords: ["slider", "range", "numeric value", "input"],
    useWhen: [
      "A numeric value benefits from direct continuous adjustment.",
      "Reference marks or formatted values help explain meaningful thresholds.",
    ],
    avoidWhen: [
      "The value must be entered with exact precision more efficiently as text.",
      "The options are discrete named choices rather than a numeric range.",
    ],
    capabilities: [
      "Controlled and uncontrolled values",
      "Drag and direct track selection",
      "Reference marks and formatted values",
      "Form integration through Base UI",
    ],
    accessibility: [
      "Uses Base UI range semantics and keyboard controls.",
      "Keeps the semantic value within constraints while visual resistance remains decorative.",
    ],
    motion: {
      purpose:
        "Provide tactile feedback during direct manipulation and at range boundaries.",
      reducedMotion:
        "Keep keyboard and value updates immediate and remove nonessential resistance motion.",
    },
  },
  "fluid-tooltip": {
    name: "fluid-tooltip",
    title: "Fluid Tooltip",
    category: "components",
    status: "stable",
    summary:
      "A grouped Base UI tooltip system with a deliberate first appearance and fast directional handoffs between related controls.",
    docsSlug: "fluid-tooltip",
    keywords: ["tooltip", "toolbar", "labels", "grouped controls"],
    useWhen: [
      "A group of compact controls needs accessible supplementary labels.",
      "One tooltip surface should follow focus or pointer movement across related triggers.",
    ],
    avoidWhen: [
      "The information is essential and should remain visible without interaction.",
      "The content requires interactive controls or a persistent popover.",
    ],
    capabilities: [
      "Horizontal and vertical trigger groups",
      "Delayed first pointer appearance",
      "Immediate adjacent-trigger handoff",
      "Collision-aware Base UI positioning",
    ],
    accessibility: [
      "Uses Base UI tooltip semantics and accessible descriptions.",
      "Keyboard focus opens the relevant label immediately without directional travel.",
    ],
    motion: {
      purpose:
        "Preserve orientation as one tooltip surface moves between related controls.",
      reducedMotion:
        "Remove directional content travel while preserving the tooltip label.",
    },
  },
  "cursor-hover-card": {
    name: "cursor-hover-card",
    title: "Cursor Hover Card",
    category: "components",
    status: "stable",
    summary:
      "A rich preview card that follows above a fine pointer, tilts with horizontal movement, and uses stable trigger positioning for keyboard access.",
    docsSlug: "cursor-hover-card",
    keywords: ["hover card", "preview", "cursor", "pointer"],
    useWhen: [
      "A link or compact object benefits from optional rich preview information.",
      "Keeping the preview near the pointer helps preserve the relationship to a broad trigger.",
    ],
    avoidWhen: [
      "The information is essential and should remain visible without interaction.",
      "The surface is a workflow that should use a popover, menu, or dialog instead.",
    ],
    capabilities: [
      "Pointer-following virtual anchor",
      "Capped speed-and-direction-aware rotation",
      "Origin-aware enter and restrained exit motion",
      "Stable keyboard-focus positioning",
      "Collision-aware side flipping and shifting",
      "Consumer-provided trigger and rich content",
    ],
    accessibility: [
      "Uses Base UI Preview Card semantics, focus behavior, dismissal, and hover grace areas.",
      "Ignores touch pointer tracking and preserves content when reduced motion is requested.",
    ],
    motion: {
      purpose:
        "Materialize optional preview content from the pointer, keep it spatially connected, and use slight rotation to reflect movement speed and direction.",
      reducedMotion:
        "Keep cursor tracking functional while removing smoothing, rotation, and lifecycle animation.",
    },
    related: ["fluid-tooltip", "link-preview"],
  },
  lightbox: {
    name: "lightbox",
    title: "Lightbox",
    category: "components",
    status: "stable",
    summary:
      "An accessible image preview that expands from its thumbnail and returns to the same spatial origin when dismissed.",
    docsSlug: "lightbox",
    keywords: ["image", "preview", "gallery", "dialog"],
    useWhen: [
      "An image needs an inspectable full-size view without leaving the current page.",
      "The preview should retain a visible relationship to its thumbnail.",
    ],
    avoidWhen: [
      "The full image is primary page content and should remain visible.",
      "The experience needs gallery navigation that the component does not provide.",
    ],
    capabilities: [
      "Controlled and uncontrolled open state",
      "Thumbnail-to-preview spatial transition",
      "Optional caption",
      "Backdrop and preview styling hooks",
    ],
    accessibility: [
      "Uses Base UI for focus management, Escape dismissal, and scroll locking.",
      "Requires useful alternative text for the image.",
    ],
    motion: {
      purpose:
        "Explain that the full-size preview originates from and returns to its thumbnail.",
      reducedMotion:
        "Use a cross-fade instead of the thumbnail-to-preview spatial transition.",
    },
  },
  "swipe-action-row": {
    name: "swipe-action-row",
    title: "Swipe Action Row",
    category: "components",
    status: "preview",
    summary:
      "A coordinated list interaction that reveals actions on either side through pointer, touch, or keyboard input.",
    docsSlug: "swipe-action-row",
    keywords: ["swipe", "row", "archive", "list action", "gesture"],
    useWhen: [
      "A list needs a fast contextual action while preserving the full row for primary content.",
      "Touch and pointer users benefit from direct manipulation alongside a visible action alternative.",
    ],
    avoidWhen: [
      "Swiping would be the only way to discover or activate the action.",
      "The row needs list reordering in the same horizontal gesture region.",
    ],
    capabilities: [
      "Compound Root, Item, Actions, Action, and Content API",
      "Sibling coordination with one open row at a time",
      "Simultaneous left and right action strips",
      "Arrow-key opening plus Escape and outside-click dismissal",
      "Optional full-swipe ownership on one action per side",
      "Distance and projected-velocity settling",
      "Consumer-owned action and list data",
    ],
    accessibility: [
      "Closed strips are inert and do not expose hidden actions to keyboard or assistive technology.",
      "Arrow keys open focused rows, while Escape and outside click close them.",
      "Destructive actions require confirmation or a reversible undo flow.",
    ],
    motion: {
      purpose:
        "Keep the foreground attached to the pointer, project release velocity, and let an armed action take over its side.",
      reducedMotion:
        "Apply open, close, and commit states immediately while preserving direct pointer tracking and keyboard alternatives.",
    },
    related: ["smart-overflow", "hold-to-delete-button", "animated-dropdown"],
  },
  "section-rail": {
    name: "section-rail",
    title: "Section Rail",
    category: "components",
    status: "stable",
    summary:
      "A compact navigation rail that tracks progress through a long page and reveals labels or editorial context.",
    docsSlug: "section-rail",
    keywords: ["navigation", "sections", "progress", "long page"],
    useWhen: [
      "A long page, case study, or multi-step flow needs compact section navigation.",
      "Readers benefit from seeing the active section and nearby context.",
    ],
    avoidWhen: [
      "The page is too short to need persistent section navigation.",
      "The destinations lead to separate pages rather than sections in one experience.",
    ],
    capabilities: [
      "Anchor-based scroll mode",
      "Externally controlled active section",
      "Optional labels and context cards",
      "Coarse-pointer presentation",
    ],
    accessibility: [
      "Uses anchor links in scroll mode and buttons with current-state semantics in controlled mode.",
      "Shows visible labels for coarse pointers instead of relying on hover-only targets.",
    ],
    motion: {
      purpose:
        "Connect the active indicator and contextual details to the reader's current section.",
      reducedMotion:
        "Simplify indicator transitions and scrolling while preserving active-section feedback.",
    },
  },
  accordion: catalogEntry(
    "accordion",
    "Accordion",
    "components",
    "An accessible disclosure group for progressively revealing related content.",
    ["accordion", "disclosure", "collapsible"],
  ),
  "ripple-button": catalogEntry(
    "ripple-button",
    "Ripple Button",
    "components",
    "A button with localized press feedback that makes activation visible without changing the action's meaning.",
    ["button", "ripple", "press feedback"],
  ),
  marquee: catalogEntry(
    "marquee",
    "Marquee",
    "effects",
    "A continuously moving content rail for decorative or low-priority repeated content.",
    ["marquee", "loop", "scrolling content"],
  ),
  "spinning-text": catalogEntry(
    "spinning-text",
    "Spinning Text",
    "text",
    "A circular text treatment for short decorative labels and editorial accents.",
    ["text", "circular text", "typography"],
  ),
  "stagger-text": catalogEntry(
    "stagger-text",
    "Stagger Text",
    "text",
    "A text entrance treatment that reveals short content progressively while preserving readability.",
    ["text", "entrance", "stagger"],
  ),
  "link-preview": catalogEntry(
    "link-preview",
    "Link Preview",
    "components",
    "A contextual preview surface for supplied link metadata without relying on client-side scraping.",
    ["link", "preview", "metadata"],
  ),
  "bubble-up-button": catalogEntry(
    "bubble-up-button",
    "Bubble Up Button",
    "components",
    "An expressive button treatment that changes label or content with a contained upward transition.",
    ["button", "label transition", "action"],
  ),
  "expandable-tabs": catalogEntry(
    "expandable-tabs",
    "Expandable Tabs",
    "components",
    "A compact tab control that expands its selected item to expose more context.",
    ["tabs", "navigation", "expandable"],
  ),
  "split-text": catalogEntry(
    "split-text",
    "Split Text",
    "text",
    "A text animation primitive that treats words or characters as individually addressable visual units.",
    ["text", "split", "typography"],
  ),
  "image-trail": catalogEntry(
    "image-trail",
    "Image Trail",
    "effects",
    "A pointer-driven sequence of images for decorative cursor-following moments on fine pointers.",
    ["image", "cursor", "trail"],
  ),
  "code-block": catalogEntry(
    "code-block",
    "Code Block",
    "components",
    "A plug-and-play syntax-highlighted code block for documentation and developer interfaces.",
    ["code", "syntax highlighting", "developer tools"],
  ),
  "spotlight-card": catalogEntry(
    "spotlight-card",
    "Spotlight Card",
    "components",
    "A card that reveals localized pointer lighting while keeping content and hierarchy stable.",
    ["card", "spotlight", "hover"],
  ),
  "physics-scene": {
    name: "physics-scene",
    title: "Physics Scene",
    category: "components",
    status: "preview",
    summary:
      "A bounded Matter.js scene that gives predefined React shape bodies direct dragging, gravity, and collision behavior.",
    docsSlug: "physics-scene",
    keywords: ["physics", "matter.js", "drag", "collision", "shapes"],
    useWhen: [
      "A small, playful cluster of visual content should feel tactile and respond to direct manipulation.",
      "Circles, rectangles, or regular polygons are enough collision geometry for the intended visual treatment.",
    ],
    avoidWhen: [
      "The content is a primary task flow, form, navigation surface, or other interface that needs exact stable placement.",
      "The design requires custom collision outlines, dynamic body creation, or a game-scale number of bodies.",
    ],
    capabilities: [
      "Contained gravity and collision simulation",
      "One PhysicsBody API with circle, rectangle, and regular polygon collision geometry",
      "Consumer-owned React content and styling",
      "Direct pointer drag with release velocity",
      "Per-body and scene-level friction and bounce",
      "Configurable collision impact force",
      "Pause and reset-key support",
    ],
    accessibility: [
      "Labels the simulation as a region.",
      "Respects prefers-reduced-motion by arranging bodies into a stable grid.",
      "Interactive descendants retain native behavior and do not begin a drag.",
      "Consumers should not put essential actions inside moving bodies.",
    ],
    motion: {
      purpose:
        "Make a small collection of visual objects feel tactile through immediate gravity, collision, and direct manipulation.",
      reducedMotion:
        "Replace continuous simulation with a stable, visible grid of the same body content.",
    },
    related: ["magnetic-button", "depth-tiles", "radial-card-marquee"],
  },
  "magnetic-dock": {
    name: "magnetic-dock",
    title: "Magnetic Dock",
    category: "components",
    status: "preview",
    summary:
      "A floating app launcher that enlarges the item nearest a pointer while preserving predictable keyboard navigation.",
    docsSlug: "magnetic-dock",
    keywords: ["dock", "app launcher", "navigation", "magnetic", "pointer"],
    useWhen: [
      "A small set of primary destinations benefits from compact, visually expressive bottom navigation.",
      "Desktop and pointer-first interfaces need faster targeting without adding a persistent sidebar.",
    ],
    avoidWhen: [
      "The navigation has enough destinations that labels must be continuously visible.",
      "Mobile navigation needs platform-specific tab semantics and large fixed touch targets.",
    ],
    capabilities: [
      "Pointer-proximity magnification",
      "Optional link destinations per item",
      "Action callbacks for button items and composed pointer handlers",
      "Keyboard-focusable launcher items",
      "Configurable item size, range, and magnification",
      "Translucent floating surface",
    ],
    accessibility: [
      "Renders a labelled navigation landmark.",
      "Each item has an accessible label and a visible focus label.",
      "Uses native anchors or buttons for keyboard interaction.",
    ],
    motion: {
      purpose:
        "Increase the pointer-nearest target to make scanning and selection feel direct without moving the dock itself.",
      reducedMotion:
        "Keep all targets and labels available while removing pointer-driven magnification.",
    },
    related: ["magnetic-button", "fan-menu", "fluid-tabs"],
  },
  "notification-stack": {
    name: "notification-stack",
    title: "Notification Stack",
    category: "components",
    status: "preview",
    summary:
      "A top-right live-update stack that materializes new notifications, reflows after dismissal, and keeps status messages easy to scan.",
    docsSlug: "notification-stack",
    keywords: ["notification", "toast", "status", "alert", "feedback"],
    useWhen: [
      "A product needs a compact, non-blocking place to report asynchronous status changes.",
      "Several recent updates should remain visible long enough to scan or dismiss independently.",
    ],
    avoidWhen: [
      "A message must block progress or require a deliberate confirmation before continuing.",
      "A long-running history of events needs filtering, timestamps, or deep inspection.",
    ],
    capabilities: [
      "Top-right fixed or parent-owned inline placement",
      "Semantic default, success, warning, and error states",
      "Dismiss and optional secondary actions",
      "Motion-based stack reflow",
      "Visible-item cap",
    ],
    accessibility: [
      "Uses a polite live region for non-interruptive update announcements.",
      "Dismiss buttons are explicitly labelled and keyboard reachable.",
      "Dismissal recovers focus and exiting controls become inert.",
      "Secondary actions remain visible on touch devices.",
      "Native buttons preserve focus and activation behavior.",
    ],
    motion: {
      purpose:
        "Provide concise arrival context for new status updates and preserve spatial continuity when the stack closes after dismissal.",
      reducedMotion:
        "Use brief opacity changes only while retaining announcements, actions, and the final stack order.",
    },
    related: ["live-activity", "animated-dropdown", "schedule-chip"],
  },
  "command-palette-preview": {
    name: "command-palette-preview",
    title: "Command Palette Preview",
    category: "components",
    status: "preview",
    summary:
      "A centered, searchable command dialog with grouped actions and keyboard-first navigation.",
    docsSlug: "command-palette-preview",
    keywords: ["command", "palette", "search", "keyboard", "dialog"],
    useWhen: [
      "A product needs quick keyboard-led access to a focused set of actions.",
      "Commands benefit from search, groups, shortcuts, and arrow-key navigation.",
    ],
    avoidWhen: [
      "A persistent navigation menu or long-lived task list is more appropriate.",
      "An action needs a multi-step form before it can run.",
    ],
    capabilities: [
      "Controlled or uncontrolled visibility",
      "Searchable grouped commands",
      "Arrow-key and Enter selection",
      "Escape dismissal",
      "Optional shortcuts and descriptions",
    ],
    accessibility: [
      "Uses a native modal dialog with combobox and listbox semantics.",
      "Focuses the search input when opened.",
      "Keeps background content inert and restores focus when closed.",
      "Keyboard navigation follows visible groups and ignores IME composition.",
      "Uses native buttons for keyboard activation.",
    ],
    motion: {
      purpose:
        "Keep a keyboard-led action surface immediate and focused by avoiding decorative opening animation.",
      reducedMotion: "No motion is required to use or understand the palette.",
    },
    related: ["animated-dropdown", "smart-overflow", "fluid-tabs"],
  },
  "animated-segmented-control": {
    name: "animated-segmented-control",
    title: "Animated Segmented Control",
    category: "components",
    status: "preview",
    summary: "A compact mode switcher with a fluid shared active surface.",
    docsSlug: "animated-segmented-control",
    keywords: ["segmented", "control", "mode", "density"],
    useWhen: [
      "A small local setting or view mode should remain visible together.",
    ],
    avoidWhen: [
      "Each option reveals a substantial content panel, where Fluid Tabs is more appropriate.",
    ],
    capabilities: [
      "Controlled or uncontrolled selection",
      "Shared active-pill layout transition",
      "Disabled options",
    ],
    accessibility: [
      "Groups native pressed buttons under a configurable accessible name.",
      "Uncontrolled selection skips disabled items and recovers when the selected item is removed.",
    ],
    motion: {
      purpose:
        "Preserve selection continuity as the active surface moves between adjacent options.",
      reducedMotion: "Changes the active surface immediately.",
    },
    related: ["fluid-tabs", "animated-tabs", "fluid-slider"],
  },
  "smart-breadcrumbs": {
    name: "smart-breadcrumbs",
    title: "Smart Breadcrumbs",
    category: "components",
    status: "preview",
    summary:
      "A breadcrumb trail that keeps the root and current page visible while grouping middle levels in an accessible menu.",
    docsSlug: "smart-breadcrumbs",
    keywords: ["breadcrumbs", "navigation", "hierarchy", "menu", "collapse"],
    useWhen: [
      "A page has several navigable ancestor levels that would crowd a horizontal trail.",
      "People need a visible path back to the root and direct access to hidden ancestors.",
    ],
    avoidWhen: [
      "A two-level path is already easy to scan without compression.",
      "The interface has no meaningful hierarchy of ancestor pages.",
    ],
    capabilities: [
      "Always-visible first and current levels",
      "Configurable collapse threshold",
      "Keyboard accessible ancestor menu",
      "Current page semantics and labelled navigation landmark",
    ],
    accessibility: [
      "Uses an ordered list inside a labelled navigation landmark.",
      "Marks the last level with aria-current page.",
      "Uses Base UI menu focus and Escape behavior for hidden ancestors.",
    ],
    motion: {
      purpose: "Provide a brief spatial cue as the hidden ancestor menu opens.",
      reducedMotion: "Opens the menu without a transition.",
    },
    related: ["smart-overflow", "fluid-tabs", "animated-dropdown"],
  },
  "expandable-data-card": {
    name: "expandable-data-card",
    title: "Expandable Data Card",
    category: "components",
    status: "preview",
    summary:
      "A metric card that smoothly expands inline to reveal supporting data while keeping its summary in place.",
    docsSlug: "expandable-data-card",
    keywords: ["data", "card", "metric", "expand", "dashboard", "details"],
    useWhen: [
      "A dashboard metric needs optional context without leaving the current view.",
      "The summary should remain visible as supporting data is revealed inline.",
    ],
    avoidWhen: [
      "The details are a long workflow better suited to a dedicated page or dialog.",
      "The data can be displayed clearly without progressive disclosure.",
    ],
    capabilities: [
      "Controlled or uncontrolled expanded state",
      "Composable summary and detail content",
      "Inline layout morphing",
      "Pointer, keyboard, and reduced-motion behavior",
    ],
    accessibility: [
      "Uses a native button with aria-expanded.",
      "Labels the revealed region from the stable card title.",
      "Makes exiting content inert and restores focus when a controlled close hides the focused detail.",
      "Keeps the metric summary visible in both states.",
    ],
    motion: {
      purpose:
        "Preserve spatial continuity between the summary card and its inline detail region.",
      reducedMotion:
        "Reveals or hides the detail immediately while preserving the same controls and content.",
    },
    related: ["spotlight-card", "activity-graph", "github-star-history"],
  },
  "github-star-history": {
    name: "github-star-history",
    title: "GitHub Star History",
    category: "components",
    status: "preview",
    summary:
      "An accessible smooth area chart for inspecting cumulative GitHub repository star growth over time.",
    docsSlug: "github-star-history",
    keywords: ["github", "stars", "history", "chart", "repository", "growth"],
    useWhen: [
      "A repository page, launch recap, or open-source dashboard needs to communicate star growth over time.",
      "People should be able to inspect individual cumulative observations with pointer or keyboard input.",
    ],
    avoidWhen: [
      "Only the current star count is needed and historical context would add noise.",
      "Multiple repositories need to be compared as separate series in one chart.",
    ],
    capabilities: [
      "Cumulative smooth area visualization",
      "Responsive SVG geometry",
      "Pointer and keyboard scrubbing",
      "Current total and recorded-change summary",
      "Configurable plot height and series color",
      "Graceful empty-data state",
    ],
    accessibility: [
      "The chart is exposed as a keyboard-operable slider with a changing date and star-count value.",
      "Left and Right Arrow keys move between observations while Home and End jump to the boundaries.",
      "Visible focus styling identifies the active chart.",
      "The decorative SVG is hidden from assistive technology to avoid duplicate announcements.",
    ],
    motion: {
      purpose:
        "Reveal the series chronologically so the visual entrance reinforces repository growth over time.",
      reducedMotion:
        "Render the complete chart immediately while retaining pointer and keyboard exploration.",
    },
    related: ["activity-graph", "testimonial-card", "code-block"],
  },
  "testimonial-card": {
    name: "testimonial-card",
    title: "Testimonial Card",
    category: "components",
    status: "stable",
    summary:
      "An editorial testimonial surface that lets a customer quote lead while preserving concise credibility details.",
    docsSlug: "testimonial-card",
    keywords: ["testimonial", "quote", "review", "social proof", "customer"],
    useWhen: [
      "A customer quote needs an editorial focal point with concise author attribution.",
      "A social-proof card benefits from a rating, testimonial, and person-level identity.",
    ],
    avoidWhen: [
      "The content should behave as a live social embed with interactions, loading states, or external data.",
      "A dense repeated grid would make optional hover depth distracting.",
    ],
    capabilities: [
      "Quote-led composition with optional rating and eyebrow",
      "Semantic article, blockquote, and author attribution structure",
      "Optional shallow fine-pointer hover depth",
      "Theme-aware card and media styling",
    ],
    accessibility: [
      "Uses an article landmark and preserves selectable post content.",
      "Avatar descriptions are supplied by the consumer.",
      "The displayed star rating has an accessible text equivalent.",
    ],
    motion: {
      purpose:
        "Make a featured testimonial feel like a shallow physical surface without changing its reading order or layout.",
      reducedMotion:
        "Remove pointer-driven rotation and retain the static, readable card surface.",
    },
    related: ["spotlight-card", "avatar-showcase", "cursor-hover-card"],
  },
  "text-highlight": catalogEntry(
    "text-highlight",
    "Text Highlight",
    "text",
    "An inline emphasis effect with marker, underline, and block reveal treatments.",
    ["text", "highlight", "marker", "underline", "emphasis"],
  ),
  "hold-to-delete-button": catalogEntry(
    "hold-to-delete-button",
    "Hold To Delete Button",
    "components",
    "A deliberate destructive action that requires sustained input before completing deletion.",
    ["delete", "destructive action", "hold"],
  ),
  "fan-menu": catalogEntry(
    "fan-menu",
    "Fan Menu",
    "components",
    "A menu that fans a small set of related actions out of one trigger in an arc or a fan, with press-slide-release selection.",
    ["menu", "radial", "fan", "gesture", "actions"],
  ),
  "arc-carousel": catalogEntry(
    "arc-carousel",
    "Arc Carousel",
    "components",
    "A circular focal image with thumbnails on a curved track; choosing one swaps it into focus, with optional autoplay.",
    ["carousel", "arc", "gallery", "selection", "autoplay"],
  ),
  "radial-card-marquee": catalogEntry(
    "radial-card-marquee",
    "Circular Card Marquee",
    "effects",
    "A continuous circular card marquee that orbits cards around an adaptive path with configurable speed, direction, pause, and reduced-motion behavior.",
    ["marquee", "circular", "orbit", "cards", "carousel"],
  ),
  "radial-card-slider": catalogEntry(
    "radial-card-slider",
    "Radial Card Slider",
    "components",
    "A responsive radial card slider with pointer drag, wheel movement, keyboard navigation, and controlled index state.",
    ["slider", "radial", "cards", "carousel", "gesture"],
  ),
  "depth-tiles": catalogEntry(
    "depth-tiles",
    "Depth Tiles",
    "effects",
    "An infinite layered tile stack with autoplay, depth transitions, horizontal drag navigation, and reduced-motion support.",
    ["tiles", "depth", "gallery", "carousel", "drag", "autoplay"],
  ),
  "smart-overflow": {
    name: "smart-overflow",
    title: "Smart Overflow",
    category: "components",
    status: "preview",
    summary:
      "A priority-first responsive action group that keeps important actions visible and moves lower-priority actions into an accessible three-dot menu.",
    docsSlug: "smart-overflow",
    keywords: ["actions", "toolbar", "overflow menu", "responsive", "priority"],
    useWhen: [
      "A compact action group has one or more actions that should stay visible as available width decreases.",
      "Secondary management actions can remain available in a three-dot menu without harming the main task.",
    ],
    avoidWhen: [
      "Every item has equal importance and needs to be scanned or compared, such as date ranges or tabs.",
      "The content is navigation, a long command list, or a full application toolbar.",
    ],
    capabilities: [
      "Composable SmartOverflowAction children",
      "Primary, secondary, and always-overflow priorities",
      "Responsive action measurement and focus recovery",
      "Base UI menu keyboard navigation",
      "Destructive action separation",
    ],
    accessibility: [
      "Visible actions retain button semantics and visible focus states.",
      "Hidden actions remain reachable through a labelled three-dot menu with Base UI focus management.",
      "Focus returns to the three-dot trigger when a focused action moves into overflow after resize.",
    ],
    motion: {
      purpose:
        "Preserve spatial continuity as actions reflow and the overflow trigger appears or disappears.",
      reducedMotion:
        "Update visible actions and the overflow trigger without layout travel or scale transitions.",
    },
    related: ["animated-dropdown", "expanding-action", "hold-to-delete-button"],
  },
  "circular-context-menu": {
    name: "circular-context-menu",
    title: "Circular Context Menu",
    category: "components",
    status: "preview",
    summary:
      "An edge-aware contextual action menu that fans a small, focused set of actions out from a selected object.",
    docsSlug: "circular-context-menu",
    keywords: ["context menu", "radial menu", "actions", "canvas", "selection"],
    useWhen: [
      "A selected canvas object, media item, or compact control needs a few immediate contextual actions.",
      "The actions are spatially related to one anchor and can be represented by concise icons or labels.",
    ],
    avoidWhen: [
      "The user needs to scan, compare, or search a long list of commands.",
      "A conventional toolbar, dropdown, or keyboard command palette would make the actions clearer.",
    ],
    capabilities: [
      "Composable Root, Anchor, Content, and Item API",
      "Controlled and uncontrolled open state",
      "Top, right, bottom, and left placements",
      "Configurable arc radius and spread",
      "Destructive action styling",
    ],
    accessibility: [
      "Uses a button anchor with expanded state and a labelled menu with menuitem actions.",
      "Arrow keys move between actions, Escape closes the menu, and focus returns to the anchor.",
      "Use concise accessible labels for icon-only actions and keep the action count small.",
    ],
    motion: {
      purpose:
        "Show that contextual actions originate from the selected object while preserving the selection's spatial relationship.",
      reducedMotion:
        "Open and close actions without spring travel, blur, hover scaling, or press scaling.",
    },
    related: ["fan-menu", "animated-dropdown", "smart-overflow"],
  },
  stepper: catalogEntry(
    "stepper",
    "Stepper",
    "components",
    "A composable, accessible progression control for a small ordered workflow with linked step navigation and content panels.",
    ["stepper", "steps", "workflow", "progress", "installation"],
  ),
  toast: {
    name: "toast",
    title: "Toast",
    category: "components",
    status: "preview",
    summary:
      "A notification stack built on Base UI Toast that tucks older messages behind the newest and opens into a list on hover or focus, with actions, promise states and swipe to dismiss.",
    docsSlug: "toast",
    keywords: [
      "toast",
      "notification",
      "snackbar",
      "feedback",
      "undo",
      "promise",
    ],
    useWhen: [
      "An action has finished and people need a short confirmation, a result or a chance to undo.",
      "A background task should report loading, success and failure in one place.",
    ],
    avoidWhen: [
      "The message must be read or answered before continuing; use a dialog.",
      "The message belongs to one field or section; show it inline there.",
    ],
    capabilities: [
      "Collapsed stack that expands on hover or focus",
      "Undo and other actions",
      "One toast that updates from loading to success or error",
      "Adding toasts from outside React",
    ],
    accessibility: [
      "Toasts are announced politely by default, or urgently with priority high.",
      "F6 moves focus to the stack, and timers pause while it is hovered or focused.",
      "Dismiss is a labelled button, so swiping is never required.",
    ],
    motion: {
      purpose:
        "Show where a message came from and how several messages relate, by tucking older ones behind the newest.",
      reducedMotion:
        "Toasts fade without sliding, and the stack changes state immediately.",
    },
    related: ["save-dock", "live-activity"],
  },
  "reorder-list": {
    name: "reorder-list",
    title: "Reorder List",
    category: "components",
    status: "preview",
    summary:
      "A vertical list whose items can be dragged by a handle or moved with the keyboard into a new order, with neighbours making room and one commit when the item is dropped.",
    docsSlug: "reorder-list",
    keywords: [
      "reorder",
      "sortable",
      "drag and drop",
      "list",
      "priority",
      "keyboard",
    ],
    useWhen: [
      "People decide the order of a short list, such as task priority, playlist order or navigation links.",
      "The same reordering must work with a pointer, touch and a keyboard.",
    ],
    avoidWhen: [
      "Items move between several lists or columns.",
      "The list is long enough to need virtualization, or its order is computed by sorting.",
    ],
    capabilities: [
      "Drag handle that leaves the row free to scroll and select",
      "Keyboard lift, move, drop and cancel",
      "One commit per completed move",
      "Items that cannot be picked up",
    ],
    accessibility: [
      "The handle is a named button with instructions and a pressed state.",
      "Space lifts and drops, arrow keys, Home and End move, and Escape puts the item back.",
      "Every lift, move, drop and cancel is announced with the position.",
    ],
    motion: {
      purpose:
        "Lift the item and let its neighbours make room, so its destination is clear before it is dropped.",
      reducedMotion: "Items change places immediately, without layout travel.",
    },
    related: ["swipe-action-row", "selection-toolbar"],
  },
  "selection-toolbar": {
    name: "selection-toolbar",
    title: "Selection Toolbar",
    category: "components",
    status: "preview",
    summary:
      "A list toolbar that turns into batch actions in the same place while items are selected, with a rolling count, shared actions that keep their identity, and Escape to clear.",
    docsSlug: "selection-toolbar",
    keywords: [
      "selection",
      "bulk actions",
      "batch",
      "toolbar",
      "multi select",
      "table",
    ],
    useWhen: [
      "A list, table or grid lets people select several items and act on them together.",
      "The toolbar above the list has browsing controls that do not apply to a selection.",
    ],
    avoidWhen: [
      "Only one item can be selected at a time.",
      "There are too many batch actions to fit one row; combine it with Smart Overflow or a menu.",
    ],
    capabilities: [
      "Browsing and batch controls in one fixed-height row",
      "Count that rolls up and down",
      "Shared actions that glide between states",
      "Escape to clear",
    ],
    accessibility: [
      "The selected count is announced politely.",
      "Selecting an item never moves focus away from the list.",
      "Escape clears the selection and focus stays in the toolbar.",
    ],
    motion: {
      purpose:
        "Show that the same toolbar now acts on the selection, without moving the list below it.",
      reducedMotion: "The controls and the count switch immediately.",
    },
    related: ["smart-overflow", "reorder-list"],
  },
  "save-dock": {
    name: "save-dock",
    title: "Save Dock",
    category: "components",
    status: "preview",
    summary:
      "A floating bar for explicit saving that appears with unsaved changes and stays one object through saving, saved and failed, with discard and retry.",
    docsSlug: "save-dock",
    keywords: [
      "save",
      "unsaved changes",
      "form",
      "settings",
      "discard",
      "retry",
    ],
    useWhen: [
      "A settings page, profile or editor has changes that are saved on purpose.",
      "A failed save must be recoverable without losing edits.",
    ],
    avoidWhen: [
      "Changes are saved automatically.",
      "The form is short enough that its own submit button is always visible.",
    ],
    capabilities: [
      "Unsaved, saving, saved and failed states",
      "Optional discard",
      "Retry after a failure",
      "Fixed to the window or to a container",
    ],
    accessibility: [
      "Each state is announced politely.",
      "The save button keeps focus while saving and ignores repeat presses.",
      "When the dock leaves, focus returns to the field it came from.",
    ],
    motion: {
      purpose:
        "Keep one object on screen from the first edit to the result, so the outcome is clearly tied to the save.",
      reducedMotion: "The dock and its states appear and change immediately.",
    },
    related: ["toast", "stepper"],
  },
  "upload-surface": {
    name: "upload-surface",
    title: "Upload Surface",
    category: "components",
    status: "preview",
    summary:
      "One surface for choosing, dropping and following files: the drop area shrinks to a slim row as the list grows, with progress, inline errors, retry and removal.",
    docsSlug: "upload-surface",
    keywords: [
      "upload",
      "file",
      "dropzone",
      "drag and drop",
      "progress",
      "retry",
      "attachment",
    ],
    useWhen: [
      "People attach one or more files and need to see each upload succeed or fail.",
      "A failed file should be retried without choosing the others again.",
    ],
    avoidWhen: [
      "A plain file input inside a short form is enough.",
      "Uploads continue in the background after leaving the page; use Live Activity for that.",
    ],
    capabilities: [
      "File picker and drag and drop",
      "Type, size and count checks that also apply to drops",
      "Known and unknown progress",
      "Retry and removal per file",
    ],
    accessibility: [
      "The drop area is also a button that opens the file picker.",
      "Finished and failed files are announced; percentages are not.",
      "Removing a file moves focus to a neighbour, or back to the picker.",
    ],
    motion: {
      purpose:
        "Shrink the drop area as the list grows, so choosing files and following them stay one task.",
      reducedMotion:
        "The drop area, rows and progress change size immediately.",
    },
    related: ["live-activity", "toast"],
  },
  "search-tokens": {
    name: "search-tokens",
    title: "Search Tokens",
    category: "components",
    status: "preview",
    summary:
      "A search field that turns structured choices into tokens beside the free text, with suggestions while typing and tokens that can be edited in place without losing the query.",
    docsSlug: "search-tokens",
    keywords: ["search", "filter", "tokens", "chips", "combobox", "query"],
    useWhen: [
      "A list is searched by text and by a few known filters, such as status and assignee.",
      "Active filters must stay visible and editable inside the search field.",
    ],
    avoidWhen: [
      "There is only free text, or only one filter.",
      "Filters need ranges, comparisons or nesting.",
    ],
    capabilities: [
      "Suggestions by filter name or value",
      "Editing a token in place",
      "Free text kept apart from tokens",
      "Keyboard movement and removal",
    ],
    accessibility: [
      "The input is a combobox with a listbox of suggestions, and each token opens a menu of radio items.",
      "Backspace at the start selects the last token, and pressing it again removes it.",
      "Added and removed filters are announced.",
    ],
    motion: {
      purpose:
        "Show typed text becoming a filter, and let the remaining tokens close the gap when one leaves.",
      reducedMotion: "Tokens and popups appear and move immediately.",
    },
    related: ["search-select", "selection-toolbar"],
  },
  "snap-sheet": {
    name: "snap-sheet",
    title: "Snap Sheet",
    category: "components",
    status: "preview",
    summary:
      "A bottom sheet built on Base UI Drawer that rests at the heights you choose, follows the finger between them, and can be stepped through with a button.",
    docsSlug: "snap-sheet",
    keywords: [
      "sheet",
      "bottom sheet",
      "drawer",
      "snap points",
      "mobile",
      "details",
    ],
    useWhen: [
      "Secondary detail should be available in stages, such as a place summary that opens into full details.",
      "A map or list behind the sheet should stay visible, or usable with modal off.",
    ],
    avoidWhen: [
      "The content is a short decision; use Animated Dialog.",
      "The content is the main task and deserves its own page.",
    ],
    capabilities: [
      "Any number of resting heights",
      "Dragging that respects scrolling content",
      "Modal or non-modal",
      "Controlled height and open state",
    ],
    accessibility: [
      "The sheet is a dialog named by its title.",
      "The handle is a button that steps through the heights, so dragging is never required.",
      "Escape closes the sheet and focus returns to the trigger.",
    ],
    motion: {
      purpose:
        "Let the sheet follow the finger and settle at a height, so the amount of detail feels chosen.",
      reducedMotion:
        "The sheet still follows the finger, then changes height and closes immediately.",
    },
    related: ["search-select", "animated-dialog"],
  },
  "rule-sentence": {
    name: "rule-sentence",
    title: "Rule Sentence",
    category: "components",
    status: "preview",
    summary:
      "A rule that reads as a plain sentence whose phrases open into editors in place, with choices, validated numbers and text that slides along as phrases change length.",
    docsSlug: "rule-sentence",
    keywords: [
      "rule",
      "automation",
      "alert",
      "sentence",
      "inline edit",
      "condition",
    ],
    useWhen: [
      "People set up an alert, automation or notification rule from a small, fixed set of parts.",
      "The rule should be readable at a glance and editable without opening a form.",
    ],
    avoidWhen: [
      "Rules need nesting, groups or an open-ended number of conditions; use a query builder.",
      "People should write free text that is then interpreted.",
    ],
    capabilities: [
      "Phrases chosen from a list",
      "Numbers edited in place with limits",
      "Sentence order controlled by the children, for translation",
      "Values stored as a flat object",
    ],
    accessibility: [
      "Every phrase is a control named by what it decides and its current value.",
      "Enter keeps a number, Escape restores it, and focus returns to the phrase.",
      "An invalid number stays open and its message is announced.",
    ],
    motion: {
      purpose:
        "Open one phrase without losing the sentence around it, and let the words slide along as it changes length.",
      reducedMotion: "Phrases and the surrounding words change immediately.",
    },
    related: ["search-tokens", "stepper"],
  },
});

const retiredAgentResourceNames = retiredComponentSlugs;

export const agentResourceMetadata = Object.fromEntries(
  Object.entries(allAgentResourceMetadata)
    .filter(([name]) => !retiredAgentResourceNames.has(name))
    .map(([name, metadata]) => {
      const resource = metadata as AgentResourceMetadata;
      return [
        name,
        {
          ...resource,
          related: resource.related?.filter(
            (related) => !retiredAgentResourceNames.has(related),
          ),
        },
      ];
    }),
) as Record<string, AgentResourceMetadata>;
