"use client";

import { useRef, useState } from "react";
import type { Project } from "@/lib/project";
import { StatusBadge, statusStyle } from "./status";

const RECENT_COUNT = 6;

type Props = { projects: Project[]; onOpen: (project: Project) => void };

/** updatedRank(20261227)를 월(202612) 단위로 묶습니다. 입력은 최신순이어야 합니다. */
function groupByMonth(projects: Project[]) {
  const groups = new Map<number, Project[]>();
  for (const project of projects) {
    const month = Math.floor(project.updatedRank / 100);
    groups.set(month, [...(groups.get(month) ?? []), project]);
  }
  return [...groups];
}

export function Timeline({ projects, onOpen }: Props) {
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const dated = projects
    .filter((project) => project.updatedRank > 0)
    .sort((a, b) => b.updatedRank - a.updatedRank);

  if (dated.length === 0) return null;

  const visible = expanded ? dated : dated.slice(0, RECENT_COUNT);

  function toggle() {
    // 긴 목록을 접을 때 화면이 엉뚱한 위치에 남지 않도록 섹션 시작으로 돌아갑니다.
    if (expanded) sectionRef.current?.scrollIntoView();
    setExpanded(!expanded);
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="timeline-title"
      className="mt-12 scroll-mt-6 sm:mt-16"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="timeline-title" className="text-xl font-bold tracking-tight sm:text-2xl">
          성장 타임라인
        </h2>
        <p className="text-sm text-soft">최근 업데이트순</p>
      </div>

      <div id="timeline-list" className="mt-5 space-y-6">
        {groupByMonth(visible).map(([month, items]) => (
          <div key={month} className="md:grid md:grid-cols-[8rem_1fr]">
            <h3 className="mb-2 text-sm font-semibold tabular-nums md:mb-0 md:pt-3">
              {Math.floor(month / 100)}년 {month % 100}월
            </h3>
            <ol className="ml-1 border-l border-line">
              {items.map((project) => (
                <li key={project.key} className="relative pl-4">
                  <span
                    aria-hidden="true"
                    className={`absolute top-[1.1rem] -left-[4.5px] size-2 rounded-full ring-4 ring-canvas ${statusStyle(project.status).fill}`}
                  />
                  <button
                    type="button"
                    onClick={() => onOpen(project)}
                    aria-haspopup="dialog"
                    className="flex w-full cursor-pointer items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-surface sm:gap-4"
                  >
                    <span className="w-9 shrink-0 text-sm leading-6 text-soft tabular-nums">
                      {project.updatedRank % 100}일
                    </span>
                    <span className="min-w-0 flex-1 leading-6 font-medium">{project.title}</span>
                    <span className="hidden shrink-0 text-sm leading-6 text-soft lg:block">
                      {project.category}
                    </span>
                    <span className="flex shrink-0 justify-end sm:w-20">
                      <StatusBadge status={project.status} />
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      {dated.length > RECENT_COUNT && (
        <button
          type="button"
          onClick={toggle}
          aria-expanded={expanded}
          aria-controls="timeline-list"
          className="mt-5 min-h-10 w-full cursor-pointer rounded-full border border-line px-5 text-sm font-semibold text-soft transition-colors hover:border-soft hover:text-ink md:ml-32 md:w-auto"
        >
          {expanded ? "최근 기록만 보기" : `전체 ${dated.length}개 보기`}
        </button>
      )}
    </section>
  );
}
