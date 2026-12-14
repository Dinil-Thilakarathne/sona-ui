import type { Metadata } from "next";

import CompareTrayPrototype from "@/components/prototypes/compare-tray/compare-tray-prototype";

export const metadata: Metadata = {
  title: "Compare Tray Prototype",
  description: "A direct-manipulation comparison tray study for Sona UI.",
};

export default function CompareTrayPrototypePage() {
  return <CompareTrayPrototype />;
}
