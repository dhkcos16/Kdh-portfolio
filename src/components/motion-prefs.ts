"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

let ease: ReturnType<typeof CustomEase.create> | undefined;

export function portfolioEase() {
  if (!ease) {
    gsap.registerPlugin(CustomEase);
    ease = CustomEase.create("portfolioOut", "0.23, 1, 0.32, 1");
  }
  return ease;
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
