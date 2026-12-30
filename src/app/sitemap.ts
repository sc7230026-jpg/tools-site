import type { MetadataRoute } from "next";
import { articles } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";

/**
 * Truthful lastModified: the date each page's content actually last
 * changed (SEO/AEO pass + new tools/articles, 30 Dec 2026). Update the
 * date only when the page content really changes — never bump dates
 * just to look fresh, and never use `new Date()` here.
 */
const LAST_CHANGED = "2026-12-30";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/calculator", priority: 0.9 },
    { path: "/401k-withdrawal-calculator", priority: 0.9 },
    { path: "/rmd-calculator", priority: 0.9 },
    { path: "/blog", priority: 0.8 },
    { path: "/about", priority: 0.5 },
    { path: "/contact", priority: 0.5 },
    { path: "/privacy", priority: 0.3 },
    { path: "/disclaimer", priority: 0.3 },
  ];

  // Articles come from the articles array (new slugs are picked up
  // automatically). Article meta carries no date field yet, so use the
  // date the article content last changed.
  const articleSlugs = new Set(articles.map((article) => article.slug));
  const articleRoutes = articles.map((article) => ({
    url: absoluteUrl(`/blog/${article.slug}`),
    lastModified: LAST_CHANGED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // New evergreen articles: listed explicitly so they are in the sitemap
  // even before/without the articles-array entry; deduplicated against it.
  for (const slug of ["401k-contribution-limits", "average-401k-balance-by-age"]) {
    if (!articleSlugs.has(slug)) {
      articleRoutes.push({
        url: absoluteUrl(`/blog/${slug}`),
        lastModified: LAST_CHANGED,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      });
    }
  }

  return [
    ...staticRoutes.map(({ path, priority }) => ({
      url: absoluteUrl(path),
      lastModified: LAST_CHANGED,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...articleRoutes,
  ];
}
