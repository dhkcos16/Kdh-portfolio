import type { ProjectCategory } from "@/data/projects";

export const site = {
  // TODO: 도메인이 정해지면 이 값만 바꿉니다.
  url: "https://kdh-portfolio-two.vercel.app",
};

export type Profile = {
  name: "김동휘";
  role: "웹 퍼블리셔";
  careerLength: "웹 퍼블리싱 4년 8개월";
  education: "명지대학교 경제학과";
  certificate: "웹디자인기능사";
  about: string[];
};

export type SkillGroup = {
  group: string;
  items: string[];
};

export type Experience = {
  id: string;
  period: string;
  org: string;
  detail: string;
  points: string[];
};

export const emailAddress = "timeseller9@naver.com";
export const githubUrl = "https://github.com/dhkcos16";

export type Contact = {
  kind: "email" | "github";
  label: string;
  href: string;
};

export type HeroPart =
  | { kind: "text"; text: string }
  | { kind: "filter"; category: ProjectCategory; label: string };

export const heroParts: HeroPart[] = [
  { kind: "text", text: "김동휘는 인스웨이브 UX컨설팅팀의 웹 퍼블리셔이며, " },
  { kind: "filter", category: "finance", label: "금융" },
  { kind: "text", text: "과 " },
  { kind: "filter", category: "edutech", label: "에듀테크" },
  { kind: "text", text: " 퍼블리싱을 했습니다." },
];

export const heroPlain = heroParts
  .map((part) => (part.kind === "text" ? part.text : part.label))
  .join("");

export const profile: Profile = {
  name: "김동휘",
  role: "웹 퍼블리셔",
  careerLength: "웹 퍼블리싱 4년 8개월",
  education: "명지대학교 경제학과",
  certificate: "웹디자인기능사",
  about: [
    "인스웨이브 UX컨설팅팀에서 디자인 시스템과 테마, MFE 팝업과 컴포넌트를 퍼블리싱합니다.",
    "KRDS(디지털 정부서비스 UI/UX 가이드라인) 기준으로 접근성 퍼블리싱을 하고, HTML을 XML로 바꾸는 자동화를 합니다.",
  ],
};

export const skills: SkillGroup[] = [
  {
    group: "마크업",
    items: [
      "HTML5",
      "CSS3 (Flexbox, Grid, CSS 변수, mask-image, clip-path, 8px 그리드)",
      "Tailwind",
    ],
  },
  {
    group: "스크립트",
    items: ["JavaScript", "jQuery", "GSAP", "React (학습 중)"],
  },
  {
    group: "도구",
    items: ["WebSquare5", "VS Code", "Cursor"],
  },
];

export const experience: Experience[] = [
  {
    id: "current",
    period: "2025.06 ~ 현재",
    org: "인스웨이브",
    detail: "UX컨설팅팀 · 웹 퍼블리셔",
    points: [
      "디자인 시스템과 테마",
      "MFE 팝업과 컴포넌트",
      "KRDS(디지털 정부서비스 UI/UX 가이드라인) 기준 접근성 퍼블리싱",
      "HTML을 XML로 바꾸는 자동화",
    ],
  },
  {
    id: "chunjae",
    period: "2021.09 ~ 2024.12",
    org: "천재교과서 퍼블리싱",
    detail: "팀원",
    points: ["퍼블리싱"],
  },
];

export const contact: Contact[] = [
  {
    kind: "email",
    label: emailAddress,
    href: `mailto:${emailAddress}`,
  },
  {
    kind: "github",
    label: "GitHub",
    href: githubUrl,
  },
];
