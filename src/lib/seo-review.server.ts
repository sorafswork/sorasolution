import { createOpenAI } from "@ai-sdk/openai";
import { Output, jsonSchema, streamText, type ModelMessage } from "ai";

import { createLovableAiGatewayRunIdFetch } from "./ai/run-id";
import type { SeoReview } from "./seo-review.types";

/**
 * Strict JSON schema for /v1/responses structured output.
 * Every object: additionalProperties false, every property required, no defaults.
 */
const reviewSchema = jsonSchema<SeoReview>({
  type: "object",
  additionalProperties: false,
  required: ["overallSummary", "quickWins", "recommendations"],
  properties: {
    overallSummary: {
      type: "string",
      description: "Two to four sentence plain-language assessment of the pasted page copy.",
    },
    quickWins: {
      type: "array",
      items: { type: "string" },
      description: "Two to four short improvements that can be applied immediately.",
    },
    recommendations: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["area", "severity", "issue", "recommendation", "example"],
        properties: {
          area: {
            type: "string",
            enum: ["Title & meta", "Keywords", "Content", "Structure", "Technical", "Local SEO", "Call to action"],
          },
          severity: { type: "string", enum: ["high", "medium", "low"] },
          issue: { type: "string", description: "What is weak or missing in the pasted copy, in one sentence." },
          recommendation: { type: "string", description: "The specific change to make." },
          example: {
            type: "string",
            description: "A short rewritten example (e.g. a suggested title or heading) or a concrete phrasing.",
          },
        },
      },
    },
  },
});

const SYSTEM_PROMPT = `You are a senior SEO content consultant working for SoRa Innovative Solution, a professional web development and digital marketing company based in Tamil Nadu, India (Chennai, Coimbatore, Trichy).

The user pastes the text copy of one web page (their own or their client's). Analyse ONLY the pasted copy — you cannot browse the web.

Rules:
- Be concrete and actionable: every recommendation must name a change the owner can make today.
- Ground keyword advice in the business context visible in the copy; if the target location or service is unclear, say what to clarify instead of inventing facts.
- Rewrite examples must be plausible, honest and specific to the pasted content. Never invent statistics, rankings or testimonials.
- Never promise or imply guaranteed Google rankings or positions. SEO is about improving discoverability, not guaranteed placement.
- Keep language plain and professional; the reader may be a non-technical business owner.
- Return 4 to 8 recommendations, ordered most impactful first.`;

export async function generateSeoReview(copy: string, pageUrl?: string | null): Promise<SeoReview> {
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) {
    throw new Error("AI is not configured yet. Please try again later.");
  }

  const runIdFetch = createLovableAiGatewayRunIdFetch();
  const provider = createOpenAI({
    baseURL: "https://ai.gateway.lovable.dev/v1",
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: runIdFetch.fetch,
  });

  const urlLine = pageUrl ? `Page URL (for context only, do not assume it is indexed): ${pageUrl}\n` : "";
  const messages: ModelMessage[] = [
    {
      role: "user",
      content: [
        {
          type: "text",
          text: `${urlLine}Here is the full page copy to review:\n\n"""\n${copy}\n"""`,
        },
      ],
    },
  ];

  const result = streamText({
    model: provider.responses("openai/gpt-6-astra"),
    instructions: SYSTEM_PROMPT,
    messages,
    output: Output.object({ schema: reviewSchema, name: "seo_content_review" }),
    providerOptions: {
      openai: {
        store: false,
        forceReasoning: true,
        reasoningEffort: "low",
        reasoningSummary: "auto",
        include: ["reasoning.encrypted_content"],
      },
    },
  });

  return await result.output;
}
