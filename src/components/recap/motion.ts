"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { motionEasing } from "@/lib/sona-motion";

gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase);

// GSAP only installs plugins in a browser, so eases cannot be made on the server.
if (typeof window !== "undefined") {
  CustomEase.create("sona-enter", motionEasing.enter.join(","));
  CustomEase.create("sona-move", motionEasing.move.join(","));
}

/** Scroll-driven scenes only exist under this query. Without it the page is a plain document. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };
