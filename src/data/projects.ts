export const projectCategories = ["finance", "edutech"] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export const categoryLabel: Record<ProjectCategory, string> = {
  finance: "금융",
  edutech: "에듀테크",
};

export type Project = {
  id: string;
  title: string;
  period: string;
  role: "퍼블리싱";
  client: string | null;
  category: ProjectCategory;
};

export const projects: Project[] = [
  {
    id: "krx-disclosure",
    title: "KRX 한국거래소 차세대 상장공시시스템",
    period: "2026.01 ~ 2026.04",
    role: "퍼블리싱",
    client: "한국거래소",
    category: "finance",
  },
  {
    id: "meritz-ui",
    title: "메리츠화재 장기가입설계 UI전환 및 리뉴얼",
    period: "2025.09 ~ 2025.10",
    role: "퍼블리싱",
    client: "메리츠화재",
    category: "finance",
  },
  {
    id: "chunjae-publishing",
    title: "천재교과서 퍼블리싱 업무",
    period: "2021.09 ~ 2024.12",
    role: "퍼블리싱",
    client: null,
    category: "edutech",
  },
];
