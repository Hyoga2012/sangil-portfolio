import type { Project } from "@/lib/project";
import { ProgressBar, StatusBadge, TagList } from "./status";
import { Thumbnail } from "./thumbnail";

type Props = { project: Project; onOpen: () => void };

export function ProjectCard({ project, onOpen }: Props) {
  const { featured } = project;

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-soft ${featured ? "md:col-span-2" : ""}`}
    >
      <div className={`relative flex-1 ${featured ? "min-h-56 sm:min-h-72" : "min-h-52"}`}>
        <Thumbnail project={project} large={featured} />
      </div>

      <div className="flex flex-col gap-4 p-5 sm:p-6">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3
              className={`leading-snug font-bold tracking-tight ${featured ? "text-xl sm:text-2xl" : "text-lg"}`}
            >
              {/* after가 카드 전체를 덮어 어디를 눌러도 모달이 열립니다. */}
              <button
                type="button"
                onClick={onOpen}
                aria-haspopup="dialog"
                className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ink"
              >
                {project.title}
              </button>
            </h3>
            <StatusBadge status={project.status} />
          </div>
          {project.summary && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-soft">
              {project.summary}
            </p>
          )}
        </div>
        <ProgressBar value={project.progress} status={project.status} />
        {(project.aiTools.length > 0 || project.techStack.length > 0) && (
          <div className="flex flex-wrap gap-1.5">
            <TagList items={project.aiTools} label="활용 AI" filled />
            <TagList items={project.techStack} label="기술 스택" />
          </div>
        )}
      </div>
    </article>
  );
}
