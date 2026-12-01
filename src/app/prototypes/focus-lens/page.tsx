import type { Metadata } from "next";

import FocusLensPrototype from "@/components/prototypes/focus-lens/focus-lens-prototype";

export const metadata: Metadata = {
  title: "Focus Lens Prototype",
  description: "A collection-density interaction study for Sona UI.",
};

export default function FocusLensPrototypePage() {
  return <FocusLensPrototype />;
}
