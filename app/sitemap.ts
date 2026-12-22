import type { MetadataRoute } from "next";
import { BUSINESS_URL } from "@/lib/business-config";
import { DOCTOR_PROFILES } from "@/lib/doctors";
import { JODHPUR_KEYWORD_PAGES } from "@/lib/jodhpur-keywords";
import { ROOT_CARE_PAGES } from "@/lib/root-care-pages";
import { equipmentMockData } from "./data/equipment";
import { fetchAllBlogSlugs, parseValidDate } from "@/lib/blog-seo";

export const revalidate = 60;

const BASE_URL = BUSINESS_URL.replace(/\/$/, "");

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
}> = [
  { path: "/", changeFrequency: "daily", priority: 1 },
  { path: "/about", changeFrequency: "weekly", priority: 0.8 },
  { path: "/appointment", changeFrequency: "weekly", priority: 0.85 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", changeFrequency: "weekly", priority: 0.8 },
  { path: "/doctor", changeFrequency: "weekly", priority: 0.8 },
  { path: "/equipment", changeFrequency: "weekly", priority: 0.85 },
  { path: "/faq", changeFrequency: "weekly", priority: 0.85 },
  { path: "/homecare", changeFrequency: "weekly", priority: 0.85 },
  { path: "/jodhpur", changeFrequency: "weekly", priority: 0.95 },
  { path: "/medical-equipment", changeFrequency: "weekly", priority: 0.8 },
  { path: "/pharmacy", changeFrequency: "weekly", priority: 0.85 },
  { path: "/service", changeFrequency: "weekly", priority: 0.9 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogSlugs = await fetchAllBlogSlugs();

  const latestBlogDate = blogSlugs.reduce<Date | null>((latest, entry) => {
    const validUpdated = parseValidDate(entry.updatedAt);
    if (!validUpdated) return latest;
    return !latest || validUpdated.getTime() > latest.getTime() ? validUpdated : latest;
  }, null);

  const blogEntries: MetadataRoute.Sitemap = blogSlugs.map((entry) => {
    const validUpdated = parseValidDate(entry.updatedAt);
    return {
      url: `${BASE_URL}/blog/${entry.slug}`,
      ...(validUpdated ? { lastModified: validUpdated } : {}),
      changeFrequency: "monthly",
      priority: 0.7,
    };
  });

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    ...(route.path === "/blog" && latestBlogDate ? { lastModified: latestBlogDate } : {}),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const doctorEntries: MetadataRoute.Sitemap = DOCTOR_PROFILES.map((doctor) => ({
    url: `${BASE_URL}/doctor/${doctor.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const equipmentEntries: MetadataRoute.Sitemap = equipmentMockData.map((eq) => ({
    url: `${BASE_URL}/equipment/${eq.id}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const rootCareEntries: MetadataRoute.Sitemap = ROOT_CARE_PAGES.map((page) => ({
    url: `${BASE_URL}/${page.slug}`,
    changeFrequency: "monthly",
    priority: 0.78,
  }));

  const jodhpurKeywordEntries: MetadataRoute.Sitemap = JODHPUR_KEYWORD_PAGES.map((page) => ({
    url: `${BASE_URL}/jodhpur/${page.slug}`,
    changeFrequency: "weekly",
    priority: page.priority === "High" ? 0.9 : 0.75,
  }));

  return [
    ...staticEntries,
    ...doctorEntries,
    ...equipmentEntries,
    ...blogEntries,
    ...rootCareEntries,
    ...jodhpurKeywordEntries,
  ];
}
