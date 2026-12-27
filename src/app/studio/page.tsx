import type { Metadata } from "next";
import { Studio } from "@/components/studio/studio";
import { ThemeToggle } from "@/components/theme-toggle";
import { getProjects } from "@/lib/get-projects";

export const revalidate = 60;

// 메뉴에 링크하지 않고 검색 엔진에도 노출하지 않는 개인용 도구입니다.
// 로그인 보호는 없으므로 이 페이지에는 공개된 프로젝트 데이터만 전달합니다.
export const metadata: Metadata = {
  title: "썸네일 스튜디오",
  robots: { index: false, follow: false },
};

export default async function StudioPage() {
  const { projects } = await getProjects();
  const sorted = projects.toSorted((a, b) => a.id.localeCompare(b.id, "ko", { numeric: true }));

  return (
    <div className="mx-auto max-w-[96rem] px-5 pb-12 sm:px-8">
      <header className="flex items-center justify-between gap-6 py-6">
        <h1 className="text-2xl font-bold tracking-tight">썸네일 스튜디오</h1>
        <ThemeToggle />
      </header>
      <main>
        <Studio projects={sorted} />
      </main>
    </div>
  );
}
