# Design tokens, motion tokens, and the UI SDK underlay

Status: Phase 1 in progress (tokens added to `sona-theme`, pilot components migrated); Phase 2 not started. Branch: `feat/motion-tokens`.

## Problem

Copying a Sona component into another project should just work. Today it can fail in four ways:

1. **Missing tokens.** Components use shadcn semantic names (`bg-popover`, `ring-ring`). `sona-theme` adds only `radius-sona` and three `danger-*` colours.
2. **Motion is split.** `sona-motion.ts` holds JS transitions (used by 9 components). CSS-driven components (`accordion`, `animated-dropdown`) hard-code their own durations and easing.
3. **Hidden imports.** 54 files import `@/lib/sona-utils`, 9 import `@/lib/sona-motion`. These only resolve if the CLI installed them.
4. **Raw values.** `bubble-up-button` uses `text-white`, `nextjsIcon.tsx` uses raw colours.

## Phase 1: tokens (independent of UI SDK)

- Define motion as CSS variables in `sona-theme`: `--sona-duration-{instant,fast,base,slow}` and `--sona-ease-{enter,exit,move}`.
- `sona-motion.ts` keeps its API but reads the same values, so CSS and JS components share one source.
- Replace hard-coded durations and easing in CSS components with the variables.
- Add a "Required tokens" list to each component's docs, generated from the component source.
- Extend `check:registry-consumers` to install each component into an empty shadcn project and typecheck it. This is the real guard for the copy-and-use scenario.
- Document the motion tokens next to the colour tokens in `design-token.mdx`.

## Phase 2: UI SDK as the underlay

What UI SDK is (from ui-sdk.dev, read 2026-11): headless behaviours from `vercel-labs`, in beta. Packages `@ui-sdk/core` and `@ui-sdk/react` (React 19+). Parts render unstyled, take a `render` prop, and expose `data-slot`, `data-open`, `data-starting-style` and `data-ending-style`. It has Dialog and Accordion primitives, CSS-driven motion, and an agent bridge (`createAgent`).

Not verified: licence, bundle size, version number, any Base UI interop, and a reduced-motion API (the docs only show a CSS media query).

Plan:
1. **Spike** on two components, `accordion` and `animated-dialog`, behind a branch. Reimplement them on `@ui-sdk/react` and keep the public Sona props unchanged. Compare bundle size, a11y, interruptibility and exit animation against the Base UI versions.
2. **Gate.** Proceed only if licence and size are acceptable, the spike matches Base UI behaviour, and the beta API has been stable across the spike.
3. **Migrate** component by component, one PR each, keeping Base UI where UI SDK has no equivalent primitive.
4. **Agent layer.** Expose `createAgent` as an optional add-on once the primitives are in.

Tokens and UI SDK are separate layers and do not conflict. UI SDK owns behaviour and state and exposes it as `data-*` attributes. Sona's motion tokens own timing. UI SDK's motion is CSS-driven, so the CSS variables apply directly. Components that use Motion-library springs keep that JS mechanism on top of UI SDK's state.

Risks: beta APIs can change, and two behaviour layers coexist during migration.
