import type { Metadata } from "next";

import { Film } from "@/studio/film/film";

export const metadata: Metadata = {
  title: "Sona UI — Film",
  robots: { index: false, follow: false },
};

/** Render target for `scripts/render-film.ts`. */
export default function FilmPage() {
  return <Film />;
}
