/**
 * Shared site SEO configuration (single source of truth).
 *
 * Changing these values updates global metadata, OG, Twitter, and JSON-LD.
 * Use buildMetadata({ ... }) for individual page overrides.
 */
export const siteConfig = {
  /** Site/service name used by the title template, siteName, and JSON-LD. */
  name: "INWARD",
  /** Default title. */
  title: "INWARD | 방화문 · 현관문 · 난간 · 계단",
  /** Default description for search results and OG. */
  description:
    "서울·경기·인천에서 방화문, 철제 현관문, 난간, 철제 계단, 금속 창호를 시공하고 문을 수리합니다. 문이 열리는 방향과 손잡이를 미리 보고 치수 없이도 견적을 문의할 수 있습니다.",
  /** OG image path: public/og.png (recommended: 1200×630). */
  ogImage: "/og.png",
  /** Content language/region (e.g. ko_KR, en_US). */
  locale: "ko_KR",
  /** <html lang> value (e.g. ko, en). */
  lang: "ko",
  /** Twitter handle, including @. Leave empty when unavailable. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
