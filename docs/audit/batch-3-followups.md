# Audit batch 3: follow-ups

Items found during the batch 3 audit that are not fixed yet.

## marquee
- With reduced motion the strip is static but still `overflow-hidden`, so content wider than the container is clipped and unreachable. Make it scrollable or wrap it.
- `pauseOnHover` defaults to false. Auto-scrolling content longer than 5 seconds should offer a pause (WCAG 2.2.2).
- The hover-pause easing (`* 0.1` per frame) is frame-rate dependent; it eases faster on 120/144 Hz displays.
- The `aria-label` ("Scrolling content") is hard-coded English with no prop.

## magnetic-button
- The wrapper is a block-level `div`, so its centre (used for the pull) is the centre of the full-width box unless the consumer adds `inline-block` or similar. The docs only say to use `className` on the wrapper.
- Switching `interactionArea` from `parent` to `self` at runtime can leave the hover ref stale.

## hold-to-delete-button
- Uses raw `green-600` for the success state, which is not themeable. Prefer a semantic success token.
- The fill overlay uses `text-white`. Newer shadcn setups no longer define `destructive-foreground`, so a semantic replacement needs a decision.
- Keyboard users must hold Space or Enter for the full duration. There is no alternative confirmation path for users who cannot hold.

## morph-surface
- No issues found in the audit. Not exercised in a browser.
