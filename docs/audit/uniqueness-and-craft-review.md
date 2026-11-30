# Uniqueness and craft review of the eight newly listed components

Status: review for you to decide. Nothing has been unlisted or changed because of it.

This covers the eight components finished in #169 and #170. Each is judged on three things:

1. **Unique:** can we say, in one sentence, what it does that the best existing alternatives do not?
2. **Crafted:** tests, reduced motion, keyboard and screen-reader behaviour, tokens, demo, playground entry.
3. **On brand:** does motion carry meaning, or is it decoration? Sona is a motion library, so a component with no motion needs a strong reason to be here.

Uniqueness evidence comes from web searches run on 2026-11-30 (standard mode, search snippets only). I did not open or test the alternatives, so "exists" is reliable and "better or worse than ours" is not. Craft evidence comes from the audits in this repo.

## Verdicts

| Component | Unique? | Crafted? | On brand? | Verdict |
|---|---|---|---|---|
| `live-activity` | **Yes, with a caveat.** A web island component exists (`react-live-island`, render-prop based). Ours has a compound API, shared-element transitions between views, touch gestures, interruptible motion and focus transfer. | Strong: reduced motion, `inert` views, focus recovery, 3 demos. Weak: one small test, blank before hydration. | Yes, and it matches the idea bank (Activity Capsule). | **Keep, and feature it.** Add tests for gestures and focus transfer. |
| `smart-overflow` | **Partly.** Priority-plus overflow is a known pattern with many packages (react-priority-plus-nav, Fluent's priority-overflow, Tabler, PatternFly). Ours adds animated reflow, priority tiers and focus recovery into the menu. | Good: reduced motion in 6 places, focus recovery, now tested. | Yes, the reflow is animated. | **Keep.** One design issue below. |
| `activity-graph` | **Weak.** Heatmap and contribution-graph components are plentiful (shadcn.io, 21st.dev, assistant-ui heat-graph, others). Ours has roving keyboard navigation and a direction-aware tooltip. | Good keyboard model, but the ARIA grid has no `row` elements, which is invalid. 978 lines for a crowded category. | Moderately: tooltip motion only. | **Keep only if the ARIA is fixed and the tooltip motion is the headline.** Otherwise unlist. |
| `circular-dock-menu` and `fan-view` | **Modest.** Radial and fan-out menus are common (a Motion example, ShadcnSpace "Context Menu Radial Bubble", react-radial-menu, react-circular-menu). | **The two files are about 73% identical code.** Fixed pixel arcs clip on narrow screens. | Yes, the fan-out is the point. | **Merge into one component** with an arc or fan layout option. Two entries for one idea dilutes the library. |
| `swipe-action-row` | **Low.** It is a styled wrapper around the third-party `@ncdai/react-swipe-actions`. The gesture and physics are theirs. | Fine, but the craft is mostly in the dependency. | Gesture-driven, so yes. | **Keep only with honest framing:** credit the dependency in the docs and say what Sona adds (styling, tokens, composition). Otherwise it reads as our own work. |
| `animated-checkbox` | **No.** Animated draw-checkmark checkboxes are everywhere (21st.dev has many, shadcnstudio, and Motion's own Base UI example). Ours is 79 lines over Base UI. | Fine, small. | Motion is decorative. | **Do not headline it.** Unlist, or keep as a minor utility with no `new` tag. |
| `stepper` | **No.** Many exist (ReUI on Base UI with about 15 variants, Origin UI, Dice UI, Shadcnblocks, Creative Tim). | Accessible after the audit, but **it has no motion at all and no completed or error state.** | **No.** A motion library listing a static stepper. | **Unlist until it is reworked** with real motion (animated progress track, step transitions, completion state), or drop it. |

## Findings that need a decision

1. **Two components fail the bar today:** `stepper` (not unique, not on brand) and `animated-checkbox` (not unique). Listing them weakens the stronger ones.
2. **`circular-dock-menu` and `fan-view` should be one component.** Merging also fixes the shared responsive-arc problem once.
3. **`smart-overflow` can hide its primary action.** Design guidance found in the search results says an overflow menu should not hide the primary action (Singapore Design System) and should not be used for two or fewer actions (PatternFly). Ours moves `priority="primary"` into the menu as a last resort. Options: pin primary actions, or document the behaviour and add a `minVisible` option.
4. **`activity-graph` is in the most crowded category** and carries the invalid ARIA structure. It needs a clear reason to exist beyond "ours also works".
5. **`swipe-action-row` depends on someone else's gesture code.** Fine for a registry, but the docs must say so.

## A bar for anything new

Proposed admission checklist, building on the principles in `docs/motion-idea-bank.md`:

- **Unique:** one sentence naming what it does that the top three alternatives do not. If the sentence is "it also animates", it fails.
- **Motion carries meaning:** the motion explains a state change. A static component does not belong in a motion library.
- **No duplicates:** if an existing component shares most of its code or purpose, extend that one.
- **Crafted:** keyboard and screen-reader behaviour checked, reduced motion honoured, motion tokens used, no raw colours, demo, playground entry, at least one test that fails on a regression.
- **Honest about dependencies:** if a third-party library does the hard part, the docs say so.

## What I recommend, in order

1. Unlist `stepper` and `animated-checkbox` now (one small commit each, trivially reverted). Rework `stepper` with real motion later if you want it back.
2. Merge `circular-dock-menu` and `fan-view` into one component.
3. Decide `smart-overflow`'s primary-action behaviour, and `activity-graph`'s ARIA structure.
4. Add the credit and framing to the `swipe-action-row` docs.
5. Put the checklist above into `CONTRIBUTING.md` so new components are held to it.
