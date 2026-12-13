import type { Metadata } from "next";

/**
 * The canonical origin for every absolute URL the site emits.
 *
 * This must match the primary domain configured in Vercel. Today the apex
 * (`menteeai.org`) 308-redirects to `www.menteeai.org`, so the canonical host
 * is `www`. If the deployment is ever moved to the apex, change this one
 * constant (or set NEXT_PUBLIC_SITE_URL) rather than editing every page.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.menteeai.org"
).replace(/\/+$/, "");

export const SITE_NAME = "MenteE";
export const SITE_NAME_FULL = "MenteE AI";
export const SITE_TAGLINE = "Research for humanity";

export const SITE_DESCRIPTION =
  "MenteE AI is a research and technology company building open multilingual embeddings, autonomous software-engineering agents, and applied AI systems for humanity.";

export const SOCIAL_LINKS = {
  github: "https://github.com/MenteE-s",
  huggingface: "https://huggingface.co/MenteEAI",
  linkedin: "https://www.linkedin.com/company/menteeai",
  x: "https://x.com/menteeaiorg",
  instagram: "https://www.instagram.com/mentee.ai",
} as const;

export const X_HANDLE = "@menteeaiorg";

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "MenteE AI — Research for humanity",
} as const;

/** Absolute URL for a path, always including the canonical host. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, `${SITE_URL}/`).toString();
}

/**
 * Trim text to a search-result friendly length without cutting a word in half.
 * Used for meta descriptions, which Google truncates around 155–160 chars.
 */
export function truncate(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const base = (lastSpace > 60 ? cut.slice(0, lastSpace) : cut).replace(
    /[,;:.\-–—]$/,
    "",
  );
  return `${base}…`;
}

/** Strip the handful of HTML tags used in blog/FAQ copy before putting it in JSON-LD. */
export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export interface PageMetadataOptions {
  /** Page title without the brand suffix (the root template adds " | MenteE AI"). */
  title: string;
  description: string;
  /** Root-relative path, e.g. "/about". */
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
  tags?: string[];
  image?: { url: string; width?: number; height?: number; alt?: string };
  /** Title used for Open Graph/Twitter cards when it should differ from the document title. */
  socialTitle?: string;
  noIndex?: boolean;
  /** Set for the home page, where the root title template should not apply. */
  absoluteTitle?: boolean;
}

/**
 * Build a complete Metadata object so that page-level overrides never drop
 * Open Graph/Twitter fields (Next.js replaces nested metadata objects, it does
 * not deep-merge them).
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  publishedTime,
  authors,
  tags,
  image = OG_IMAGE,
  socialTitle,
  noIndex,
  absoluteTitle,
}: PageMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const shortDescription = truncate(description, 158);
  const ogTitle = socialTitle ?? title;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: shortDescription,
    keywords,
    alternates: {
      canonical: path,
      types: { "application/rss+xml": "/feed.xml" },
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type,
      locale: "en_US",
      url,
      siteName: SITE_NAME_FULL,
      title: ogTitle,
      description: shortDescription,
      images: [image],
      ...(publishedTime ? { publishedTime } : {}),
      ...(authors ? { authors } : {}),
      ...(tags ? { tags } : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: X_HANDLE,
      creator: X_HANDLE,
      title: ogTitle,
      description: shortDescription,
      images: [image.url],
    },
  };
}
