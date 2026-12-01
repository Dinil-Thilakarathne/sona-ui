# Audit batch 1: follow-ups

Items found during the batch 1 audit that are not fixed yet.

## animated-dropdown
- `AnimatedDropdownItem` accepts only `onClick`. Forward Base UI item props (`closeOnClick`, `label`, aria attributes).
- The context value is rebuilt on every render, so every item re-renders when the highlight moves. Memoize it.

## animated-dialog
- `AnimatedDialogContent` accepts no extra props (`aria-label`, `initialFocus`).
