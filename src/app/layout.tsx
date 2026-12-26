import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

const title = "박상일 · 현장 운영자 & AI 실버테크 빌더";
const description =
  "16년 차 요양원 운영 성과, AI·자동화 구축 결과물, 그리고 현재의 학습·탐구 기록을 실시간으로 모으는 아카이브";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "ko_KR" },
};

// 저장된 테마를 첫 페인트 전에 적용해 화면 깜빡임을 막습니다.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.setAttribute("data-theme","light")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans antialiased">{children}</body>
    </html>
  );
}
