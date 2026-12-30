import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/**
 * Explicit crawler policy (30 Dec 2026):
 * - Search/AI-search retrieval bots are allowed: blocking them removes
 *   eligibility for AI-search answers and citations (vendor docs).
 * - Google-Extended allowed: preserves Gemini grounding; blocking it does
 *   not help classic Google Search.
 * - GPTBot / ClaudeBot (model training) allowed as a policy choice: there
 *   is no evidence either way that training access affects citations; the
 *   content is free and educational, derived from public IRS material.
 *   Revisit if the owner objects.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        // AI-search retrieval + classic search crawlers.
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Perplexity-User",
          "Claude-SearchBot",
          "Claude-User",
          "Googlebot",
          "bingbot",
        ],
        allow: "/",
      },
      {
        userAgent: "Google-Extended",
        allow: "/",
      },
      {
        // Training crawlers — allowed by policy choice (see note above).
        userAgent: ["GPTBot", "ClaudeBot"],
        allow: "/",
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
