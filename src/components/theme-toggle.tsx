"use client";

import { useLayoutEffect } from "react";

function applyTheme(theme: string) {
  document.documentElement.setAttribute("data-theme", theme);
}

export function ThemeToggle() {
  // 개발 모드의 Strict Mode 재마운트가 <html> 속성을 되돌리므로 다시 적용합니다.
  useLayoutEffect(() => {
    try {
      if (localStorage.getItem("theme") === "light") applyTheme("light");
    } catch {}
  }, []);

  function toggle() {
    const isDark = document.documentElement.getAttribute("data-theme") !== "light";
    const next = isDark ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="다크/라이트 모드 전환"
      title="다크/라이트 모드 전환"
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-surface text-soft transition-colors hover:text-ink"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-5 fill-none stroke-current stroke-[1.75]"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g className="hidden dark:block">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
        <path className="dark:hidden" d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
      </svg>
    </button>
  );
}
