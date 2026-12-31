import type { Metadata } from "next";

import { Journey } from "@/studio/film/journey";

export const metadata: Metadata = {
  title: "Sona UI — Journey",
  robots: { index: false, follow: false },
};

/** Test scene. Render with `bun run film -- --seconds 16 --url <this page>`. */
export default function JourneyPage() {
  return <Journey />;
}
