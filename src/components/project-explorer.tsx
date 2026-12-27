"use client";

import { useState } from "react";
import { CATEGORIES, STATUSES, type Project } from "@/lib/project";
import { ProjectCard } from "./project-card";
import { ProjectModal } from "./project-modal";
import { statusStyle } from "./status";
import { Timeline } from "./timeline";

const ALL = "전체";

const normalize = (text: string) => text.normalize("NFC").toLowerCase();

/** 띄어 쓴 단어를 모두 포함하는지 확인합니다. 시트 쪽 띄어쓰기는 무시합니다. */
function matchesQuery(project: Project, query: string) {
  const { title, summary, aiTools, techStack } = project;
  const text = normalize([title, summary, ...aiTools, ...techStack].join("\n")).replace(/ /g, "");
  return normalize(query)
    .split(/\s+/)
    .every((word) => text.includes(word));
}

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<string>(ALL);
  const [status, setStatus] = useState<string>(ALL);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = projects.filter(
    (project) =>
      (category === ALL || project.category === category) &&
      (status === ALL || project.status === status) &&
      matchesQuery(project, query),
  );

  function reset() {
    setCategory(ALL);
    setStatus(ALL);
    setQuery("");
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
          <div className="flex w-full items-center gap-4 md:w-auto">
            <p
              aria-live="polite"
              className="order-last shrink-0 text-sm text-soft tabular-nums md:order-first"
            >
              기록 {visible.length}개
            </p>
            {/* 모바일 글자 크기가 16px보다 작으면 iOS가 입력할 때 화면을 확대합니다. */}
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="제목, 요약, 사용 도구로 검색"
              placeholder="제목·요약·AI 도구 검색"
              className="h-10 w-full min-w-0 rounded-full border border-line bg-surface px-4 text-base placeholder:text-soft md:w-60 md:text-sm"
            />
          </div>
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
              검색·필터 초기화
            </button>
          </div>
        )}
      </section>

      {/* 타임라인과 카드가 같은 모달을 사용합니다. */}
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
