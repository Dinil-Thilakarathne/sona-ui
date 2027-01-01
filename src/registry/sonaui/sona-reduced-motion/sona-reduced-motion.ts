"use client";

import { MotionConfigContext } from "motion/react";
import { useContext, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const list = window.matchMedia(QUERY);
  list.addEventListener("change", onChange);
  return () => list.removeEventListener("change", onChange);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;

/** The server cannot know the setting, so hydration starts with motion on. */
const getServerSnapshot = () => false;

/**
 * Whether to reduce motion. True when the visitor's system asks for it, or when
 * a parent `<MotionConfig reducedMotion="always">` does.
 *
 * Unlike Motion's own `useReducedMotion`, it updates when the setting changes
 * and renders the same markup on the server and during hydration.
 *
 * `reducedMotion="never"` does not turn motion back on: it is also Motion's
 * default, so it cannot be told apart from having no `MotionConfig` at all.
 */
export function useReducedMotion() {
  const system = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  return useContext(MotionConfigContext).reducedMotion === "always" || system;
}
