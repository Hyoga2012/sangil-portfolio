import { ImpactDashboard } from "@/components/impact-dashboard";
import { ProfileSummary } from "@/components/profile-summary";
import { ProjectExplorer } from "@/components/project-explorer";
import { SiteFooter } from "@/components/site-footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { getProjects } from "@/lib/get-projects";

// 60초마다 시트를 다시 확인합니다. (ISR)
export const revalidate = 60;

export default async function Home() {
  const { projects, source } = await getProjects();

  return (
    <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-8">
      <header className="flex items-start justify-between gap-6 pt-12 pb-10 sm:pt-20 sm:pb-14">
        <div>
          <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
            박상일 · 현장 운영자 & AI 실버테크 빌더
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-soft sm:text-lg">
            16년 차 요양원 운영 성과, AI·자동화 구축 결과물, 그리고 현재의 학습·탐구 기록을
            실시간으로 모으는 아카이브
          </p>
        </div>
        <ThemeToggle />
      </header>

      <main>
        {source === "sample" && (
          <p className="mb-6 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm leading-relaxed">
            지금은 예시 데이터입니다. <code>.env.local</code>의{" "}
            <code>NEXT_PUBLIC_SHEET_CSV_URL</code>에 구글 시트 CSV 주소를 넣고 개발 서버를 다시
            시작하세요.
          </p>
        )}

        <div className="grid gap-3 sm:gap-4">
          <ProfileSummary />
          <ImpactDashboard projects={projects} />
        </div>

        {projects.length > 0 ? (
          <ProjectExplorer projects={projects} />
        ) : (
          <p className="mt-12 rounded-2xl border border-line bg-surface px-6 py-16 text-center text-soft">
            {source === "unset"
              ? "NEXT_PUBLIC_SHEET_CSV_URL 환경변수가 설정되지 않았습니다."
              : "아직 공개된 기록이 없습니다."}
          </p>
        )}
      </main>

      <SiteFooter projects={projects} />
    </div>
  );
}
