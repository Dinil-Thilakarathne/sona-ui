"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";

import { motionTransition } from "@/lib/sona-motion";
import { useReducedMotion } from "@/lib/sona-reduced-motion";

export interface CollapseProps {
  /** Whether the content is shown. */
  open: boolean;
  /** Content that grows and shrinks with `open`. */
  children: ReactNode;
  /** Additional classes for the animated wrapper. */
  className?: string;
  /**
   * Keep the content mounted while closed (hidden and inert) so its state is
   * preserved. @default false
   */
  keepMounted?: boolean;
  /** Called after the closing animation has finished and the content unmounted. */
  onExitComplete?: () => void;
}

/**
 * Animates a block between zero height and its natural height.
 *
 * Interruptible: reversing mid-transition continues from the rendered height.
 * Under reduced motion the change is immediate. The wrapper clips its
 * content, so leave a little padding inside for focus rings.
 */
export function Collapse({
  open,
  children,
  className,
  keepMounted = false,
  onExitComplete,
}: CollapseProps) {
  const reduce = useReducedMotion();
  const transition = reduce
    ? motionTransition.instant
    : motionTransition.spatial;

  if (keepMounted) {
    return (
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={transition}
        style={{ overflow: "hidden" }}
        className={className}
        inert={!open}
        aria-hidden={!open}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <AnimatePresence initial={false} onExitComplete={onExitComplete}>
      {open ? (
        <motion.div
          key="collapse"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={transition}
          style={{ overflow: "hidden" }}
          className={className}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default Collapse;
