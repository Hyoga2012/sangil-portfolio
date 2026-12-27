# 박상일 · 현장 운영자 & AI 실버테크 빌더

구글 시트를 데이터베이스로 쓰는 개인 통합 포트폴리오입니다. (Next.js App Router, Tailwind CSS, papaparse)

## 실행

```bash
npm install
npm run dev
```

`NEXT_PUBLIC_SHEET_CSV_URL`이 비어 있으면 개발 서버에서만 `sample/projects.csv`의 예시 데이터를 보여줍니다.

## 구글 시트 연결

1. 구글 시트에서 **파일 → 가져오기**로 `sample/projects.csv`를 올리면 컬럼이 준비됩니다.
2. **파일 → 공유 → 웹에 게시**에서 해당 시트와 **쉼표로 구분된 값(.csv)** 을 골라 게시합니다.
3. 나온 주소를 `.env.local`에 넣고 개발 서버를 다시 시작합니다.

```bash
NEXT_PUBLIC_SHEET_CSV_URL=https://docs.google.com/spreadsheets/d/e/.../pub?output=csv
```

CSV 주소를 아는 사람은 `is_public`이 `FALSE`인 행도 볼 수 있습니다. 어르신 개인정보 등 민감한 내용은 시트에 적지 마세요.

## 입력 규칙

| 컬럼 | 값 |
| --- | --- |
| `category` | 요양원 AI·자동화 / 모바일·웹앱 / QR·현장점검 / AI 영상·콘텐츠 / 현장 운영·성과 / 학습·탐구·성장 |
| `status` | 완료 / 거의완성 / 진행중 / 구상 |
| `progress` | `80` 또는 `80%` |
| `featured`, `is_public` | `TRUE` / `FALSE` |
| `ai_tools`, `tech_stack` | 쉼표로 구분 |
| `thumbnail_url` | `/thumbnails/p01.png` 또는 `https://` 이미지 주소 (비우면 그라데이션 카드) |
| `demo_url`, `github_url` | `http(s)://`로 시작하는 주소 |

## 썸네일

이미지를 `public/thumbnails/`에 넣고 시트의 `thumbnail_url`에 `/thumbnails/p01.png`처럼 적습니다. `public`은 경로에 쓰지 않으며, 배포 환경에서는 대소문자와 확장자까지 같아야 합니다.

이미지 파일은 시트와 달리 커밋 후 재배포해야 사이트에 올라갑니다. 파일이 없거나 주소가 깨지면 그라데이션 카드로 대체됩니다.

## 배포

Vercel 등 Node.js 환경에 배포하고 같은 환경변수를 등록하세요. 환경변수를 바꾼 뒤에는 재배포가 필요하지만, 시트 내용 수정은 재배포 없이 반영됩니다.
