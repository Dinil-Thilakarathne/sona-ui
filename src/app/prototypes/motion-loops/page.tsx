import type { Metadata } from "next";

import MotionLoopsPrototype from "@/components/prototypes/motion-loops/motion-loops-prototype";

export const metadata: Metadata = {
  title: "Motion Loops Prototype",
  description: "A stacked card loop study for Sona UI.",
};

export default function MotionLoopsPrototypePage() {
  return <MotionLoopsPrototype />;
}
