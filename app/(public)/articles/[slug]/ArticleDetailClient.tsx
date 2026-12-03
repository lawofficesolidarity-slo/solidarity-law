
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { createClient } from "@/lib/supabase/client";

type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image: string | null;
  published_at: string | null;
  created_at: string;
  author_name: string | null;
  editor_name: string | null;
  article_categories: {
    name: string;
  } | null;
};

type ArticleDetailClientProps = {
  slug: string;
};

export default function ArticleDetailClient({
  slug,
}: ArticleDetailClientProps) {
  const { lang } = useLanguage();
  const isID = lang === "id";

  const supabase = useMemo(() => createClient(), []);

  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadArticle() {
      setLoading(true);
      setError(false);

      const { data, error } = await supabase
        .from("articles")
        .select(`
          id,
          title,
          slug,
          excerpt,
          content,
          featured_image,
          published_at,
          created_at,
          article_categories(name)
        `)
        .eq("slug", slug)
        .eq("status", "published")
        .single();

      if (error || !data) {
        setArticle(null);
        setError(true);
        setLoading(false);
        return;
      }

      const { data: peopleData, error: peopleError } =
        await supabase.rpc("get_article_people", {
          p_article_id: data.id,
        });

      if (peopleError) {
        console.error("Gagal mengambil nama penulis dan editor:", peopleError);
      }

      const people = peopleData?.[0];

      setArticle({
        ...(data as unknown as Omit<Article, "author_name" | "editor_name">),
        author_name: people?.author_name || null,
        editor_name: people?.editor_name || null,
      });

      setLoading(false);
    }

    if (slug) {
      loadArticle();
    }
  }, [slug, supabase]);

  function formatDate(date: string) {
    return new Intl.DateTimeFormat(isID ? "id-ID" : "en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(date));
  }

  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F4F1EC] px-6">
        <p className="text-sm text-[#66615B]">
          {isID ? "Memuat artikel..." : "Loading article..."}
        </p>
      </main>
    );
  }

  if (error || !article) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F4F1EC] px-6 py-16">
        <div className="w-full max-w-xl rounded-xl border border-[#E7E0D7] bg-white p-10 text-center">
          <h1 className="text-2xl font-bold text-[#252A30]">
            {isID ? "Artikel Tidak Ditemukan" : "Article Not Found"}
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#66615B]">
            {isID
              ? "Artikel yang Anda cari tidak tersedia atau belum dipublikasikan."
              : "The article you are looking for is unavailable or has not been published."}
          </p>

          <Link
            href="/articles"
            className="mt-7 inline-flex rounded-md bg-[#B20E03] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#850B04]"
          >
            {isID ? "Kembali ke Artikel" : "Back to Articles"}
          </Link>
        </div>
      </main>
    );
  }

  const articleDate = article.published_at || article.created_at;

  return (
    <main className="min-h-screen bg-[#F4F1EC] px-6 py-14 md:px-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#B20E03] transition hover:text-[#850B04]"
        >
          <span>←</span>
          {isID ? "Kembali ke Daftar Artikel" : "Back to Articles"}
        </Link>

        <header className="mt-10 rounded-xl border border-[#E7E0D7] bg-white px-6 py-9 shadow-sm md:px-12 md:py-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B20E03]">
            SOLIDARITY LAW OFFICE
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {article.article_categories?.name && (
              <span className="rounded-full bg-[#F4F1EC] px-4 py-2 text-xs font-semibold text-[#B20E03]">
                {article.article_categories.name}
              </span>
            )}

            <span className="text-xs text-[#99918A]">
              {formatDate(articleDate)}
            </span>
          </div>

          <h1 className="mt-6 text-3xl font-bold leading-tight text-[#252A30] md:text-4xl">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="mt-6 text-base leading-8 text-[#66615B] md:text-lg">
              {article.excerpt}
            </p>
          )}

          {(article.author_name || article.editor_name) && (
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#E7E0D7] pt-5">
              {article.author_name && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#99918A]">
                    {isID ? "Penulis" : "Author"}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#252A30]">
                    {article.author_name}
                  </p>
                </div>
              )}

              {article.editor_name && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#99918A]">
                    {isID ? "Editor" : "Editor"}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#252A30]">
                    {article.editor_name}
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 h-1 w-16 rounded-full bg-[#B20E03]" />
        </header>

        {article.featured_image && (
          <div className="mt-8 overflow-hidden rounded-xl border border-[#E7E0D7] bg-white shadow-sm">
            <img
              src={article.featured_image}
              alt={article.title}
              className="max-h-[550px] w-full object-cover"
            />
          </div>
        )}

        <article
          className={[
            "article-content mt-8 rounded-xl border border-[#E7E0D7] bg-white px-6 py-9 text-[#252A30] shadow-sm md:px-12 md:py-12",
            "text-base leading-8",
            "[&_p]:my-4",
            "[&_h1]:mb-5 [&_h1]:mt-9 [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:leading-tight",
            "[&_h2]:mb-4 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:leading-tight",
            "[&_h3]:mb-3 [&_h3]:mt-7 [&_h3]:text-xl [&_h3]:font-bold",
            "[&_ul]:my-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-8",
            "[&_ol]:my-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-8",
            "[&_li]:pl-1",
            "[&_blockquote]:my-6 [&_blockquote]:border-l-4 [&_blockquote]:border-[#B20E03] [&_blockquote]:bg-[#F4F1EC] [&_blockquote]:px-5 [&_blockquote]:py-4 [&_blockquote]:italic [&_blockquote]:text-[#66615B]",
            "[&_a]:text-[#B20E03] [&_a]:underline [&_a]:underline-offset-4",
            "[&_img]:my-7 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-lg",
            "[&_hr]:my-8 [&_hr]:border-[#E7E0D7]",
            "[&_strong]:font-bold",
          ].join(" ")}
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <div className="mt-10 border-t border-[#D2B48C] pt-8">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#B20E03] transition hover:text-[#850B04]"
          >
            ← {isID ? "Lihat Artikel Lainnya" : "View More Articles"}
          </Link>
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#B20E03]">
            SOLIDARITY LAW OFFICE
          </p>
          <p className="mt-3 text-xs text-[#99918A]">
            {isID
              ? "Informasi Hukum • Wawasan • Edukasi"
              : "Legal Information • Insights • Education"}
          </p>
        </div>
      </div>
    </main>
  );
}
