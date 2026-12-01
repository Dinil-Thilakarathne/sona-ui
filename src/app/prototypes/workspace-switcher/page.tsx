import type { Metadata } from "next";

import WorkspaceSwitcherPrototype from "@/components/prototypes/workspace-switcher/workspace-switcher-prototype";

export const metadata: Metadata = {
  title: "Workspace Switcher Prototype",
  description: "A spatial workspace switcher interaction study for Sona UI.",
};

export default function WorkspaceSwitcherPrototypePage() {
  return <WorkspaceSwitcherPrototype />;
}
