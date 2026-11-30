# Audit batch 2: follow-ups

Items found during the batch 2 audit that are not fixed yet.

## depth-tiles
- Autoplay is on by default and there is no visible pause control. WCAG 2.2.2 expects one for motion that runs longer than 5 seconds. It does pause on hover, focus, a hidden tab and reduced motion.
- There are no previous/next buttons. Navigation is arrow keys and drag only, so touch screen-reader users and users with reduced motion (single static tile) have no pointer control.

## fluid-slider
- Pointer listeners are removed and re-added on every render (the effect has no dependency list).
- Springs are hard-coded rather than taken from `sona-motion`.
- In jsdom, clicking inside the value input triggers a slider value change through Base UI's press handling. Not reproduced in a real browser.

## fluid-tabs
- The indicator spring (320/40/0.9) is hard-coded rather than taken from `sona-motion`.

## expanding-action
- The CSS `active:scale-[0.97]` press feedback has no `motion-reduce` override.
- The trigger has no `aria-expanded`.

## hold-to-delete-button (next batch)
- Reads `--color-destructive` and `--color-green-600`. Both are Tailwind-generated, so the closure check allows them, but `--color-green-600` only exists because the same file also uses the `bg-green-600` utility. Prefer semantic tokens.
