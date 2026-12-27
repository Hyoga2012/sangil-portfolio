import type { Project } from "@/lib/project";

/** 20261227 → "2026-12-27" */
const formatRank = (rank: number) => String(rank).replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");

export function SiteFooter({ projects }: { projects: Project[] }) {
  const latest = Math.max(0, ...projects.map((project) => project.updatedRank));

  return (
    <footer className="mt-16 flex flex-col gap-2 border-t border-line pt-6 text-sm leading-relaxed text-soft md:flex-row md:justify-between md:gap-8">
      <p>이 사이트의 현장 캡처와 데이터는 개인정보 보호를 위해 비식별 처리되었습니다.</p>
      {latest > 0 && <p className="shrink-0 tabular-nums">최종 업데이트: {formatRank(latest)}</p>}
    </footer>
  );
}
