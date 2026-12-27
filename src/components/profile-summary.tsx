const PROFILE = [
  {
    title: "16년 차 현장 운영자",
    text: "봉담효가요양원(44인)·병설 주간보호(18인) 설립 및 운영. 어르신의 존엄한 일상과 현장의 실제 문제를 가장 가까이서 경험.",
  },
  {
    title: "AI · 실버테크 빌더",
    text: "비개발자 관점에서 Gemini, ChatGPT, Cursor, Next.js, AppSheet를 지휘해 현장의 행정·점검·기록을 직접 자동화.",
  },
  {
    title: "끊임없이 탐구하는 학습자",
    text: "바이브코딩, AI 영상 에세이, 노무·재무 정책, 인문·경제 독서를 통해 기술과 사람에 대한 통찰을 확장.",
  },
];

export function ProfileSummary() {
  return (
    <section aria-label="프로필 요약">
      <ul className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
        {PROFILE.map((item) => (
          <li key={item.title} className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <h2 className="text-lg font-bold tracking-tight">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-soft">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
