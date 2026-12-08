"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };

/** Media conditions shared by every choreography, so all motion obeys the same rules. */
export const MOTION = {
  ok: "(prefers-reduced-motion: no-preference)",
  desktop: "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
  mobile: "(prefers-reduced-motion: no-preference) and (max-width: 1023px)",
} as const;
