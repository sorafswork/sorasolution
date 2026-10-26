import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { generateSeoReview } from "./seo-review.server";
import type { SeoReviewResponse } from "./seo-review.types";

const MAX_COPY_LENGTH = 12000;

const inputSchema = z.object({
  copy: z
    .string()
    .min(80, "Please paste at least a few sentences of your page copy.")
    .max(MAX_COPY_LENGTH, `Please keep the pasted copy under ${MAX_COPY_LENGTH.toLocaleString()} characters.`),
  pageUrl: z.string().max(300).nullable().optional(),
});

export const runSeoReview = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inputSchema.parse(input))
  .handler(async ({ data }): Promise<SeoReviewResponse> => {
    try {
      const review = await generateSeoReview(data.copy.slice(0, MAX_COPY_LENGTH), data.pageUrl ?? null);
      return { ok: true, review };
    } catch (error) {
      const raw = error instanceof Error ? error.message : String(error);
      // Surface only safe, user-level messages — never raw provider internals.
      let message = "The review could not be completed right now. Please try again in a moment.";
      if (/credit|402|top.?up/i.test(raw)) {
        message = "This review needs AI credits which are currently unavailable. Please try again later.";
      } else if (/rate.?limit|429/i.test(raw)) {
        message = "Too many reviews are running right now. Please wait a minute and try again.";
      } else if (/not configured/i.test(raw)) {
        message = raw;
      }
      return { ok: false, error: message };
    }
  });
