import "server-only";

import { BUSINESS_NAME, BUSINESS_URL } from "./business-config";

const BACKEND_BASE_URL = "https://seo-blog-backend-seven.vercel.app";
const APP_ORIGIN = BUSINESS_URL.replace(/\/$/, "");
const DEFAULT_SITE_ID =
  process.env.NEXT_PUBLIC_SITE_ID ||
  (() => {
    try {
      return new URL(BUSINESS_URL).hostname.replace(/^www\./i, "");
    } catch {
      return "medikold.com";
    }
  })();

export const BLOG_REVALIDATE_SECONDS = 60;
export const BLOG_POSTS_PER_PAGE = 6;

export type BlogPost = {
  _id?: string;
  slug: string;
  title: string;
  excerpt?: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[] | string;
  content?: string;
  coverImage?: string;
  image?: string;
  featuredImage?: string;
  category?: string;
  status?: string;
  author?: string;
  createdAt?: string;
  updatedAt?: string;
  faq?: Array<{ question?: string; answer?: string; q?: string; a?: string }>;
  faqs?: Array<{ question?: string; answer?: string; q?: string; a?: string }>;
};

type BlogPostsResponse = {
  success: boolean;
  data: BlogPost[];
  totalPages: number;
  currentPage: number;
  totalPosts: number;
  status: number;
};

type BlogPostResponse = {
  success: boolean;
  data: BlogPost | null;
  status: number;
};

const buildApiUrl = (path: string, params: Record<string, string | number | undefined>) => {
  const url = new URL(path, `${BACKEND_BASE_URL.replace(/\/$/, "")}/`);

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
};

const cleanText = (value = "") =>
  value
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/gi, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const fetchApi = async (
  path: string,
  params: Record<string, string | number | undefined>,
  revalidate = BLOG_REVALIDATE_SECONDS
) => {
  try {
    const response = await fetch(buildApiUrl(path, params), {
      next: { revalidate },
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      return {
        success: false,
        data: null,
        totalPages: 0,
        currentPage: 1,
        totalPosts: 0,
        status: response.status,
      };
    }

    const payload = await response.json();
    return {
      ...payload,
      status: response.status,
    };
  } catch {
    return {
      success: false,
      data: null,
      totalPages: 0,
      currentPage: 1,
      totalPosts: 0,
      status: 0,
    };
  }
};

export const fetchBlogPosts = async ({
  page = 1,
  limit = BLOG_POSTS_PER_PAGE,
  siteId = DEFAULT_SITE_ID,
}: {
  page?: number;
  limit?: number;
  siteId?: string;
} = {}): Promise<BlogPostsResponse> => {
  const response = await fetchApi("/api/posts", { siteId, page, limit });

  return {
    success: Boolean(response?.success),
    data: Array.isArray(response?.data) ? response.data : [],
    totalPages: Number(response?.totalPages || 1),
    currentPage: Number(response?.currentPage || page),
    totalPosts: Number(response?.totalPosts || 0),
    status: Number(response?.status || 0),
  };
};

export const fetchBlogBySlug = async ({
  slug,
  siteId = DEFAULT_SITE_ID,
}: {
  slug: string;
  siteId?: string;
}): Promise<BlogPostResponse> => {
  if (!slug) {
    return { success: false, data: null, status: 0 };
  }

  const response = await fetchApi(`/api/posts/${encodeURIComponent(slug)}`, { siteId });

  return {
    success: Boolean(response?.success),
    data: response?.data || null,
    status: Number(response?.status || 0),
  };
};

export const fetchAllBlogSlugs = async (
  siteId = DEFAULT_SITE_ID
): Promise<Array<{ slug: string; updatedAt: string | null }>> => {
  const response = await fetchApi("/api/posts", { siteId, page: 1, limit: 1000 });

  if (!response?.success || !Array.isArray(response?.data)) {
    return [];
  }

  return response.data
    .filter((post: BlogPost) => post?.slug)
    .map((post: BlogPost) => ({
      slug: String(post.slug),
      updatedAt: post.updatedAt || post.createdAt || null,
    }));
};

export const buildCanonicalUrl = (path: string) => new URL(path, APP_ORIGIN).toString();

export const buildBlogListPath = (page = 1) => (page <= 1 ? "/blog" : `/blog/page/${page}`);

export const buildBlogPostPath = (slug: string) => `/blog/${slug}`;

export const formatDisplayDate = (date?: string) => {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
};

export const calculateReadingTime = (html = "") => {
  const words = cleanText(html).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
};

export const processBlogHtml = (html = "") => {
  let safeHtml = html;

  safeHtml = safeHtml.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "");
  safeHtml = safeHtml.replace(/\son[a-z]+=\"[^\"]*\"/gi, "");
  safeHtml = safeHtml.replace(/\son[a-z]+=\'[^\']*\'/gi, "");

  const tableOfContents: Array<{ id: string; level: number; text: string }> = [];
  const usedIds = new Set<string>();

  safeHtml = safeHtml.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (_, level, attrs, innerHtml) => {
    const headingText = cleanText(innerHtml);
    if (!headingText) {
      return `<h${level}${attrs}>${innerHtml}</h${level}>`;
    }

    let headingId = slugify(headingText) || `section-${tableOfContents.length + 1}`;
    while (usedIds.has(headingId)) {
      headingId = `${headingId}-2`;
    }
    usedIds.add(headingId);

    tableOfContents.push({
      id: headingId,
      level: Number(level),
      text: headingText,
    });

    const sanitizedAttrs = String(attrs)
      .replace(/\sid=\"[^\"]*\"/i, "")
      .replace(/\sid=\'[^\']*\'/i, "");

    return `<h${level}${sanitizedAttrs} id="${headingId}">${innerHtml}</h${level}>`;
  });

  return {
    safeHtml,
    tableOfContents,
  };
};

export const extractFaqItems = (post: BlogPost, safeHtml = "") => {
  const fromPost = Array.isArray(post?.faq)
    ? post.faq
    : Array.isArray(post?.faqs)
      ? post.faqs
      : [];

  const normalized = fromPost
    .map((item) => ({
      question: cleanText(item?.question || item?.q || ""),
      answer: cleanText(item?.answer || item?.a || ""),
    }))
    .filter((item) => item.question && item.answer);

  if (normalized.length > 0) {
    return normalized;
  }

  if (!/faq/i.test(safeHtml)) {
    return [];
  }

  const fallbackFaq = [] as Array<{ question: string; answer: string }>;
  const faqRegex = /<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/gi;

  let match = faqRegex.exec(safeHtml);
  while (match) {
    const question = cleanText(match[1]);
    const answer = cleanText(match[2]);
    if (question && answer) {
      fallbackFaq.push({ question, answer });
    }
    match = faqRegex.exec(safeHtml);
  }

  return fallbackFaq;
};

export const buildBreadcrumbSchema = (items: Array<{ name: string; url: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const buildBlogPostingSchema = ({
  post,
  canonicalUrl,
}: {
  post: BlogPost;
  canonicalUrl: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post?.metaTitle || post?.title || "Blog Article",
  description: post?.metaDescription || post?.excerpt || "",
  author: {
    "@type": "Person",
    name: post?.author || `${BUSINESS_NAME} Editorial Team`,
  },
  datePublished: post?.createdAt || new Date().toISOString(),
  dateModified: post?.updatedAt || post?.createdAt || new Date().toISOString(),
  image: post?.coverImage || post?.image || post?.featuredImage || `${APP_ORIGIN}/og-default.jpg`,
  publisher: {
    "@type": "Organization",
    name: BUSINESS_NAME,
    logo: {
      "@type": "ImageObject",
      url: `${APP_ORIGIN}/medikold-2.png`,
    },
  },
  mainEntityOfPage: canonicalUrl,
});
