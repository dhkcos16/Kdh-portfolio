"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";
import { portfolioEase, prefersReducedMotion } from "@/components/motion-prefs";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Reveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();

      gsap.from(root.current, {
        y: reduce ? 0 : 16,
        opacity: 0,
        duration: reduce ? 0.2 : 0.3,
        ease: portfolioEase(),
        scrollTrigger: {
          trigger: root.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
