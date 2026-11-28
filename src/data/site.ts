export type Profile = {
  name: "김동휘";
  role: "웹 퍼블리셔";
  intro: string;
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

export type Contact = {
  kind: "email" | "github";
  label: string;
  href: string;
  todo: true;
};

export const profile: Profile = {
  name: "김동휘",
  role: "웹 퍼블리셔",
  intro:
    "인스웨이브 UX컨설팅팀에서 웹 퍼블리싱을 합니다. 그 전에 웹 퍼블리싱을 4년 했습니다.",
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
    id: "prior",
    period: "이전 4년",
    org: "이전 경력",
    detail: "웹 퍼블리싱",
    points: ["웹 퍼블리싱 실무를 4년 했습니다."],
  },
];

export const contact: Contact[] = [
  {
    kind: "email",
    label: "TODO: 이메일",
    href: "mailto:todo@example.com",
    todo: true,
  },
  {
    kind: "github",
    label: "TODO: GitHub",
    href: "https://github.com/TODO",
    todo: true,
  },
];
