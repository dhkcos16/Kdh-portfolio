export type Project = {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  href: string;
};

export const projects: Project[] = [
  {
    id: "project-01",
    title: "프로젝트 01",
    summary:
      "이 카드는 자리 표시입니다. 퍼블리셔가 src/data/projects.ts를 고칩니다.",
    tags: ["HTML", "CSS"],
    href: "#",
  },
  {
    id: "project-02",
    title: "프로젝트 02",
    summary:
      "이 카드는 자리 표시입니다. 퍼블리셔가 src/data/projects.ts를 고칩니다.",
    tags: ["CSS", "JavaScript"],
    href: "#",
  },
  {
    id: "project-03",
    title: "프로젝트 03",
    summary:
      "이 카드는 자리 표시입니다. 퍼블리셔가 src/data/projects.ts를 고칩니다.",
    tags: ["JavaScript", "접근성"],
    href: "#",
  },
  {
    id: "project-04",
    title: "프로젝트 04",
    summary:
      "이 카드는 자리 표시입니다. 퍼블리셔가 src/data/projects.ts를 고칩니다.",
    tags: ["HTML", "접근성"],
    href: "#",
  },
];
