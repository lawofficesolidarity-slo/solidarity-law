
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import ArticleDetailClient from "./ArticleDetailClient";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const siteUrl = "https://www.solidaritylawoffice.com";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: article } = await supabase
    .from("articles")
    .select(
      "title, slug, excerpt, featured_image, meta_title, meta_description, status"
    )
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (!article) {
    return {
      title: "Artikel Tidak Ditemukan | Solidarity Law Office",
      description:
        "Artikel yang Anda cari tidak tersedia atau belum dipublikasikan.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  // Judul SEO menggunakan Meta Title.
  const title =
    article.meta_title?.trim() ||
    article.title ||
    "Artikel Solidarity Law Office";

  // Deskripsi SEO menggunakan Meta Description.
  const description =
    article.meta_description?.trim() ||
    article.excerpt?.trim() ||
    "Informasi hukum, wawasan, dan edukasi dari Solidarity Law Office.";

  // Gambar utama artikel menjadi Open Graph Image.
  const image = article.featured_image?.trim() || undefined;

  const articleUrl = `${siteUrl}/articles/${article.slug}`;

  return {
    metadataBase: new URL(siteUrl),

    title: {
      absolute: `${title} | Solidarity Law Office`,
    },

    description,

    alternates: {
      canonical: articleUrl,
    },

    openGraph: {
      type: "article",
      locale: "id_ID",
      url: articleUrl,
      siteName: "Solidarity Law Office",
      title,
      description,

      images: image
        ? [
            {
              url: image,
              alt: article.title,
            },
          ]
        : [],
    },

    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : [],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;

  return <ArticleDetailClient slug={slug} />;
}
