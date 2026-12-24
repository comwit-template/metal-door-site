/**
 * Shared site SEO configuration (single source of truth).
 *
 * Changing these values updates global metadata, OG, Twitter, and JSON-LD.
 * Use buildMetadata({ ... }) for individual page overrides.
 */
export const siteConfig = {
  /** Site/service name used by the title template, siteName, and JSON-LD. */
  name: "HALFLIGHT",
  /** Default title. */
  title: "HALFLIGHT | 방화문 · 현관문 · 난간 · 계단",
  /** Default description for search results and OG. */
  description:
    "서울, 경기, 인천 방화문과 철제 현관문, 난간, 계단, 금속 창호 제작과 문 수리. 색과 손잡이, 크기를 눌러서 골라 보고 그 문 그대로 문의하세요.",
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
