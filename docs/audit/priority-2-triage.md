# Priority 2 triage: built but not listed

Status: partly executed. The sitemap and agent-file cleanup is in #168, and 8 of the 9 FINISH-or-FIX components are finished and listed (#169, #170). Nothing has been removed yet. The decision brief below covers the rows that still need you.

This covers the 34 components that exist in `src/registry/sonaui/` but are not in the public component list: 20 still installable through the registry, and 14 that were retired from it on 2026-09-29 (commit `02d02b8`) but still have source, docs and demos.

## How to read this

The data columns are generated from the repo (lines of code, third-party dependencies, demos, playground entries, references from site code, last commit, lint result). The recommendation and reason columns are my judgement. I have not read each component line by line, so every FINISH is a candidate for an audit batch, not a verdict.

| Recommendation | Meaning | Count |
|---|---|---:|
| FINISH | Keep, audit, fix, then list publicly | 8, **all done** |
| FIX | Keep, but a specific problem must be fixed first | 1 |
| REVIEW / DECIDE | Needs a product decision from you | 6 |
| MERGE | Overlaps another component; keep one | 2 |
| MOVE OUT | Site-specific; keep as site code, unpublish from the library | 2 |
| REMOVE | Delete from the library (source, docs, demo, playground, agent file) | 14 |
| REVISIT | Remove now, rebuild through the idea bank if approved | 1 |

## Registered but unlisted (20)

These are installable today with `shadcn add`, even though they are not on the components page. Any bug in them is already public.

| Component | LOC | Notable deps | Demo | Playground | Site refs | Last change | Lint | Recommendation | Why |
|---|---:|---|:--:|:--:|:--:|---|---|---|---|
| `activity-graph` | 979 | - | yes | yes | 2 | 2026-09-06 | clean | **DONE** (#170) | Site depends on it (docs route, contributions lib). Large (979 LOC), so audit before listing. |
| `animated-checkbox` | 55 | - | **no** | no | 0 | 2026-09-12 | 1 error | **DONE** (#169) | Pairs with animated-switch. 1 lint error, no demo, no playground entry. Small fix, then list under Actions & Inputs. |
| `animated-tabs` | 116 | - | yes | yes | 2 | 2026-09-06 | clean | **REMOVE** | Overlaps fluid-tabs (listed). Landing and hero use it, so swap those to fluid-tabs first. |
| `avatar-showcase` | 279 | - | yes | yes | 2 | 2026-08-02 | clean | **MOVE OUT** | Tied to a GitHub followers lib and a prototype page. Site-specific, not a reusable component. |
| `circular-context-menu` | 393 | - | yes | yes | 1 | 2026-09-12 | clean | **REVIEW** | Only used by a prototype page. Decide with circular-dock-menu whether circular menus are a product line. |
| `circular-dock-menu` | 246 | - | yes | yes | 1 | 2026-09-12 | clean | **DONE** (#169) | 5 commits of iteration, used on the landing page, clean lint. Confirm in an audit batch. |
| `code-block` | 383 | @icons-pack/react-simple-icons, shiki | yes | yes | 3 | 2026-10-08 | clean | **DECIDE** | Library component or site infrastructure? Heavy deps (shiki, simple-icons). The site uses its own internal copy. |
| `dot-orbit-shader` | 80 | @paper-design/shaders-react | yes | yes | 1 | 2026-07-11 | clean | **REMOVE** | Thin wrapper (80 LOC) over @paper-design/shaders-react. Merge with mesh-gradient-shader or unpublish. |
| `expandable-tabs` | 141 | react-icons | yes | yes | 2 | 2026-09-06 | clean | **REVIEW** | Distinct behaviour, but pulls in react-icons for a few icons and overlaps the tab family. Replace icons, then decide. |
| `fan-view` | 243 | - | yes | yes | 1 | 2026-09-12 | clean | **DONE** (#169) | Clean, 5 commits, used on landing. Audit then list. |
| `floating-viewer` | 340 | - | yes | yes | 0 | 2026-09-12 | clean | **MERGE** | Overlaps lightbox (both image viewers). Keep one. |
| `lightbox` | 202 | - | yes | yes | 1 | 2026-08-02 | clean | **MERGE** | Overlaps floating-viewer. Used by a prototype. |
| `link-preview` | 139 | react-icons/fa6, react-use-measure | yes | no | 1 | 2026-09-12 | clean | **FIX** | Imports react-icons/fa6 for a small icon, 9 commits, no playground entry. Replace the icon dependency, then finish. |
| `live-activity` | 728 | - | yes | yes | 0 | 2026-09-12 | clean | **DONE** (#170) | Large (728 LOC), 3 demos, strong concept. Audit before listing. |
| `mesh-gradient-shader` | 73 | @paper-design/shaders-react | yes | yes | 3 | 2026-07-11 | clean | **REMOVE** | Thin wrapper (73 LOC). The site hero uses it, so keep it as site code and unpublish from the registry. |
| `section-rail` | 830 | - | yes | yes | 0 | 2026-07-23 | clean | **REVIEW** | 830 LOC, hidden, never listed. Keep only if the job is clear; otherwise remove. |
| `smart-overflow` | 364 | - | yes | yes | 0 | 2026-09-12 | clean | **DONE** (#170) | Reasonable size, clean. No site use and no tests. Audit then list. |
| `spotlight-card` | 96 | - | yes | yes | 1 | 2026-09-12 | clean | **REMOVE** | Commodity effect (96 LOC) found in many libraries. Used on landing, so keep it as site code. |
| `stepper` | 250 | - | yes | no | 1 | 2026-09-12 | clean | **DONE** (#169) | Site installation UI depends on it. No playground entry. Audit then list under Navigation. |
| `swipe-action-row` | 144 | @ncdai/react-swipe-actions | yes | yes | 0 | 2026-09-12 | clean | **DONE** (#169) | Only unlisted component with a test. Matches an Apple reference in the idea bank. |

## Retired (14)

Removed from the registry and the agent catalog on 2026-09-29, but source, docs pages, demos and playground entries remain.

| Component | LOC | Notable deps | Demo | Playground | Site refs | Last change | Lint | Recommendation | Why |
|---|---:|---|:--:|:--:|:--:|---|---|---|---|
| `animated-segmented-control` | 85 | - | yes | yes | 0 | 2026-09-29 | clean | **REMOVE** | Overlaps the tab family. Fold into fluid-tabs as a variant if wanted. |
| `assignment-cluster` | 399 | - | yes | yes | 1 | 2026-09-12 | 2 warnings | **REMOVE** | Domain-specific (399 LOC, 2 lint warnings). Used in a showcase card only. |
| `chip` | 111 | - | yes | yes | 3 | 2026-09-12 | clean | **DECIDE** | Used by the site showcase and the morph-surface prototype. Move to site code or re-register. |
| `command-palette-preview` | 282 | - | yes | yes | 0 | 2026-09-29 | clean | **REMOVE** | Preview-only, never a real palette. Better solutions exist. |
| `cursor-hover-card` | 278 | - | yes | yes | 0 | 2026-09-15 | clean | **REMOVE** | No site use, no distinct job beyond link-preview and tooltips. |
| `expandable-data-card` | 150 | - | yes | yes | 0 | 2026-09-29 | clean | **REMOVE** | No site use, narrow job. |
| `github-star-history` | 447 | - | yes | yes | 2 | 2026-09-29 | clean | **MOVE OUT** | Used by the site API route and a lib. It is site infrastructure, not a UI component. |
| `magnetic-dock` | 199 | - | yes | yes | 0 | 2026-09-29 | clean | **REMOVE** | Overlaps circular-dock-menu and magnetic-button. Revisit only through the idea bank. |
| `notification-stack` | 242 | - | yes | yes | 0 | 2026-09-29 | clean | **REVISIT** | Matches idea 15 (Notification Group) in the idea bank. Remove now, rebuild through the idea bank if approved. |
| `radial-card-slider` | 247 | - | yes | no | 0 | 2026-09-15 | 1 warning | **REMOVE** | Overlaps radial-card-marquee. Not in the agent catalog. |
| `schedule-chip` | 335 | - | yes | yes | 1 | 2026-09-12 | clean | **DECIDE** | Referenced in the showcase config. Merge with chip or remove. |
| `smart-breadcrumbs` | 142 | - | yes | yes | 0 | 2026-09-29 | clean | **REMOVE** | Standard primitive; low value over shadcn breadcrumb. |
| `testimonial-card` | 180 | - | yes | yes | 0 | 2026-09-15 | 3 errors 2 warnings | **REMOVE** | 3 lint errors (ARIA roles) and 2 warnings, and a content card rather than an interaction. |
| `text-highlight` | 146 | - | yes | yes | 0 | 2026-09-15 | clean | **REMOVE** | Overlaps the text effects already listed (split-text, stagger-text). |


## Decision brief for the rows that need you

I read the surrounding code and usage for each. My recommendation is given first; the alternative is the other option.

| Component | What it is | Evidence | My recommendation |
|---|---|---|---|
| `code-block` | A syntax-highlighted code block with file tabs and copy. | The site ships its **own** code block (`src/components/code-block/`, about 713 lines across files) and does not use the registry one (383 lines). Two implementations of the same thing. The registry one needs `shiki`, `@icons-pack/react-simple-icons` and `animated-dropdown`. | **Remove from the registry.** It is a docs utility more than an interaction component, it is heavy, and it duplicates site code. Alternative: keep it and make the site consume it, which is a larger change. |
| `chip` | A small status chip (tone, variant, size). | Used by the docs sidebar and a morph-surface prototype. A commodity primitive (shadcn has Badge). | **Move into site code** (`src/components`), then remove from the library. |
| `schedule-chip` | A chip that opens a date, time and timezone editor (335 lines). | Only referenced by the showcase config, which still points at `public/videos/schedule-chip.mov` and a poster, so that config and those assets are dead weight. Domain-specific. | **Remove**, and delete the dead showcase entry and its video assets. If you like the idea, revisit it through the idea bank. |
| `circular-context-menu` | A radial context menu with Root, Anchor, Content and Item parts (393 lines). | Used only by a prototype page, never listed, 2 commits. It is distinct from anything standard and fits the circular dock menu and fan view you just listed. | **Finish next.** It is the one of these six that strengthens the motion identity. Alternative: keep it as a prototype only. |
| `expandable-tabs` | Icon tabs that expand to show a label. | Used by the landing hero grid. It overlaps the tab family in purpose, but the interaction (icon-only that expands) is different from fluid-tabs. It pulls in `react-icons`. | **Fix, then finish.** Replace `react-icons` with `lucide-react` or inline SVG, audit, and list under Navigation & Disclosure. |
| `section-rail` | A scroll-spy navigation rail with labels and a context card (830 lines). | No site references, never listed, 2 commits in July. Large and unaudited. | **Audit first, then decide.** If it holds up, list it; if it needs more than a few fixes, remove it. I would not decide from metadata alone. |

If you agree with all six, the next removals PR is `code-block`, `chip` (after moving it), `schedule-chip` and its assets, plus the existing REMOVE group.

## Findings that affect the decision

1. **Docs for retired components are still public.** `src/app/sitemap.ts` lists every doc page, including the 14 retired ones, so they are indexed. Their install commands point at registry entries that no longer exist. (Read from code, not checked on the live site.)
2. **Stale agent files.** `public/agent/components/<name>.json` still exists for the retired components, although `catalog.json`, `manifest.json` and `llms.txt` exclude them.
3. **The site uses several of these.** Landing, hero, showcase, prototype pages and API routes import some of them (see "Site refs"). Removing a component from the library means moving it into site code, not deleting it.
4. **Overlap is the main source of clutter.** Tab family: fluid-tabs (listed), animated-tabs, expandable-tabs, animated-segmented-control. Viewers: floating-viewer, lightbox. Circular menus: circular-context-menu, circular-dock-menu. Docks: magnetic-dock, circular-dock-menu. Radial: radial-card-marquee (listed), radial-card-slider.
5. **Heavy or odd dependencies.** `react-icons` (expandable-tabs, link-preview), `shiki` plus `simple-icons` (code-block), `@paper-design/shaders-react` (the two shaders).
6. **Missing pieces.** animated-checkbox, link-preview and stepper have no playground entry; animated-checkbox also has no demo.

## Progress and what is next

1. **Done:** retired docs out of the sitemap, stale agent files deleted (#168).
2. **Done:** the 8 FINISH components audited, fixed and listed (#169, #170).
3. **Needs your decision:** the six rows in the decision brief above.
4. **Then:** removal PRs, one per group so each can be reverted. Site-used components (`spotlight-card`, `mesh-gradient-shader`, `avatar-showcase`, `github-star-history`, `chip`, `animated-tabs`) move into site code first.
5. **Then:** audit and finish whichever of `circular-context-menu`, `expandable-tabs`, `section-rail`, `link-preview` and `swipe`-style leftovers you approve.
