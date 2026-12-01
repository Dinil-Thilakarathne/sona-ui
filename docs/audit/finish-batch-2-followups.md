# Finish batch 2: follow-ups

Components finished and listed in this batch: activity-graph, smart-overflow, live-activity. Items found but not fixed:

## activity-graph
- **Invalid ARIA grid structure.** The grid contains `gridcell` buttons directly, with no `row` elements between them. Screen readers may not announce cell positions correctly. The layout is week-per-column, so real rows would be weekdays across weeks, while the DOM order is week-major. Options: wrap each week in a `role="row"` element with `display: contents` and treat weeks as rows (keyboard Left/Right then moves between rows, which is unusual), or restructure the DOM weekday-major. This is a design decision, so it is not changed here.
- Month, weekday and date labels use a hard-coded `en` locale with no locale prop.
- The model recomputes when `data`, `startDate` or `endDate` change identity, so passing inline arrays or `new Date()` recomputes every render.
- The tooltip easing is hard-coded rather than taken from the motion tokens.
- Not checked in a browser: scroll-to-latest on mount in right-to-left layouts.

## smart-overflow
- Widths are measured once per layout. If a web font loads after the first measurement, the visible/hidden split is not recomputed until the container resizes.
- Content is hidden until measured, so it is invisible before hydration and with JavaScript disabled.
- The destructive menu item uses `text-destructive-foreground`, which newer shadcn setups no longer define.

## live-activity
- Before the first measurement the surface is 0x0, so server-rendered markup shows nothing until hydration and layout.
- `Expanded` overrides a consumer-supplied `id` with its generated panel id.
- Views re-measure after every render (guarded so it does not loop). Acceptable now, worth a look if a view contains frequently updating content.
