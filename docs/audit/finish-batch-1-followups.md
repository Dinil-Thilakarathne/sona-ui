# Finish batch 1: follow-ups

Components finished and listed in this batch: animated-checkbox, swipe-action-row, circular-dock-menu, fan-view, stepper. Items found but not fixed:

## animated-checkbox
- `indeterminate` is passed through to Base UI, but the drawn mark only shows for `checked`, so an indeterminate box looks empty. Needs a dash mark.
- No playground entry.

## circular-dock-menu and fan-view
- The arc uses fixed pixel radii (500px for the dock menu), so on narrow screens pills are clipped by the container's `overflow-hidden`. Needs a responsive radius. Not checked in a browser.
- Item `key` is the label, so two items with the same label collide. Labels must be unique, or an `id` prop is needed.
- Opening does not move focus into the items; users Tab from the trigger. The two components share most of their code and could share a hook.

## stepper
- No playground entry.
- No completed or error state for steps.
- `StepperNav` uses a fixed `aria-label="Steps"`; override it with a prop when there is more than one stepper on a page.

## swipe-action-row
- The destructive action uses `text-white` rather than a semantic token.
- Wraps `@ncdai/react-swipe-actions`, which is a small third-party dependency worth tracking.
