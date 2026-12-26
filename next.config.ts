import type { NextConfig } from "next";

// cacheComponents는 의도적으로 켜지 않았습니다.
// 켜면 page.tsx의 `export const revalidate = 60`(ISR)을 사용할 수 없습니다.
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
