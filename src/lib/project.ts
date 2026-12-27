export const CATEGORIES = [
  "요양원 AI·자동화",
  "모바일·웹앱",
  "QR·현장점검",
  "AI 영상·콘텐츠",
  "현장 운영·성과",
  "학습·탐구·성장",
] as const;

export const STATUSES = ["완료", "거의완성", "진행중", "구상"] as const;

export type Category = (typeof CATEGORIES)[number];
export type Status = (typeof STATUSES)[number];

export type Project = {
  /** React key. 시트의 id가 비었거나 중복돼도 안전하도록 행 번호를 포함합니다. */
  key: string;
  id: string;
  title: string;
  /** 목록에 없는 값이면 시트에 적힌 그대로 유지됩니다. */
  category: string;
  status: string;
  progress: number;
  featured: boolean;
  aiTools: string[];
  techStack: string[];
  summary: string;
  whyIntent: string;
  howFeatures: string;
  impact: string;
  nextStep: string;
  thumbnailUrl: string;
  demoUrl: string;
  githubUrl: string;
  updatedAt: string;
  /** 정렬·월별 묶음용 숫자(20261227). 날짜가 없거나 읽을 수 없으면 0입니다. */
  updatedRank: number;
};
