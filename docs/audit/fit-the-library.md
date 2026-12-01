# How to make the weaker components fit Sona UI

Status: investigation, for you to choose from. Nothing is built. Effort is relative (S, M, L), not a time estimate. Every concept below comes from `docs/motion-idea-bank.md`, which says its novelty is unvalidated, and I have not prototyped any of them. Feasibility is judged from the code that already exists.

Follows `uniqueness-and-craft-review.md`.

## What "fits Sona" means

From the library itself and the idea bank's admission principles, a component fits when:

1. **Motion explains a state change.** If you remove the motion, something is lost besides decoration.
2. **A state keeps its identity** while it changes size, position or content (shared elements, one persistent surface).
3. **Motion is interruptible**: reversing mid-transition continues from the rendered state.
4. **It is composable and tokenised**: compound parts, motion tokens, semantic colours, a reduced-motion contract.
5. **Existing components cannot cover it.**

Honest limit: almost nothing here is novel as a bare idea. Radial menus, steppers, heatmaps and swipe rows all exist. What can be distinct is the combination: continuity, interruptibility, and a composable API, built to the same bar as `morph-surface` and `live-activity`.

## Per component

### stepper → Step Handoff (idea 38)
- **Today:** a static tab-like list with no motion and no completed or error state.
- **Gap:** this is the weakest fit. The job it should do, keeping finished decisions editable while the next one opens, needs motion to make sense.
- **Sona angle:** the active step is a full panel; when you move on it collapses into a compact, editable summary row, and the next step opens beneath it. Going back reverses the relationship. Completed, active and upcoming are three visual states, and the transition between them is the point.
- **Motion:** height and content morph for panel to summary (the same continuity `morph-surface` gives), a progress track that fills between steps, and a drawn completion mark.
- **API sketch:** keep `Stepper`, `StepperItem`, `StepperTrigger`; add `StepperSummary` (the collapsed form), `status` per item (`complete | active | upcoming | error`), and keep controlled `value`.
- **Reuse:** the existing parts and tests; `morph-surface` for panel-to-summary resizing; `animated-checkbox`'s drawn mark for completion.
- **Effort:** M. **Risk:** focus management when a panel collapses (the bank flags this), and the consumer owns validation, so the component must not decide that a step is "valid".

### animated-checkbox → fold into selection, or retire
- **Gap:** no angle of its own. A checkbox is a control, and the checkmark animation is the only difference.
- **Option A (recommended):** retire it as a standalone entry. Keep the drawn-mark animation as an internal piece that `stepper` (completion) and a future selection component reuse.
- **Option B:** make it earn its place through Selection Toolbar (idea 24): checking items morphs the browsing toolbar into selected-count batch controls. The checkbox is then a part of a flow, not a product.
- **Effort:** A is S. B is L and belongs in the idea bank queue.

### swipe-action-row → Swipe Action Row, as the idea bank specifies it (idea 08, with idea 32)
- **Today:** a styled wrapper over a third-party gesture library.
- **Gap:** what makes the bank's version Sona's is what happens after the swipe: a committed action removes the row and **closes the gap**, and the removal can become an **undo placeholder in the same position** (Undo Slot, idea 32), with a visible menu alternative for keyboard users.
- **Motion:** row follows the pointer, actions reveal, then cancel restores the row or commit collapses the row height and leaves an undo slot.
- **API sketch:** add an `onCommit` flow, a `removed` state that collapses height, and an optional `UndoSlot` part with explicit timing that does not expire while focused.
- **Reuse:** the existing wrapper for the gesture itself, plus the same height-collapse behaviour as stepper.
- **Effort:** M. **Risk:** timing and data ownership for undo (the consumer owns real undo semantics).

### circular-dock-menu + fan-view → one Fan Menu, with a press-slide-release mode (idea 04)
- **Today:** two files about 73% identical, click to open, fixed pixel arcs.
- **Gap:** click-to-open radial menus are the crowded part. Press, slide and release to choose is the part that feels physical.
- **Sona angle:** one component with a `layout` of `arc | fan`. Pointer-down opens it; sliding over a choice highlights it with a spring; release commits; a quick tap leaves it open for keyboard and click users. Fan positions become responsive so nothing clips.
- **API sketch:** `FanMenu` with `Trigger`, `Item`, `layout`, and a shared `getArcPosition` helper. The two existing positioning functions already exist and become layouts.
- **Reuse:** both current components, the Escape and focus fixes from #169.
- **Effort:** M. **Risk:** distinguishing press-hold from a tap, and touch scrolling.

### activity-graph → zoomable time levels (idea 07), or accept being a plain heatmap
- **Gap:** the crowded category. What it has is good keyboard navigation and a direction-aware tooltip, which is a small hook.
- **Sona angle:** year, month and day levels with a shared-element zoom. Selecting a month expands its cells into a larger grid while keeping the selected cell anchored, and a morphing summary shows the range total.
- **API sketch:** a `level` prop, a controlled `onLevelChange`, and a range selection mode (drag across cells).
- **Reuse:** the existing model and keyboard handling; `layoutId` is already used in this component's tooltip.
- **Effort:** L. **Risk:** big, and it still has to fix the ARIA row structure first.
- **Cheaper alternative:** keep it as a plain heatmap, fix the ARIA, and stop headlining it. That is honest and S.

### smart-overflow → keep, change one behaviour
- **Gap:** the animated reflow is the angle. The issue is hiding the primary action.
- **Change:** make `priority="primary"` pin by default, with a `minVisible` option, and a documented rule for two or fewer actions.
- **Effort:** S. **Risk:** low.

### live-activity → extend to the full Activity Capsule lifecycle (idea 02)
- **Gap:** it already fits. The bank's version adds status lifecycle: compact, progress, then success or failure, with polite announcements that never speak every percentage tick.
- **Change:** add a `status` model and an announcer, plus tests for gestures and focus transfer.
- **Effort:** S to M.

## Shared building blocks (build once, used three times)

| Block | Used by | Notes |
|---|---|---|
| **Height-collapse with continuity** | stepper panel to summary, swipe row gap-close, undo slot | `morph-surface` already solves resizing a persistent surface; extract the collapse behaviour into a small shared primitive. |
| **Drawn completion mark** | stepper completion, a future selection checkbox | Already exists inside `animated-checkbox`. |
| **Arc and fan layout helpers** | fan menu | Two near-identical functions already exist. |

Building the first block before the components that need it avoids three separate implementations.

## Suggested order

1. **S fixes first:** `smart-overflow` primary pinning, decide `activity-graph` (plain heatmap with fixed ARIA, or the L plan), retire `animated-checkbox` as a standalone entry.
2. **Extract the height-collapse primitive**, then **Step Handoff** (`stepper`) and **Swipe Action Row with Undo Slot**, since both depend on it.
3. **Fan Menu** (merge of the dock menu and fan view).
4. **Activity Capsule lifecycle** for `live-activity`.

## Before building any of these

The idea bank's own rule: confirm the recurring job, three real demo contexts, and why an existing component cannot cover it, then agree on geometry before code. For each concept you pick I would run a focused uniqueness check first, then write a short implementation brief for your approval.

## Decisions needed from you

1. `stepper`: rework as Step Handoff, or unlist?
2. `animated-checkbox`: retire as a standalone entry (my recommendation), or invest in Selection Toolbar?
3. Fan menu: merge the two components, and include the press-slide-release mode?
4. `activity-graph`: plain heatmap with fixed ARIA, or the zoomable levels plan?
5. `swipe-action-row`: take it to the bank's version with undo, or keep it as a documented wrapper?
