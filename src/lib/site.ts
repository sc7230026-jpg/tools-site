import type { Metadata } from "next";

/**
 * Central site configuration.
 *
 * Production domain: https://401k-retirement-savings-calculator.vercel.app
 * (tools-site-drab.vercel.app redirects to it). Override with
 * NEXT_PUBLIC_SITE_URL if a custom domain is added later.
 * - Set NEXT_PUBLIC_CONTACT_EMAIL to a real inbox for the contact form.
 *   Until then the form honestly tells visitors email contact is not
 *   configured yet instead of faking a successful send.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://401k-retirement-savings-calculator.vercel.app"
).replace(/\/$/, "");

export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

export const siteName = "RetireSmart";

/** Absolute URL for a site-relative path, using the configured domain. */
export function absoluteUrl(path: string): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

interface PageMetaOptions {
  /** Page title WITHOUT the "| RetireSmart" suffix (the layout template adds it). */
  title: string;
  description: string;
  /** Site-relative path, e.g. "/about". */
  path: string;
  type?: "website" | "article";
  /** Article only: ISO publish date for og:article:published_time. */
  publishedTime?: string;
  /** Article only: ISO modified date for og:article:modified_time. */
  modifiedTime?: string;
  /** Article only: section/category for og:article:section. */
  section?: string;
}

/**
 * Per-page metadata with its own canonical + Open Graph/Twitter tags,
 * so inner pages never inherit the homepage canonical or OG text.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  section,
}: PageMetaOptions): Metadata {
  const openGraphBase = {
    title: `${title} | ${siteName}`,
    description,
    url: absoluteUrl(path),
    siteName,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "RetireSmart 401(k) Retirement Calculator",
      },
    ],
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph:
      type === "article"
        ? {
            ...openGraphBase,
            type: "article" as const,
            publishedTime,
            modifiedTime,
            section,
          }
        : { ...openGraphBase, type: "website" as const },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteName}`,
      description,
      images: ["/opengraph-image"],
    },
  };
}
