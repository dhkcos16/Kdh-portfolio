"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef, type ReactNode } from "react";
import { portfolioEase, prefersReducedMotion } from "@/components/motion-prefs";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

function showBlock(node: HTMLElement) {
  gsap.set(node, { clearProps: "clipPath" });
}

export function Reveal({
  children,
  lines = false,
}: {
  children: ReactNode;
  lines?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const rootEl = root.current;
      if (!rootEl || prefersReducedMotion()) {
        return;
      }

      if (lines) {
        const heading = rootEl.querySelector("h2, h3");
        if (!heading) {
          return;
        }
        let played = false;
        const split = SplitText.create(heading, {
          type: "lines",
          mask: "lines",
          aria: "none",
          autoSplit: true,
          linesClass: "reveal-line",
          onSplit(self) {
            if (played) {
              return;
            }
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 0.7,
              stagger: 0.08,
              ease: portfolioEase(),
              scrollTrigger: {
                trigger: heading,
                start: "top 85%",
                once: true,
              },
              onComplete() {
                played = true;
              },
            });
          },
        });
        return () => {
          split.revert();
        };
      }

      const tween = gsap.fromTo(
        rootEl,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.8,
          ease: portfolioEase(),
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: rootEl,
            start: "top 85%",
            once: true,
          },
        },
      );

      const show = () => {
        tween.scrollTrigger?.kill(false);
        tween.progress(1);
        showBlock(rootEl);
      };
      rootEl.addEventListener("focusin", show);

      return () => {
        rootEl.removeEventListener("focusin", show);
      };
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
