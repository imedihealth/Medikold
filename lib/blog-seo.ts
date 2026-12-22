import "server-only";

import { BUSINESS_NAME, BUSINESS_URL } from "./business-config";

const BACKEND_BASE_URL = "https://seo-blog-backend.avengersxdeadpool.workers.dev";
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
  tags?: string[];
  content?: string;
  body?: string;
  html?: string;
  text?: string;
  coverImage?: string;
  image?: string;
  featuredImage?: string;
  category?: string;
  status?: string;
  author?: string;
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
  faq?: Array<{ question?: string; answer?: string; q?: string; a?: string }>;
  faqs?: Array<{ question?: string; answer?: string; q?: string; a?: string }>;
};

const FALLBACK_BLOG_POSTS: BlogPost[] = [
  {
    slug: "home-nursing-services-jodhpur-guide",
    title: "Home Nursing Services in Jodhpur: When Families Should Book a Nurse",
    excerpt:
      "A practical guide for families considering home nursing services in Jodhpur for post-surgery care, elderly care, injections, and chronic patient support.",
    metaTitle: "Home Nursing Services in Jodhpur Guide | Medikold",
    metaDescription:
      "Learn when to book home nursing services in Jodhpur for elderly patients, post-surgery recovery, injections, wound care, and daily patient support.",
    keywords: [
      "home nursing services jodhpur",
      "nurse at home jodhpur",
      "patient care at home jodhpur",
    ],
    category: "Home Nursing",
    author: `${BUSINESS_NAME} Editorial Team`,
    createdAt: "2026-05-01T00:00:00.000Z",
    updatedAt: "2026-05-01T00:00:00.000Z",
    coverImage:
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=1200&auto=format&fit=crop",
    content:
      "<p>Home nursing services in Jodhpur are useful when a patient needs medical supervision but does not need to stay in a hospital. Families commonly book a nurse at home after surgery, for elderly care, for injections, for wound dressing, and for chronic condition monitoring.</p><h2>When home nursing helps most</h2><p>Home nursing is especially helpful for post-operative recovery, bedridden patient care, medication support, vitals monitoring, and caregiver relief. It also reduces repeated travel for patients who are weak, elderly, or recovering.</p><h2>What families should prepare</h2><p>Keep prescriptions, recent reports, medication lists, and doctor instructions ready before the visit. This helps the care team understand the patient condition faster.</p><h2>Related Medikold services</h2><p>Families often combine home nursing with doctor at home, lab tests at home, medicine delivery, injection at home, and wound dressing services in Jodhpur.</p>",
  },
  {
    slug: "lab-tests-at-home-jodhpur-checklist",
    title: "Lab Tests at Home in Jodhpur: Booking and Preparation Checklist",
    excerpt:
      "Use this checklist before booking blood tests and lab tests at home in Jodhpur, including fasting tests, senior care diagnostics, and report follow-up.",
    metaTitle: "Lab Tests at Home in Jodhpur Checklist | Medikold",
    metaDescription:
      "Prepare for lab tests at home in Jodhpur with this checklist for blood sample collection, fasting tests, senior patients, and report follow-up.",
    keywords: [
      "lab tests at home jodhpur",
      "blood test jodhpur",
      "blood sample collection jodhpur",
    ],
    category: "Diagnostics",
    author: `${BUSINESS_NAME} Editorial Team`,
    createdAt: "2026-05-02T00:00:00.000Z",
    updatedAt: "2026-05-02T00:00:00.000Z",
    coverImage:
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1200&auto=format&fit=crop",
    content:
      "<p>Lab tests at home in Jodhpur are useful for routine blood tests, fasting tests, senior citizens, chronic disease monitoring, and preventive health packages. Home sample collection saves travel time and helps patients complete diagnostics comfortably.</p><h2>Before the sample collection</h2><p>Confirm whether fasting is required, keep prescriptions ready if available, drink water unless advised otherwise, and share any ongoing medicines with the collection team.</p><h2>Common tests booked at home</h2><p>Common home diagnostics include CBC, thyroid profile, diabetes tests, lipid profile, liver profile, kidney profile, and full body checkup packages.</p><h2>After reports arrive</h2><p>Share abnormal results with your doctor. Medikold can help coordinate doctor at home, pharmacy delivery, and follow-up care where needed.</p>",
  },
  {
    slug: "medicine-delivery-jodhpur-refill-guide",
    title: "Medicine Delivery in Jodhpur: Refill Guide for Chronic Patients",
    excerpt:
      "A refill planning guide for families using medicine delivery in Jodhpur for diabetes, cardiac care, elderly care, and post-discharge prescriptions.",
    metaTitle: "Medicine Delivery in Jodhpur Refill Guide | Medikold",
    metaDescription:
      "Plan medicine delivery in Jodhpur for chronic patients, elderly care, post-discharge prescriptions, and monthly refill needs.",
    keywords: [
      "medicine delivery jodhpur",
      "online pharmacy jodhpur",
      "pharmacy home delivery jodhpur",
    ],
    category: "Pharmacy",
    author: `${BUSINESS_NAME} Editorial Team`,
    createdAt: "2026-05-03T00:00:00.000Z",
    updatedAt: "2026-05-03T00:00:00.000Z",
    coverImage:
      "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1200&auto=format&fit=crop",
    content:
      "<p>Medicine delivery in Jodhpur is most useful when families plan refills before medicines run out. Chronic patients, elderly patients, and post-discharge patients often need regular prescription support.</p><h2>How to plan refills</h2><p>Keep an updated prescription, note medicine quantities, check refill dates weekly, and order early for medicines that may need availability confirmation.</p><h2>When delivery is especially helpful</h2><p>Medicine home delivery helps patients who cannot travel, families managing multiple prescriptions, and caregivers arranging home nursing or doctor visits.</p><h2>Combine with care services</h2><p>Pharmacy delivery can be combined with home nursing, doctor at home, lab tests, injections, and senior citizen care in Jodhpur.</p>",
  },
];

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

export type ResolvedArticleDates = {
  publishedDate: Date | null;
  modifiedDate: Date | null;
  publishedIso: string | null;
  modifiedIso: string | null;
  publishedLabel: string | null;
  modifiedLabel: string | null;
  shortPublishedLabel: string | null;
  shortModifiedLabel: string | null;
  isUpdated: boolean;
};

const IST_TIME_ZONE = "Asia/Kolkata";

const istCalendarDayFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: IST_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const longDateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: IST_TIME_ZONE,
});

const shortDateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: IST_TIME_ZONE,
});

export const parseValidDate = (raw?: string | null): Date | null => {
  if (!raw || typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const getIstDay = (date: Date): string => istCalendarDayFormatter.format(date);

export const resolveArticleDates = (post: {
  publishedAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}): ResolvedArticleDates => {
  const publishedDate = parseValidDate(post.publishedAt) ?? parseValidDate(post.createdAt);
  const rawUpdated = parseValidDate(post.updatedAt);

  const modifiedDate =
    publishedDate && rawUpdated
      ? rawUpdated.getTime() >= publishedDate.getTime()
        ? rawUpdated
        : publishedDate
      : rawUpdated ?? publishedDate;

  const isUpdated = Boolean(
    publishedDate && modifiedDate && getIstDay(modifiedDate) > getIstDay(publishedDate)
  );

  return {
    publishedDate,
    modifiedDate,
    publishedIso: publishedDate ? publishedDate.toISOString() : null,
    modifiedIso: modifiedDate ? modifiedDate.toISOString() : null,
    publishedLabel: publishedDate ? longDateFormatter.format(publishedDate) : null,
    modifiedLabel: modifiedDate ? longDateFormatter.format(modifiedDate) : null,
    shortPublishedLabel: publishedDate ? shortDateFormatter.format(publishedDate) : null,
    shortModifiedLabel: modifiedDate ? shortDateFormatter.format(modifiedDate) : null,
    isUpdated,
  };
};

export const getPostContent = (post: BlogPost) =>
  (post.content || post.body || post.html || post.text || "").trim();

const decodeHtmlEntities = (value = "") =>
  value
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&ndash;/gi, "\u2013")
    .replace(/&mdash;/gi, "\u2014")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");

const cleanText = (value = "") =>
  decodeHtmlEntities(value.replace(/<[^>]+>/g, " "))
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

type BlogApiPayload = {
  success?: boolean;
  data?: BlogPost | BlogPost[] | null;
  totalPages?: number;
  page?: number;
  currentPage?: number;
  total?: number;
  totalPosts?: number;
  status: number;
};

const fetchApi = async (
  path: string,
  params: Record<string, string | number | undefined>,
  revalidate = BLOG_REVALIDATE_SECONDS
): Promise<BlogApiPayload> => {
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

    const payload = (await response.json()) as Partial<BlogApiPayload>;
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
  const hasRemoteData = Boolean(response?.success) && Array.isArray(response?.data);
  const remotePosts = hasRemoteData ? (response.data as BlogPost[]) : [];
  const useFallback = page === 1 && remotePosts.length === 0;
  const data = useFallback ? FALLBACK_BLOG_POSTS : remotePosts;

  return {
    success: Boolean(response?.success) || useFallback,
    data,
    totalPages: Number(response?.totalPages || 1),
    currentPage: Number(response?.page ?? response?.currentPage ?? page),
    totalPosts: Number(response?.total ?? response?.totalPosts ?? data.length),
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
  const fallbackPost = FALLBACK_BLOG_POSTS.find((post) => post.slug === slug) || null;

  const remotePost =
    response?.data && !Array.isArray(response.data) ? response.data : null;

  return {
    success: Boolean(response?.success) || Boolean(fallbackPost),
    data: remotePost || fallbackPost,
    status: Number(response?.status || 0),
  };
};

export const fetchAllBlogSlugs = async (
  siteId = DEFAULT_SITE_ID
): Promise<Array<{ slug: string; updatedAt: string | null }>> => {
  const firstPage = await fetchApi("/api/posts", { siteId, page: 1, limit: 100 });

  if (!firstPage?.success || !Array.isArray(firstPage?.data)) {
    return FALLBACK_BLOG_POSTS.map((post) => ({
      slug: post.slug,
      updatedAt: post.updatedAt || post.publishedAt || post.createdAt || null,
    }));
  }

  const allPosts: BlogPost[] = [...(firstPage.data as BlogPost[])];
  const totalPages = Math.max(1, Number(firstPage.totalPages || 1));

  if (totalPages > 1) {
    const remainingPages = await Promise.all(
      Array.from({ length: totalPages - 1 }, (_, index) =>
        fetchApi("/api/posts", { siteId, page: index + 2, limit: 100 })
      )
    );
    for (const pageRes of remainingPages) {
      if (pageRes?.success && Array.isArray(pageRes.data)) {
        allPosts.push(...(pageRes.data as BlogPost[]));
      }
    }
  }

  const seen = new Set<string>();
  const remoteSlugs = allPosts
    .filter((post: BlogPost) => {
      if (!post?.slug) return false;
      const slug = String(post.slug);
      if (seen.has(slug)) return false;
      seen.add(slug);
      return true;
    })
    .map((post: BlogPost) => ({
      slug: String(post.slug),
      updatedAt: post.updatedAt || post.publishedAt || post.createdAt || null,
    }));

  return remoteSlugs.length > 0
    ? remoteSlugs
    : FALLBACK_BLOG_POSTS.map((post) => ({
        slug: post.slug,
        updatedAt: post.updatedAt || post.publishedAt || post.createdAt || null,
      }));
};

export const buildCanonicalUrl = (path: string) => new URL(path, APP_ORIGIN).toString();

export const buildBlogListPath = (page = 1) => (page <= 1 ? "/blog" : `/blog/page/${page}`);

export const buildBlogPostPath = (slug: string) => `/blog/${slug}`;

const BLOG_MATCH_STOPWORDS = new Set([
  "and",
  "are",
  "at",
  "best",
  "book",
  "care",
  "for",
  "from",
  "home",
  "in",
  "jodhpur",
  "medikold",
  "near",
  "service",
  "services",
  "support",
  "the",
  "with",
  "your",
]);

const normalizeMatchTerms = (terms: string[]) => {
  const normalized = new Set<string>();

  for (const term of terms) {
    const cleaned = cleanText(term).toLowerCase();
    if (!cleaned) continue;

    normalized.add(cleaned);

    for (const token of cleaned.split(/[^a-z0-9]+/i)) {
      if (token.length >= 4 && !BLOG_MATCH_STOPWORDS.has(token)) {
        normalized.add(token);
      }
    }
  }

  return Array.from(normalized);
};

export const getRelevantBlogPosts = ({
  posts,
  keywords,
  limit = 3,
}: {
  posts: BlogPost[];
  keywords: string[];
  limit?: number;
}) => {
  const terms = normalizeMatchTerms(keywords);

  if (terms.length === 0) {
    return posts.slice(0, limit);
  }

  const scored = posts
    .filter((post) => post?.slug && post?.title)
    .map((post) => {
      const postKeywords = Array.isArray(post.keywords)
        ? post.keywords.join(" ")
        : post.keywords || "";
      const titleText = cleanText(post.title).toLowerCase();
      const searchableText = cleanText(
        [
          post.title,
          post.excerpt,
          post.metaTitle,
          post.metaDescription,
          post.category,
          postKeywords,
        ]
          .filter(Boolean)
          .join(" ")
      ).toLowerCase();

      let score = 0;
      for (const term of terms) {
        if (titleText.includes(term)) score += term.includes(" ") ? 8 : 3;
        if (searchableText.includes(term)) score += term.includes(" ") ? 5 : 1;
      }

      return { post, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const bDate = parseValidDate(b.post.updatedAt || b.post.publishedAt || b.post.createdAt)?.getTime() ?? 0;
      const aDate = parseValidDate(a.post.updatedAt || a.post.publishedAt || a.post.createdAt)?.getTime() ?? 0;
      return bDate - aDate;
    });

  const matches = scored.filter((entry) => entry.score > 0).map((entry) => entry.post);
  return (matches.length > 0 ? matches : posts).slice(0, limit);
};

export const formatDisplayDate = (date?: string) => {
  const parsed = parseValidDate(date);
  if (!parsed) return "";

  return shortDateFormatter.format(parsed);
};

export const calculateReadingTime = (html = "") => {
  const words = cleanText(html).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
};

export const processBlogHtml = (html = "") => {
  let safeHtml = html;

  safeHtml = safeHtml.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "");
  safeHtml = safeHtml.replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "");
  safeHtml = safeHtml.replace(
    /<(?:iframe|object|embed|form|input|button|textarea|select|meta|link|base)\b[^>]*>[\s\S]*?<\/(?:iframe|object|embed|form|input|button|textarea|select)>/gi,
    ""
  );
  safeHtml = safeHtml.replace(
    /<(?:iframe|object|embed|form|input|button|textarea|select|meta|link|base)\b[^>]*\/?\s*>/gi,
    ""
  );
  safeHtml = safeHtml.replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
  safeHtml = safeHtml.replace(
    /\s(?:href|src|action|formaction)\s*=\s*(?:"\s*javascript:[^"]*"|'\s*javascript:[^']*'|\s*javascript:[^\s>]+)/gi,
    ""
  );
  safeHtml = safeHtml.replace(/<\/?article\b[^>]*>/gi, "");

  // The page renders post.title as the single <h1>, so strip any leading <h1>
  // at the very start of article body HTML before demoting later <h1> tags.
  safeHtml = safeHtml.replace(/^\s*<h1\b[^>]*>[\s\S]*?<\/h1>\s*/i, "");
  safeHtml = safeHtml.replace(/<h1(\b[^>]*)>([\s\S]*?)<\/h1>/gi, "<h2$1>$2</h2>");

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

export type BlogFaqItem = {
  question: string;
  answer: string;
};

export type BlogFaqResult = {
  items: BlogFaqItem[];
  source: "structured" | "embedded";
};

const FAQ_HEADING_PATTERN = /faq|frequently\s+asked/i;

const extractFaqFromHtml = (safeHtml: string): BlogFaqItem[] => {
  const headingRegex = /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi;
  const headings: Array<{ level: number; text: string; start: number; end: number }> = [];

  let match = headingRegex.exec(safeHtml);
  while (match) {
    headings.push({
      level: Number(match[1]),
      text: cleanText(match[2]),
      start: match.index,
      end: match.index + match[0].length,
    });
    match = headingRegex.exec(safeHtml);
  }

  const faqIndex = headings.findIndex((heading) => FAQ_HEADING_PATTERN.test(heading.text));
  if (faqIndex === -1) return [];

  const faqHeading = headings[faqIndex];
  const nextSection = headings
    .slice(faqIndex + 1)
    .find((heading) => heading.level <= faqHeading.level);
  const section = safeHtml.slice(faqHeading.end, nextSection?.start);

  const questionLevel = faqHeading.level + 1;
  if (questionLevel > 6) return [];

  const questionRegex = new RegExp(
    `<h([${questionLevel}-6])[^>]*>([\\s\\S]*?)<\\/h\\1>`,
    "gi"
  );
  const questions: Array<{ text: string; start: number; end: number }> = [];
  let qMatch = questionRegex.exec(section);
  while (qMatch) {
    questions.push({
      text: cleanText(qMatch[2]),
      start: qMatch.index,
      end: qMatch.index + qMatch[0].length,
    });
    qMatch = questionRegex.exec(section);
  }

  return questions
    .map((question, index) => ({
      question: question.text,
      answer: cleanText(section.slice(question.end, questions[index + 1]?.start)),
    }))
    .filter((item) => item.question && item.answer);
};

export const extractFaqItems = (post: BlogPost, safeHtml = ""): BlogFaqResult => {
  const fromPost = Array.isArray(post?.faq)
    ? post.faq
    : Array.isArray(post?.faqs)
      ? post.faqs
      : [];

  const structured = fromPost
    .map((item) => ({
      question: cleanText(item?.question || item?.q || ""),
      answer: cleanText(item?.answer || item?.a || ""),
    }))
    .filter((item) => item.question && item.answer);

  if (structured.length > 0) {
    return { items: structured, source: "structured" };
  }

  const embedded = extractFaqFromHtml(safeHtml);
  return { items: embedded, source: "embedded" };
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
}) => {
  const rawAuthor = (post?.author || `${BUSINESS_NAME} Editorial Team`).trim();
  const isDrAshish = /ashish\s+kalla/i.test(rawAuthor);
  const isOrgAuthor = !rawAuthor || /medikold|editorial\s+team|care\s+team/i.test(rawAuthor);

  const authorSchema = isDrAshish
    ? {
        "@type": "Person",
        name: "Dr. Ashish Kalla",
        url: `${APP_ORIGIN}/doctor/dr-ashish-kalla`,
        jobTitle: "Longevity, Metabolic Health and Internal Medicine Specialist",
      }
    : isOrgAuthor
      ? {
          "@type": "Organization",
          "@id": `${APP_ORIGIN}/#organization`,
          name: rawAuthor || `${BUSINESS_NAME} Editorial Team`,
          url: APP_ORIGIN,
        }
      : {
          "@type": "Person",
          name: rawAuthor,
        };

  const dates = resolveArticleDates(post);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post?.metaTitle || post?.title || "Blog Article",
    description: post?.metaDescription || post?.excerpt || "",
    author: authorSchema,
    ...(dates.publishedIso ? { datePublished: dates.publishedIso } : {}),
    ...(dates.modifiedIso ? { dateModified: dates.modifiedIso } : {}),
    image:
      post?.coverImage ||
      post?.image ||
      post?.featuredImage ||
      `${APP_ORIGIN}/medikold-2.png`,
    publisher: {
      "@type": "Organization",
      "@id": `${APP_ORIGIN}/#organization`,
      name: BUSINESS_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${APP_ORIGIN}/medikold-2.png`,
        width: 225,
        height: 225,
      },
    },
    mainEntityOfPage: canonicalUrl,
  };
};
