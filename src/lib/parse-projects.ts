import Papa from "papaparse";
import { CATEGORIES, STATUSES, type Project } from "./project";

type Row = Record<string, string | undefined>;

const REQUIRED_COLUMNS = ["title", "is_public"];

/** 띄어쓰기와 가운뎃점 종류(·, ㆍ, ・)가 달라도 같은 값으로 취급합니다. */
const looseKey = (value: string) =>
  value
    .normalize("NFC")
    .replace(/[\s·ㆍ・‧•]/g, "")
    .toLowerCase();

function matchKnown(value: string, known: readonly string[]) {
  const key = looseKey(value);
  return known.find((item) => looseKey(item) === key) ?? value;
}

const isTrue = (value: string) => value.toUpperCase() === "TRUE";

const toList = (value: string) =>
  value
    .split(/[,、;|\n]/)
    .map((item) => item.trim())
    .filter(Boolean);

/** "80", "80%", "0.8"을 모두 80으로 읽습니다. */
function toProgress(value: string) {
  const number = Number.parseFloat(value.replace("%", ""));
  if (!Number.isFinite(number)) return 0;
  const isRatio = !value.includes("%") && value.includes(".") && number <= 1;
  return Math.round(Math.min(100, Math.max(0, isRatio ? number * 100 : number)));
}

/** http(s) 주소만 허용해 javascript: 같은 링크가 들어오지 않게 합니다. */
const toUrl = (value: string) => (/^https?:\/\//i.test(value) ? value : "");

/** 외부 주소와 함께 public 폴더 기준 경로("/thumbnails/p01.png")도 허용합니다. */
const toImageUrl = (value: string) => (/^\/(?!\/)/.test(value) ? value : toUrl(value));

/** "2026-12-01", "2026. 12. 1" 등을 정렬 가능한 숫자로 바꿉니다. */
function dateRank(value: string) {
  const match = value.match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/);
  if (!match) return 0;
  return Number(match[1]) * 10000 + Number(match[2]) * 100 + Number(match[3]);
}

export function parseProjects(csv: string): Project[] {
  const { data, meta } = Papa.parse<Row>(csv, {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: (header) =>
      header
        .replace(/^\uFEFF/, "")
        .trim()
        .toLowerCase(),
  });

  const missing = REQUIRED_COLUMNS.filter((column) => !meta.fields?.includes(column));
  if (missing.length > 0) {
    throw new Error(
      `시트 CSV에서 ${missing.join(", ")} 컬럼을 찾지 못했습니다. ` +
        "NEXT_PUBLIC_SHEET_CSV_URL이 CSV 주소인지, 시트 첫 행이 컬럼명인지 확인하세요.",
    );
  }

  return data
    .map((row, index) => ({ index, get: (column: string) => row[column]?.trim() ?? "" }))
    .filter(({ get }) => isTrue(get("is_public")) && get("title"))
    .map(({ index, get }): Project => ({
      key: `${get("id")}-${index}`,
      id: get("id"),
      title: get("title"),
      category: matchKnown(get("category"), CATEGORIES),
      status: matchKnown(get("status"), STATUSES),
      progress: toProgress(get("progress")),
      featured: isTrue(get("featured")),
      aiTools: toList(get("ai_tools")),
      techStack: toList(get("tech_stack")),
      summary: get("summary"),
      whyIntent: get("why_intent"),
      howFeatures: get("how_features"),
      impact: get("impact"),
      nextStep: get("next_step"),
      thumbnailUrl: toImageUrl(get("thumbnail_url")),
      demoUrl: toUrl(get("demo_url")),
      githubUrl: toUrl(get("github_url")),
      updatedAt: get("updated_at"),
      updatedRank: dateRank(get("updated_at")),
    }))
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.updatedRank - a.updatedRank);
}
