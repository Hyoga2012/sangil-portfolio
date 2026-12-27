"use client";

import { useState } from "react";
import type { Category, Project } from "@/lib/project";

const GRADIENTS: Record<Category, string> = {
  "요양원 AI·자동화": "from-emerald-900 via-teal-950 to-zinc-950",
  "모바일·웹앱": "from-blue-900 via-slate-900 to-zinc-950",
  "QR·현장점검": "from-amber-900 via-stone-900 to-zinc-950",
  "AI 영상·콘텐츠": "from-rose-900 via-rose-950 to-zinc-950",
  "현장 운영·성과": "from-slate-600 via-slate-800 to-zinc-950",
  "학습·탐구·성장": "from-violet-900 via-indigo-950 to-zinc-950",
};

const DEFAULT_GRADIENT = "from-zinc-700 via-zinc-800 to-zinc-950";

export const gradientOf = (category: string) => GRADIENTS[category as Category] ?? DEFAULT_GRADIENT;

/** 부모가 relative와 크기를 정하고, 썸네일은 그 영역을 가득 채웁니다. */
export function Thumbnail({ project, large = false }: { project: Project; large?: boolean }) {
  const [failedUrl, setFailedUrl] = useState("");
  const url = project.thumbnailUrl;
  const background = `absolute inset-0 bg-linear-to-br ${gradientOf(project.category)}`;

  if (!url || failedUrl === url) {
    return (
      <div
        aria-hidden="true"
        className={`${background} flex flex-col justify-between p-6 text-white`}
      >
        <span className="text-xs font-medium text-white/80">{project.category}</span>
        <span
          className={`line-clamp-3 leading-tight font-extrabold tracking-tight ${large ? "text-3xl sm:text-4xl" : "text-2xl"}`}
        >
          {project.title}
        </span>
      </div>
    );
  }

  return (
    <div className={`${background} px-6 pt-6`}>
      <div className="flex h-full flex-col overflow-hidden rounded-t-lg bg-zinc-900 shadow-2xl ring-1 ring-white/15">
        <div aria-hidden="true" className="flex h-7 shrink-0 items-center gap-1.5 bg-zinc-800 px-3">
          <span className="size-2 rounded-full bg-zinc-600" />
          <span className="size-2 rounded-full bg-zinc-600" />
          <span className="size-2 rounded-full bg-zinc-600" />
          <span className="ml-2 h-3.5 flex-1 rounded-sm bg-zinc-700" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          // 하이드레이션 전에 이미 실패한 이미지는 onError가 발생하지 않아 ref에서도 확인합니다.
          ref={(img) => {
            if (img?.complete && img.naturalWidth === 0) setFailedUrl(url);
          }}
          src={url}
          // 제목이 바로 옆에 있어 장식 이미지로 둡니다. alt가 비어 있으면 폴백으로 바뀌기 전에도
          // 브라우저가 깨진 이미지 아이콘을 그리지 않습니다.
          alt=""
          onError={() => setFailedUrl(url)}
          className="min-h-0 w-full flex-1 object-cover object-top"
        />
      </div>
    </div>
  );
}
