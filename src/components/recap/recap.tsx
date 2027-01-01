"use client";

import { useEffect } from "react";

import { Finale, RecapFooter } from "./finale";
import { Library } from "./library";
import { ScrollTrigger } from "./motion";
import { November } from "./november";
import { Opening } from "./opening";
import { September } from "./september";
import { YearLine } from "./year-line";

export function Recap() {
  // Text settles into its real size once the fonts arrive; scene positions follow.
  useEffect(() => {
    let mounted = true;
    document.fonts.ready.then(() => {
      if (mounted) ScrollTrigger.refresh();
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main className="relative z-10">
      <Opening />
      <YearLine />
      <September />
      <Library />
      <November />
      <Finale />
      <RecapFooter />
    </main>
  );
}
