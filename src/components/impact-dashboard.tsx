import type { Project } from "@/lib/project";
import { statusStyle } from "./status";

export function ImpactDashboard({ projects }: { projects: Project[] }) {
  const count = (...statuses: string[]) =>
    projects.filter((project) => statuses.includes(project.status)).length;

  const cards = [
    { label: "전체 아카이브", value: projects.length, dot: "bg-ink" },
    { label: "완료 / 실전 운영중", value: count("완료"), dot: statusStyle("완료").fill },
    {
      label: "진행중 / 거의완성",
      value: count("진행중", "거의완성"),
      dot: statusStyle("진행중").fill,
    },
    { label: "구상 / 탐구중", value: count("구상"), dot: statusStyle("구상").fill },
  ];

  return (
    <section aria-label="아카이브 현황">
      <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="flex flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6"
          >
            <dt className="flex items-center gap-2 text-sm text-soft">
              <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${card.dot}`} />
              {card.label}
            </dt>
            <dd className="mt-3 text-4xl font-bold tracking-tight tabular-nums sm:text-5xl">
              {card.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
