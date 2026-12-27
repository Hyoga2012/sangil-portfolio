import type { ReactNode, Ref } from "react";
import { gradientOf } from "../thumbnail";

export const CANVAS_WIDTH = 1200;
export const CANVAS_HEIGHT = 675;

export const TEMPLATES = [
  { id: "typo", label: "타이포 카드" },
  { id: "browser", label: "브라우저 목업" },
  { id: "mobile", label: "모바일 프레임" },
] as const;

export const DEVICES = [
  { id: "phone", label: "스마트폰", width: 285 },
  { id: "fold", label: "폴드 펼침", width: 520 },
] as const;

/** background가 없으면 메인 사이트와 같은 카테고리 그라데이션을 사용합니다. */
export const THEMES = [
  { id: "category", label: "카테고리 색상", background: undefined, light: false },
  {
    id: "dark",
    label: "다크 미니멀",
    background: "linear-gradient(135deg, #24282c, #0c0d0e 65%)",
    light: false,
  },
  {
    id: "navy",
    label: "딥 네이비",
    background: "linear-gradient(135deg, #1c3d6e, #0a1424 65%)",
    light: false,
  },
  {
    id: "emerald",
    label: "에메랄드 다크",
    background: "linear-gradient(135deg, #0a6b50, #04150f 65%)",
    light: false,
  },
  {
    id: "purple",
    label: "퍼플 글로우",
    background:
      "radial-gradient(circle at 85% 5%, #7c3aed99, transparent 50%), radial-gradient(circle at 5% 100%, #5b21b680, transparent 45%), #0d0a16",
    light: false,
  },
  {
    id: "light",
    label: "라이트 클린",
    background: "linear-gradient(135deg, #ffffff, #e4e5e1)",
    light: true,
  },
] as const;

export type TemplateId = (typeof TEMPLATES)[number]["id"];
export type DeviceId = (typeof DEVICES)[number]["id"];
export type ThemeId = (typeof THEMES)[number]["id"];

export type CanvasContent = {
  title: string;
  category: string;
  summary: string;
  aiTools: string[];
};

type Props = {
  ref?: Ref<HTMLDivElement>;
  content: CanvasContent;
  template: TemplateId;
  device: DeviceId;
  themeId: ThemeId;
  image: string;
};

/** 저장 결과가 기기 설정에 따라 달라지지 않도록 모든 크기를 px로 고정합니다. */
export function ThumbnailCanvas({ ref, content, template, device, themeId, image }: Props) {
  const theme = THEMES.find((item) => item.id === themeId) ?? THEMES[0];

  return (
    <div
      ref={ref}
      style={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT, background: theme.background }}
      className={`relative overflow-hidden ${theme.light ? "text-zinc-900" : "text-white"} ${
        theme.background ? "" : `bg-linear-to-br ${gradientOf(content.category)}`
      }`}
    >
      {template === "typo" && <TypoTemplate content={content} light={theme.light} />}
      {template === "browser" && <BrowserTemplate image={image} />}
      {template === "mobile" && (
        <MobileTemplate content={content} light={theme.light} device={device} image={image} />
      )}
    </div>
  );
}

function TypoTemplate({ content, light }: { content: CanvasContent; light: boolean }) {
  const { title, summary, aiTools } = content;
  const line = light ? "rgb(0 0 0 / 0.07)" : "rgb(255 255 255 / 0.07)";
  const titleSize = title.length <= 14 ? 104 : title.length <= 24 ? 88 : 72;

  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          backgroundPosition: "-1px -1px",
        }}
      />
      <div className="relative flex h-full flex-col justify-between p-[64px]">
        <CategoryBadge category={content.category} light={light} />
        <p
          style={{ fontSize: titleSize }}
          className="line-clamp-3 leading-[1.18] font-extrabold tracking-[-0.03em]"
        >
          {title}
        </p>
        <div>
          <p
            className={`line-clamp-2 text-[28px] leading-[1.5] font-medium ${light ? "text-zinc-600" : "text-white/75"}`}
          >
            {summary}
          </p>
          <ToolTags tools={aiTools} light={light} />
        </div>
      </div>
    </>
  );
}

function BrowserTemplate({ image }: { image: string }) {
  return (
    <div className="flex h-full items-center justify-center">
      {/* 화면 영역은 960×540으로, 16:9 캡처가 잘리지 않습니다. */}
      <div className="w-[960px] overflow-hidden rounded-[16px] bg-zinc-900 shadow-[0_32px_80px_rgb(0_0_0/0.5)] ring-1 ring-white/15">
        <div className="flex h-[40px] items-center gap-[9px] bg-zinc-800 px-[18px]">
          <span className="size-[12px] rounded-full bg-[#ff5f57]" />
          <span className="size-[12px] rounded-full bg-[#febc2e]" />
          <span className="size-[12px] rounded-full bg-[#28c840]" />
          <span className="ml-[14px] h-[20px] flex-1 rounded-[6px] bg-zinc-700" />
        </div>
        <Screen image={image} className="h-[540px]" />
      </div>
    </div>
  );
}

function MobileTemplate({
  content,
  light,
  device,
  image,
}: {
  content: CanvasContent;
  light: boolean;
  device: DeviceId;
  image: string;
}) {
  const { title, summary, aiTools } = content;
  const { width } = DEVICES.find((item) => item.id === device) ?? DEVICES[0];
  const isFold = device === "fold";
  const titleSize = isFold ? 50 : title.length <= 20 ? 76 : 64;

  return (
    <div className="flex h-full items-center justify-between gap-[56px] px-[72px]">
      <div className="min-w-0 flex-1">
        <CategoryBadge category={content.category} light={light} />
        <p
          style={{ fontSize: titleSize }}
          className="mt-[32px] line-clamp-4 leading-[1.22] font-extrabold tracking-[-0.03em]"
        >
          {title}
        </p>
        <p
          className={`mt-[24px] line-clamp-4 text-[26px] leading-[1.5] font-medium ${light ? "text-zinc-600" : "text-white/75"}`}
        >
          {summary}
        </p>
        <ToolTags tools={aiTools} light={light} />
      </div>
      <div
        style={{ width, borderRadius: isFold ? 28 : 44 }}
        className="relative h-[595px] shrink-0 bg-zinc-950 p-[10px] shadow-[0_32px_80px_rgb(0_0_0/0.5)] ring-2 ring-zinc-600"
      >
        <div
          style={{ borderRadius: isFold ? 19 : 35 }}
          className="relative h-full overflow-hidden bg-zinc-900"
        >
          <Screen image={image} className="h-full" />
          {isFold && (
            <span className="absolute inset-y-0 left-1/2 w-[14px] -translate-x-1/2 bg-linear-to-r from-transparent via-black/15 to-transparent" />
          )}
        </div>
      </div>
    </div>
  );
}

function Screen({ image, className }: { image: string; className: string }) {
  if (!image) {
    return (
      <div
        className={`flex items-center justify-center px-[24px] text-center text-[24px] text-zinc-400 ${className}`}
      >
        캡처 이미지를 올려 주세요
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={image} alt="" className={`w-full object-cover object-top ${className}`} />
  );
}

function CategoryBadge({ category, light }: { category: string; light: boolean }) {
  if (!category) return null;
  return (
    <Pill light={light} className="self-start px-[22px] py-[10px] text-[24px] font-semibold">
      {category}
    </Pill>
  );
}

function ToolTags({ tools, light }: { tools: string[]; light: boolean }) {
  if (tools.length === 0) return null;
  return (
    <div className="mt-[24px] flex flex-wrap gap-[10px]">
      {tools.slice(0, 5).map((tool, index) => (
        <Pill
          key={`${tool}-${index}`}
          light={light}
          className="px-[16px] py-[7px] text-[20px] font-medium"
        >
          {tool}
        </Pill>
      ))}
    </div>
  );
}

function Pill({
  light,
  className,
  children,
}: {
  light: boolean;
  className: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-block rounded-full border leading-[1.3] whitespace-nowrap ${
        light ? "border-black/15 bg-black/5" : "border-white/20 bg-white/10"
      } ${className}`}
    >
      {children}
    </span>
  );
}
