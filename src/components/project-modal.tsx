"use client";

import { useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import type { Project } from "@/lib/project";
import { ProgressBar, StatusBadge, TagList } from "./status";
import { Thumbnail } from "./thumbnail";

type Props = { project: Project; onClose: () => void };

export function ProjectModal({ project, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  // 네이티브 dialog가 포커스 가두기, Esc 닫기, 닫은 뒤 포커스 복원을 처리합니다.
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const close = () => ref.current?.close();
  const hasLinks = project.demoUrl || project.githubUrl;

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-modal-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && close()}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-hidden rounded-2xl border border-line bg-surface text-ink shadow-2xl backdrop:bg-black/70"
    >
      {/* 열릴 때 첫 포커스를 받도록 맨 앞에 둡니다. 뒤에 두면 하단 링크로 스크롤될 수 있습니다. */}
      <button
        type="button"
        onClick={close}
        aria-label="닫기"
        className="absolute top-3 right-3 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-5 fill-none stroke-current stroke-2"
          strokeLinecap="round"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain">
        {project.thumbnailUrl && (
          <div className="relative h-52 sm:h-72">
            <Thumbnail project={project} large />
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pr-10 text-sm text-soft">
            <StatusBadge status={project.status} />
            {project.category && <span>{project.category}</span>}
            {project.updatedAt && <span>업데이트 {project.updatedAt}</span>}
          </div>
          <h2
            id="project-modal-title"
            className="mt-3 text-2xl leading-tight font-bold tracking-tight sm:text-3xl"
          >
            {project.title}
          </h2>
          {project.summary && (
            <p className="mt-3 leading-relaxed text-soft">{project.summary}</p>
          )}
          <div className="mt-5">
            <ProgressBar value={project.progress} status={project.status} />
          </div>

          <div className="mt-8 divide-y divide-line border-t border-line">
            <Section title="기획 의도 및 필요성" text={project.whyIntent} />
            <Section title="핵심 내용·기능 및 활용 도구" text={project.howFeatures}>
              <TagGroup label="활용 AI" items={project.aiTools} filled />
              <TagGroup label="기술 스택" items={project.techStack} />
            </Section>
            <Section title="업무·실생활 성과 및 인사이트" text={project.impact} />
            <Section title="다음 목표" text={project.nextStep}>
              {hasLinks && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-85"
                    >
                      데모 바로가기
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-soft"
                    >
                      GitHub 보기
                    </a>
                  )}
                </div>
              )}
            </Section>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function Section({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <section className="py-6 last:pb-0">
      <h3 className="font-bold">{title}</h3>
      <p className="mt-2 leading-relaxed whitespace-pre-line text-soft">
        {text || "아직 작성된 내용이 없습니다."}
      </p>
      {children}
    </section>
  );
}

function TagGroup({ label, items, filled }: ComponentProps<typeof TagList>) {
  if (items.length === 0) return null;
  return (
    <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4">
      <span className="w-16 shrink-0 text-sm font-medium">{label}</span>
      <TagList items={items} label={label} filled={filled} />
    </div>
  );
}
