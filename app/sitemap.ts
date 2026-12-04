
import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";

const BASE_URL = "https://www.solidaritylawoffice.com";

const regionSlugs = [
  "semarang",
  "kabupaten-semarang",
  "kendal",
  "demak",
  "kudus",
  "jepara",
  "pati",
  "batang",
  "pekalongan",
  "kabupaten-pekalongan",
  "surakarta",
  "tegal",
  "sleman",
  "yogyakarta",
  "surabaya",
  "magelang",
  "klaten",
  "bekasi",
  "depok",
  "bogor",
  "tangerang",
  "tangerang-selatan",
  "jakarta-utara",
  "jakarta-timur",
  "jakarta-selatan",
  "jakarta-barat",
  "jakarta-pusat",
  "serang",
  "cilegon",
  "banten",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = await createClient();

  const { data: articles } = await supabase
    .from("articles")
    .select("slug, updated_at")
    .eq("status", "published");

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/our-team`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/practice-areas`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/consultation`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/articles`,
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  const regionPages: MetadataRoute.Sitemap = regionSlugs.map((slug) => ({
    url: `${BASE_URL}/wilayah-layanan/${slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articlePages: MetadataRoute.Sitemap = (articles ?? [])
    .filter((article) => article.slug)
    .map((article) => ({
      url: `${BASE_URL}/articles/${article.slug}`,
      lastModified: article.updated_at
        ? new Date(article.updated_at)
        : undefined,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

  return [...staticPages, ...regionPages, ...articlePages];
}
