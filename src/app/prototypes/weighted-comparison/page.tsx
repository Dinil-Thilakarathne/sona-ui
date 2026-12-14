import type { Metadata } from "next";

import WeightedComparisonPrototype from "@/components/prototypes/weighted-comparison/weighted-comparison-prototype";

export const metadata: Metadata = {
  title: "Weighted Comparison Prototype",
  description: "A direct-manipulation two-panel comparison slider study.",
};

export default function WeightedComparisonPrototypePage() {
  return <WeightedComparisonPrototype />;
}
