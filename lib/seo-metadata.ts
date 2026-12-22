import type { Metadata } from "next";
import { BUSINESS_NAME, BUSINESS_URL } from "./business-config";

const BASE_URL = BUSINESS_URL.replace(/\/$/, "");

export const DEFAULT_OG_IMAGE = {
  url: `${BASE_URL}/medikold-2.png`,
  width: 225,
  height: 225,
  alt: BUSINESS_NAME,
};

export const DEFAULT_OG_IMAGES = [DEFAULT_OG_IMAGE];
export const DEFAULT_TWITTER_IMAGES = [`${BASE_URL}/medikold-2.png`];

/**
 * Strips trailing "| Medikold" or "- Medikold" so root layout's
 * `%s | Medikold` title template never produces `| Medikold | Medikold`.
 */
export function stripBrandSuffix(title: string): string {
  return title.replace(/\s*[|–—-]\s*Medikold\s*$/i, "").trim();
}

/**
 * Resolves a relative public path (including paths with spaces) or absolute URL
 * into an absolute URL on https://medikold.com.
 */
export function toAbsoluteUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return `${BASE_URL}/medikold-2.png`;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalizedPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return new URL(normalizedPath, BASE_URL).toString();
}

type BuildPageMetadataParams = {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string | string[];
  ogTitle?: string;
  ogDescription?: string;
  ogType?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
  images?: Array<{
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  }>;
  robots?: Metadata["robots"];
  absoluteTitle?: boolean;
};

export function buildPageMetadata({
  title,
  description,
  canonicalPath,
  keywords,
  ogTitle,
  ogDescription,
  ogType = "website",
  publishedTime,
  modifiedTime,
  authors,
  tags,
  images,
  robots,
  absoluteTitle = false,
}: BuildPageMetadataParams): Metadata {
  const cleanTitle = absoluteTitle ? title : stripBrandSuffix(title);
  const fullDisplayTitle =
    ogTitle ||
    ( /\bmedikold\b/i.test(cleanTitle) ? cleanTitle : `${cleanTitle} | ${BUSINESS_NAME}` );
  const resolvedOgDescription = ogDescription || description;
  const canonicalUrl = /^https?:\/\//i.test(canonicalPath)
    ? canonicalPath
    : `${BASE_URL}${canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`}`;

  const resolvedOgImages =
    images && images.length > 0
      ? images.map((img) => ({
          ...img,
          url: toAbsoluteUrl(img.url),
          alt: img.alt || cleanTitle,
        }))
      : DEFAULT_OG_IMAGES;

  const resolvedTwitterImages = resolvedOgImages.map((img) => img.url);

  const baseOpenGraph = {
    title: fullDisplayTitle,
    description: resolvedOgDescription,
    url: canonicalUrl,
    siteName: BUSINESS_NAME,
    locale: "en_IN",
    images: resolvedOgImages,
  };

  const openGraph: NonNullable<Metadata["openGraph"]> =
    ogType === "article"
      ? {
          ...baseOpenGraph,
          type: "article",
          ...(publishedTime ? { publishedTime } : {}),
          ...(modifiedTime ? { modifiedTime } : {}),
          ...(authors?.length ? { authors } : {}),
          ...(tags?.length ? { tags } : {}),
        }
      : {
          ...baseOpenGraph,
          type: ogType,
        };

  return {
    title: absoluteTitle ? { absolute: cleanTitle } : cleanTitle,
    description,
    ...(keywords
      ? { keywords: Array.isArray(keywords) ? keywords.join(", ") : keywords }
      : {}),
    ...(robots ? { robots } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: fullDisplayTitle,
      description: resolvedOgDescription,
      images: resolvedTwitterImages,
    },
  };
}
