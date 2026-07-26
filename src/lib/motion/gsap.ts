import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;

/** Register GSAP plugins once per browser bundle. */
export function ensureGsap() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
    registered = true;
  }

  return { gsap, ScrollTrigger };
}
