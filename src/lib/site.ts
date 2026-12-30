import type { Metadata } from "next";

/**
 * Central site configuration.
 *
 * OWNER ACTION REQUIRED before launch:
 * - Set NEXT_PUBLIC_SITE_URL to the real production domain
 *   (e.g. "https://www.yourdomain.com"). Until then canonical URLs,
 *   Open Graph URLs, schema, sitemap and robots fall back to
 *   http://localhost:3000 so nothing points at a domain we don't own.
 * - Set NEXT_PUBLIC_CONTACT_EMAIL to a real inbox for the contact form.
 *   Until then the form honestly tells visitors email contact is not
 *   configured yet instead of faking a successful send.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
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
}: PageMetaOptions): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${siteName}`,
      description,
      url: absoluteUrl(path),
      siteName,
      locale: "en_US",
      type,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "RetireSmart 401(k) Retirement Calculator",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteName}`,
      description,
      images: ["/opengraph-image"],
    },
  };
}
