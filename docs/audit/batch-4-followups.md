# Audit batch 4: follow-ups

Items found during the batch 4 audit that are not fixed yet.

## radial-card-marquee
Audited at the pre-compound version on this branch. The compound API is changing it in the separate `feat/radial-card-marquee-compound` PR, so these are recorded here rather than fixed, to avoid conflicts. Re-check them after that PR lands.
- Cards use raw colours (`bg-[#f3f2ec]`, `text-[#252824]`), so they stay light in dark mode and are not themeable.
- The root `<section>` has no `relative`, while its child is `absolute inset-0`, so the layout depends on an ancestor being positioned.
- The `aria-label` ("Radial card marquee") is hard-coded English with no prop.
- Continuous motion has no pause control other than hover and press (WCAG 2.2.2). Reduced motion stops it.

## physics-scene
- Changing `gravity`, `friction`, `restitution`, `collisionForce` or `allowRotation` recreates the whole simulation and resets every body. Only `resetKey` is documented as doing that. Gravity could be applied live.
- Bodies are discovered once when the scene mounts. Children added or removed later are not added to, or removed from, the simulation.
- The reduced-motion check runs once at mount, so toggling the preference needs a remount.

## split-text
- The wrapper starts at `opacity-0` and is revealed by JavaScript after hydration. Without JavaScript, or before hydration, the text is invisible.
- The reduced-motion check runs once when the effect runs.

## stagger-text
- The effect is hover-only, with no keyboard or touch equivalent. It is decorative, so this is acceptable, but worth documenting.
- `useReducedMotion()` is null on the server, so the animated markup renders first and may switch after hydration.

## ripple-button
- `RippleButtonText` relies on the `dark:` variant. In a consumer project that uses a media-query dark mode instead of a class, the text colour logic differs.

## spinning-text
- No issues beyond the exported props type.
