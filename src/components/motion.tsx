"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HeroIntro({
  name,
  role,
  intro,
}: {
  name: string;
  role: string;
  intro: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        return;
      }

      gsap.from("[data-hero]", {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <h1
        id="hero-name"
        data-hero
        className="font-serif text-4xl leading-tight font-medium sm:text-5xl"
      >
        {name}
      </h1>
      <p data-hero className="mt-2 text-lg text-accent">
        {role}
      </p>
      <p data-hero className="mt-2 max-w-prose leading-relaxed">
        {intro}
      </p>
    </div>
  );
}

export function Reveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        return;
      }

      gsap.from(root.current, {
        y: 16,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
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
