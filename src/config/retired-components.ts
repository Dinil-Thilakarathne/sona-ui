/**
 * Components that were retired from the public registry and agent catalog
 * (commit 02d02b8, 2026-09-29) but whose source and docs files still exist.
 *
 * Their docs pages return 404, they are excluded from the sitemap, and they
 * are never published as agent resources. Delete a slug here only when the component is re-registered.
 */
export const retiredComponentSlugs: ReadonlySet<string> = new Set([
  "schedule-chip",
  "chip",
  "assignment-cluster",
  "cursor-hover-card",
  "magnetic-dock",
  "notification-stack",
  "command-palette-preview",
  "animated-segmented-control",
  "smart-breadcrumbs",
  "expandable-data-card",
  "github-star-history",
  "testimonial-card",
  "text-highlight",
  "radial-card-slider",
  // Hidden from v3.0.0 until they are ready; source and docs stay in the repo.
  "fan-menu",
  "stepper",
  "arc-carousel",
  "activity-graph",
  "live-activity",
]);
