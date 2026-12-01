import type { Metadata } from "next";

import GoalPulsePrototype from "@/components/prototypes/goal-pulse/goal-pulse-prototype";

export const metadata: Metadata = {
  title: "Goal Pulse Prototype",
  description: "A stateful segmented progress widget study for Sona UI.",
};

export default function GoalPulsePrototypePage() {
  return <GoalPulsePrototype />;
}
