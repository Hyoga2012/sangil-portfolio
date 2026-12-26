const STYLES: Record<string, { fill: string; badge: string }> = {
  완료: {
    fill: "bg-emerald-500",
    badge: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300",
  },
  거의완성: {
    fill: "bg-sky-500",
    badge: "bg-sky-500/15 text-sky-800 dark:text-sky-300",
  },
  진행중: {
    fill: "bg-amber-500",
    badge: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  },
};

const NEUTRAL = { fill: "bg-zinc-500", badge: "bg-raised text-soft" };

export const statusStyle = (status: string) => STYLES[status] ?? NEUTRAL;

export function StatusBadge({ status }: { status: string }) {
  if (!status) return null;
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle(status).badge}`}
    >
      {status}
    </span>
  );
}

export function ProgressBar({ value, status }: { value: number; status: string }) {
  return (
    <div className="flex items-center gap-3">
      <div
        role="progressbar"
        aria-label="진행률"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-raised"
      >
        <div
          className={`h-full rounded-full ${statusStyle(status).fill}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-sm font-semibold tabular-nums">{value}%</span>
    </div>
  );
}

type TagListProps = {
  items: string[];
  label: string;
  /** 활용 AI처럼 강조할 태그는 배경을 채워 기술 스택과 구분합니다. */
  filled?: boolean;
};

export function TagList({ items, label, filled = false }: TagListProps) {
  if (items.length === 0) return null;
  const style = filled ? "border-transparent bg-raised text-ink" : "border-line text-soft";
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item, index) => (
        <li
          key={`${item}-${index}`}
          className={`rounded-md border px-2 py-1 text-xs font-medium ${style}`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
