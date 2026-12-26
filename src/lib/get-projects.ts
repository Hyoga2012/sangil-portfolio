import { parseProjects } from "./parse-projects";
import type { Project } from "./project";

type Result = {
  projects: Project[];
  /** sheet: 실제 시트, sample: 개발용 예시 데이터, unset: 환경변수 없음 */
  source: "sheet" | "sample" | "unset";
};

export async function getProjects(): Promise<Result> {
  const url = process.env.NEXT_PUBLIC_SHEET_CSV_URL?.trim();

  if (!url) {
    // 예시 데이터는 개발 서버에서만 사용합니다. 배포본에는 노출되지 않습니다.
    if (process.env.NODE_ENV === "development") {
      const { readFile } = await import("node:fs/promises");
      const csv = await readFile("sample/projects.csv", "utf8");
      return { projects: parseProjects(csv), source: "sample" };
    }
    return { projects: [], source: "unset" };
  }

  const response = await fetch(url, { next: { revalidate: 60 } });

  // 여기서 에러를 던지면 ISR이 마지막으로 성공한 페이지를 계속 보여주고 다음 요청에 재시도합니다.
  if (!response.ok) {
    throw new Error(`시트 CSV를 불러오지 못했습니다. (HTTP ${response.status})`);
  }

  return { projects: parseProjects(await response.text()), source: "sheet" };
}
