"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  categoryLabel,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { heroParts } from "@/data/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type FilterValue = {
  category: ProjectCategory | null;
  choose: (next: ProjectCategory | null) => void;
};

const FilterContext = createContext<FilterValue | null>(null);

function useFilter() {
  const value = useContext(FilterContext);
  if (!value) {
    throw new Error("WorkFilter 안에서만 필터를 씁니다.");
  }
  return value;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToProjects() {
  const node = document.getElementById("프로젝트");
  if (!node) {
    return;
  }
  node.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

export function WorkFilter({ children }: { children: ReactNode }) {
  const [category, setCategory] = useState<ProjectCategory | null>(null);
  const value = useMemo<FilterValue>(
    () => ({
      category,
      choose: (next) => {
        setCategory((current) => (next !== null && current === next ? null : next));
        scrollToProjects();
      },
    }),
    [category],
  );

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

export function HeroSentence() {
  const root = useRef<HTMLDivElement>(null);
  const { category, choose } = useFilter();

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
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <h1 id="hero-name" className="hero-title">
        {heroParts.map((part, index) => {
          if (part.kind === "text") {
            return <span key={index}>{part.text}</span>;
          }
          const pressed = category === part.category;
          return (
            <button
              key={part.category}
              type="button"
              className="hero-filter"
              aria-pressed={pressed}
              aria-controls="project-list"
              onClick={() => choose(part.category)}
            >
              {part.label}
            </button>
          );
        })}
      </h1>
    </div>
  );
}

export function ProjectSection({ projects }: { projects: Project[] }) {
  const { category, choose } = useFilter();
  const visible = category
    ? projects.filter((project) => project.category === category)
    : projects;
  const label = category ? categoryLabel[category] : "전체";

  return (
    <section id="프로젝트" className="section-block">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="section-title">프로젝트</h2>
        <button
          type="button"
          className="hero-filter text-base"
          aria-pressed={category === null}
          aria-controls="project-list"
          onClick={() => choose(null)}
        >
          전체 보기
        </button>
      </div>
      <p className="mt-2 text-fg-muted" aria-live="polite">
        {label} {visible.length}건
      </p>
      <ul id="project-list" className="mt-2 grid gap-2 sm:grid-cols-2">
        {visible.length === 0 ? (
          <li className="sm:col-span-2">이 분류의 프로젝트가 없습니다.</li>
        ) : (
          visible.map((project) => (
            <li key={project.id} className="flex flex-col gap-1 border border-hairline p-2">
              <p className="text-sm text-fg-muted">{categoryLabel[project.category]}</p>
              <h3 className="text-lg font-medium">{project.title}</h3>
              <p className="text-sm text-fg-muted">{project.period}</p>
              <p>{project.role}</p>
              {project.client ? <p>발주처 {project.client}</p> : null}
            </li>
          ))
        )}
      </ul>
    </section>
  );
}
