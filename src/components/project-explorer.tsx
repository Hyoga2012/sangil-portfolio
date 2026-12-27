"use client";

import { useState } from "react";
import { CATEGORIES, STATUSES, type Project } from "@/lib/project";
import { ProjectCard } from "./project-card";
import { ProjectModal } from "./project-modal";
import { statusStyle } from "./status";
import { Timeline } from "./timeline";

const ALL = "전체";

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<string>(ALL);
  const [status, setStatus] = useState<string>(ALL);
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = projects.filter(
    (project) =>
      (category === ALL || project.category === category) &&
      (status === ALL || project.status === status),
  );

  function reset() {
    setCategory(ALL);
    setStatus(ALL);
  }

  return (
    <>
      <Timeline projects={projects} onOpen={setSelected} />

      <section aria-labelledby="archive-title" className="mt-12 sm:mt-16">
        <h2 id="archive-title" className="sr-only">
          전체 아카이브
        </h2>
        <div
          role="group"
          aria-label="분야 필터"
          className="-mx-5 flex gap-6 overflow-x-auto border-b border-line px-5 [scrollbar-width:none] sm:mx-0 sm:px-0"
        >
          {[ALL, ...CATEGORIES].map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className="-mb-px shrink-0 cursor-pointer border-b-2 border-transparent py-3 font-medium whitespace-nowrap text-soft transition-colors hover:text-ink focus-visible:-outline-offset-2 aria-pressed:border-ink aria-pressed:text-ink"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="상태 필터" className="flex flex-wrap gap-2">
            {[ALL, ...STATUSES].map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={status === item}
                onClick={() => setStatus(item)}
                className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border border-line px-3.5 text-sm font-medium text-soft transition-colors hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-canvas"
              >
                {item !== ALL && (
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full ${statusStyle(item).fill}`}
                  />
                )}
                {item}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="text-sm text-soft tabular-nums">
            기록 {visible.length}개
          </p>
        </div>

        {visible.length > 0 ? (
          <div className="mt-6 grid grid-flow-dense grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <ProjectCard
                key={project.key}
                project={project}
                onOpen={() => setSelected(project)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-line bg-surface px-6 py-16 text-center">
            <p className="text-soft">조건에 맞는 기록이 없습니다.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-4 cursor-pointer text-sm font-semibold underline underline-offset-4"
            >
              필터 초기화
            </button>
          </div>
        )}
      </section>

      {/* 타임라인과 카드가 같은 모달을 사용합니다. */}
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
