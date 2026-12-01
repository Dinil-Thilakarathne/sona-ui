import type { Metadata } from "next";
import FilmstripPrototypePicker from "@/components/prototypes/filmstrip/filmstrip-prototype-picker";
import "./prototype-picker.css";

export const metadata: Metadata = {
  title: "Filmstrip Prototype",
};

export default function FilmstripPrototypePage() {
  return <FilmstripPrototypePicker />;
}
