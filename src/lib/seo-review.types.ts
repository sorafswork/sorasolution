/** Client-safe types for the AI SEO content review. Shared by server + client. */

export const SEO_REVIEW_AREAS = [
  "Title & meta",
  "Keywords",
  "Content",
  "Structure",
  "Technical",
  "Local SEO",
  "Call to action",
] as const;

export type SeoReviewArea = (typeof SEO_REVIEW_AREAS)[number];

export const SEO_SEVERITIES = ["high", "medium", "low"] as const;
export type SeoSeverity = (typeof SEO_SEVERITIES)[number];

export type SeoRecommendation = {
  area: SeoReviewArea;
  severity: SeoSeverity;
  issue: string;
  recommendation: string;
  example: string;
};

export type SeoReview = {
  overallSummary: string;
  quickWins: string[];
  recommendations: SeoRecommendation[];
};

export type SeoReviewResponse =
  | { ok: true; review: SeoReview }
  | { ok: false; error: string };
