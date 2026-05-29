import type { MetadataRoute } from "next";
import { BUSINESS_URL } from "@/lib/business-config";
import { DOCTOR_PROFILES } from "@/lib/doctors";
import { SERVICE_PAGES } from "@/lib/services";
import { JODHPUR_KEYWORD_PAGES } from "@/lib/jodhpur-keywords";
import { ROOT_CARE_PAGES } from "@/lib/root-care-pages";
import {
  BLOG_POSTS_PER_PAGE,
  fetchAllBlogSlugs,
  fetchBlogPosts,
} from "@/lib/blog-seo";

const BASE_URL = BUSINESS_URL.replace(/\/$/, "");

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
}> = [
  { path: "/", changeFrequency: "daily", priority: 1 },
  { path: "/about", changeFrequency: "weekly", priority: 0.8 },
  { path: "/appointment", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", changeFrequency: "weekly", priority: 0.8 },
  { path: "/doctor", changeFrequency: "weekly", priority: 0.8 },
  { path: "/faq", changeFrequency: "weekly", priority: 0.85 },
  { path: "/homecare", changeFrequency: "weekly", priority: 0.8 },
  { path: "/jodhpur", changeFrequency: "weekly", priority: 0.95 },
  { path: "/medical-equipment", changeFrequency: "weekly", priority: 0.8 },
  { path: "/pharmacy", changeFrequency: "weekly", priority: 0.8 },
  { path: "/product", changeFrequency: "weekly", priority: 0.8 },
  { path: "/project", changeFrequency: "weekly", priority: 0.7 },
  { path: "/service", changeFrequency: "weekly", priority: 0.9 },
];

const PRODUCT_SLUGS = [
  "digital-stethoscope-pro",
  "blood-pressure-monitor",
  "pulse-oximeter",
  "medical-thermometer",
  "glucometer-kit",
  "first-aid-kit",
];

const PROJECT_SLUGS = [
  "advanced-heart-surgery-center",
  "mri-diagnostic-imaging-lab",
  "childrens-wellness-center",
  "brain-and-spine-institute",
  "cancer-treatment-center",
  "physical-therapy-and-rehab",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();

  const [blogSlugs, blogMeta] = await Promise.all([
    fetchAllBlogSlugs(),
    fetchBlogPosts({ page: 1, limit: BLOG_POSTS_PER_PAGE }),
  ]);

  const totalBlogPages = Math.max(1, blogMeta.totalPages || 1);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogSlugs.map((entry) => ({
    url: `${BASE_URL}/blog/${entry.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogPaginationEntries: MetadataRoute.Sitemap = Array.from(
    { length: Math.max(0, totalBlogPages - 1) },
    (_, index) => ({
      url: `${BASE_URL}/blog/page/${index + 2}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.6,
    })
  );

  const doctorEntries: MetadataRoute.Sitemap = DOCTOR_PROFILES.map((doctor) => ({
    url: `${BASE_URL}/doctor/${doctor.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const serviceEntries: MetadataRoute.Sitemap = SERVICE_PAGES.map((service) => ({
    url: `${BASE_URL}/service/${service.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const rootCareEntries: MetadataRoute.Sitemap = ROOT_CARE_PAGES.map((page) => ({
    url: `${BASE_URL}/${page.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.78,
  }));

  const jodhpurKeywordEntries: MetadataRoute.Sitemap = JODHPUR_KEYWORD_PAGES.map((page) => ({
    url: `${BASE_URL}/jodhpur/${page.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: page.priority === "High" ? 0.9 : 0.75,
  }));

  const productEntries: MetadataRoute.Sitemap = PRODUCT_SLUGS.map((slug) => ({
    url: `${BASE_URL}/product/${slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const projectEntries: MetadataRoute.Sitemap = PROJECT_SLUGS.map((slug) => ({
    url: `${BASE_URL}/project/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticEntries,
    ...doctorEntries,
    ...blogEntries,
    ...blogPaginationEntries,
    ...rootCareEntries,
    ...jodhpurKeywordEntries,
    ...serviceEntries,
    ...productEntries,
    ...projectEntries,
  ];
}
