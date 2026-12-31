import type { Metadata } from "next";

import { Assembly } from "@/studio/film/assembly";

export const metadata: Metadata = {
  title: "Sona UI — Assembly",
  robots: { index: false, follow: false },
};

/** Test scene. Render with `bun run film -- --seconds 10 --url <this page>`. */
export default function AssemblyPage() {
  return <Assembly />;
}
