"use client";

import { toBlob } from "html-to-image";
import { useEffect, useRef, useState, type DragEvent, type ReactNode } from "react";
import { CATEGORIES, type Project } from "@/lib/project";
import { gradientOf } from "../thumbnail";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  DEVICES,
  TEMPLATES,
  THEMES,
  ThumbnailCanvas,
  type DeviceId,
  type TemplateId,
  type ThemeId,
} from "./thumbnail-canvas";

const EMPTY = { id: "", title: "", category: CATEGORIES[0] as string, summary: "", aiTools: "" };

const toFields = (project?: Project) =>
  project
    ? {
        id: project.id,
        title: project.title,
        category: project.category,
        summary: project.summary,
        aiTools: project.aiTools.join(", "),
      }
    : EMPTY;

/** "P-01" → "p01.png", "1" → "p01.png" */
function toFileName(id: string) {
  const name = id.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!name) return "thumbnail.png";
  return /^\d+$/.test(name) ? `p${name.padStart(2, "0")}.png` : `${name}.png`;
}

function readImage(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      // 브라우저가 실제로 그릴 수 있는 이미지인지 확인합니다. (HEIC 등은 여기서 걸러집니다.)
      const url = String(reader.result);
      const image = new Image();
      image.onload = () => resolve(url);
      image.onerror = () => reject(new Error("지원하지 않는 이미지 형식"));
      image.src = url;
    };
    reader.readAsDataURL(file);
  });
}

const inputClass =
  "w-full rounded-lg border border-line bg-surface px-3 py-2 text-base placeholder:text-soft md:text-sm";

export function Studio({ projects }: { projects: Project[] }) {
  const [selectedKey, setSelectedKey] = useState(projects[0]?.key ?? "");
  const [fields, setFields] = useState(() => toFields(projects[0]));
  const [template, setTemplate] = useState<TemplateId>("typo");
  const [device, setDevice] = useState<DeviceId>("phone");
  const [themeId, setThemeId] = useState<ThemeId>("category");
  const [image, setImage] = useState({ url: "", name: "" });
  const [dragging, setDragging] = useState(false);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const canvasRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    const observer = new ResizeObserver(([entry]) =>
      setScale(entry.contentRect.width / CANVAS_WIDTH),
    );
    observer.observe(preview);
    return () => observer.disconnect();
  }, []);

  const fileName = toFileName(fields.id);
  const path = `/thumbnails/${fileName}`;
  const needsImage = template !== "typo" && !image.url;
  const categories = [...new Set([...CATEGORIES, fields.category])].filter(Boolean);

  function update(patch: Partial<typeof fields>) {
    setFields((current) => ({ ...current, ...patch }));
    setCopied(false);
  }

  function selectProject(key: string) {
    setSelectedKey(key);
    update(toFields(projects.find((project) => project.key === key)));
    // 이전 프로젝트의 캡처가 다른 파일명으로 저장되는 실수를 막습니다.
    setImage({ url: "", name: "" });
    setError("");
  }

  async function loadFile(file?: File) {
    if (!file) return;
    try {
      setImage({ url: await readImage(file), name: file.name });
      setError("");
      if (template === "typo") setTemplate("browser");
    } catch {
      setError("이미지를 읽을 수 없습니다. PNG, JPG, WebP 파일을 사용해 주세요.");
    }
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    void loadFile(event.dataTransfer.files[0]);
  }

  async function download() {
    if (!canvasRef.current) return;
    setSaving(true);
    setError("");
    try {
      const blob = await toBlob(canvasRef.current, {
        width: CANVAS_WIDTH,
        height: CANVAS_HEIGHT,
        pixelRatio: 1,
        waitForFonts: true,
      });
      if (!blob) throw new Error("PNG 인코딩 실패");
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch (cause) {
      console.error(cause);
      setError("PNG를 만들지 못했습니다. 새로고침한 뒤 다시 시도해 주세요.");
    } finally {
      setSaving(false);
    }
  }

  async function copyPath() {
    try {
      await navigator.clipboard.writeText(path);
      setCopied(true);
      setError("");
    } catch {
      setError("자동으로 복사하지 못했습니다. 경로를 직접 선택해 복사해 주세요.");
    }
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
      }}
      onDrop={handleDrop}
      className="grid items-start gap-6 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-8"
    >
      <div className="grid gap-5 max-lg:order-last">
        <Field label="프로젝트">
          <select
            value={selectedKey}
            onChange={(event) => selectProject(event.target.value)}
            className={inputClass}
          >
            {projects.map((project) => (
              <option key={project.key} value={project.key}>
                {project.id ? `${project.id} · ${project.title}` : project.title}
              </option>
            ))}
            <option value="">직접 입력</option>
          </select>
        </Field>

        <Choices label="레이아웃" items={TEMPLATES} value={template} onChange={setTemplate} />

        {template === "mobile" && (
          <Choices label="기기" items={DEVICES} value={device} onChange={setDevice} />
        )}

        {template !== "typo" && (
          <div>
            <span className="text-sm font-semibold">스크린샷</span>
            <label
              className={`mt-2 flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed px-4 py-6 text-center text-sm transition-colors focus-within:border-ink hover:border-soft ${
                dragging ? "border-ink bg-raised" : "border-line bg-surface"
              }`}
            >
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) => {
                  void loadFile(event.target.files?.[0]);
                  // 같은 파일을 다시 골라도 change 이벤트가 발생하게 합니다.
                  event.target.value = "";
                }}
              />
              <span className="font-medium">
                {image.name || "이미지를 끌어다 놓거나 눌러서 선택"}
              </span>
              <span className="text-soft">
                {image.name ? "눌러서 다른 이미지로 바꾸기" : "서버로 전송되지 않습니다"}
              </span>
            </label>
          </div>
        )}

        <div role="group" aria-label="배경">
          <span className="text-sm font-semibold">배경</span>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {THEMES.map((theme) => (
              <button
                key={theme.id}
                type="button"
                aria-pressed={themeId === theme.id}
                onClick={() => setThemeId(theme.id)}
                className="cursor-pointer rounded-lg border border-line p-1.5 text-xs font-medium text-soft transition-colors hover:text-ink aria-pressed:border-ink aria-pressed:text-ink"
              >
                <span
                  aria-hidden="true"
                  style={{ background: theme.background }}
                  className={`mb-1.5 block h-9 rounded-md ${
                    theme.background ? "" : `bg-linear-to-br ${gradientOf(fields.category)}`
                  }`}
                />
                {theme.label}
              </button>
            ))}
          </div>
        </div>

        <details className="rounded-xl border border-line px-4 py-3" open={!selectedKey}>
          <summary className="cursor-pointer text-sm font-semibold">문구 수정</summary>
          <div className="mt-4 grid gap-4 pb-1">
            <Field label="ID (파일명)">
              <input
                value={fields.id}
                onChange={(event) => update({ id: event.target.value })}
                placeholder="P-01"
                className={inputClass}
              />
            </Field>
            <Field label="제목">
              <input
                value={fields.title}
                onChange={(event) => update({ title: event.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="카테고리">
              <select
                value={fields.category}
                onChange={(event) => update({ category: event.target.value })}
                className={inputClass}
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </Field>
            <Field label="한 줄 요약">
              <textarea
                rows={3}
                value={fields.summary}
                onChange={(event) => update({ summary: event.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="AI 도구 (쉼표로 구분)">
              <input
                value={fields.aiTools}
                onChange={(event) => update({ aiTools: event.target.value })}
                className={inputClass}
              />
            </Field>
            <p className="text-xs text-soft">여기서 고친 내용은 시트에 저장되지 않습니다.</p>
          </div>
        </details>
      </div>

      <div className="lg:sticky lg:top-6">
        <div
          ref={previewRef}
          style={{ aspectRatio: `${CANVAS_WIDTH} / ${CANVAS_HEIGHT}` }}
          className="relative overflow-hidden rounded-xl bg-raised"
        >
          <div
            style={{ transform: `scale(${scale})` }}
            className={`absolute top-0 left-0 origin-top-left ${scale ? "" : "invisible"}`}
          >
            <ThumbnailCanvas
              ref={canvasRef}
              template={template}
              device={device}
              themeId={themeId}
              image={image.url}
              content={{
                ...fields,
                aiTools: fields.aiTools
                  .split(",")
                  .map((tool) => tool.trim())
                  .filter(Boolean),
              }}
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
          <button
            type="button"
            onClick={download}
            disabled={saving || needsImage}
            className="min-h-11 cursor-pointer rounded-full bg-ink px-6 text-sm font-semibold text-canvas transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {saving ? "만드는 중…" : "PNG 다운로드"}
          </button>
          <span className="text-sm text-soft">
            {needsImage
              ? "스크린샷을 올리면 저장할 수 있습니다."
              : `${fileName} · ${CANVAS_WIDTH}×${CANVAS_HEIGHT}`}
          </span>
        </div>

        <div className="mt-4 flex max-w-md items-center gap-2 rounded-xl border border-line bg-surface py-1.5 pr-1.5 pl-4">
          <code className="min-w-0 flex-1 truncate text-sm select-all">{path}</code>
          <button
            type="button"
            onClick={copyPath}
            className="min-h-9 shrink-0 cursor-pointer rounded-lg bg-raised px-4 text-sm font-semibold"
          >
            <span aria-live="polite">{copied ? "복사됨" : "경로 복사"}</span>
          </button>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-soft">
          내려받은 파일을 <code>public/thumbnails</code>에 넣어 배포하고, 위 경로를 시트의{" "}
          <code>thumbnail_url</code>에 붙여 넣으세요.
        </p>
        {error && (
          <p role="alert" className="mt-3 text-sm font-medium text-red-700 dark:text-red-400">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
}

function Choices<T extends string>({
  label,
  items,
  value,
  onChange,
}: {
  label: string;
  items: readonly { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <div role="group" aria-label={label}>
      <span className="text-sm font-semibold">{label}</span>
      <div className="mt-2 flex gap-1 rounded-xl border border-line bg-surface p-1">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={value === item.id}
            onClick={() => onChange(item.id)}
            className="min-h-9 flex-1 cursor-pointer rounded-lg px-2 text-sm font-medium whitespace-nowrap text-soft transition-colors hover:text-ink aria-pressed:bg-raised aria-pressed:text-ink"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
