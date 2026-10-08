import type { Metadata } from "next";
import FilmstripPrototypePicker from "@/components/prototypes/filmstrip/filmstrip-prototype-picker";

export const metadata: Metadata = {
  title: "Filmstrip Prototype",
};

export default function FilmstripPrototypePage() {
  return <FilmstripPrototypePicker />;
}
